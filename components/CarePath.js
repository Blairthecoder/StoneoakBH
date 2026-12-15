"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

// "Find your care path": one screen, three choices, a live answer.
// Facts come from the practice intake form only. Nothing here is saved or sent.

const PLANS = [
  ["aetna", "Aetna"],
  ["cigna", "Cigna"],
  ["bcbs", "Blue Cross Blue Shield of Texas"],
  ["medicaid", "Texas Medicaid or a Medicaid plan"],
  ["other", "Another plan or self-pay"],
  ["unsure", "Not sure"],
];

const PLAN_LABEL = Object.fromEntries(PLANS);
const COUNSELING_PLANS = ["aetna", "cigna", "bcbs"];

function resolve({ who, need, plan }) {
  if (who === "pro") {
    return {
      path: "Professional referral",
      service: null,
      program: "referral",
      fit: { tone: "neutral", text: "Referrals are welcome for online counseling anywhere in Texas and for Medicaid community services in Greater Houston." },
      steps: ["Send the short partner form with your contact details. No client health information.", "The client, parent, or guardian completes secure intake directly.", "A member of our team follows up during business hours and keeps you informed with consent."],
      cta: { href: "/refer-a-client", label: "Refer someone" },
    };
  }
  const youth = who === "child";
  const community = need === "resources" || need === "skills";
  if (community) {
    const service = need === "resources" ? ["Targeted Case Management", "targeted-case-management"] : youth ? ["Skills Development Training", "skills-training"] : ["Psychosocial Rehabilitation", "psychosocial-rehabilitation"];
    const fit = plan === "medicaid"
      ? { tone: "good", text: "Medicaid is the right fit. Community services have a separate eligibility process, and our team will walk you through it." }
      : plan
        ? { tone: "warn", text: `Community services work with Texas Medicaid. With ${PLAN_LABEL[plan] === "Not sure" ? "an unconfirmed plan" : PLAN_LABEL[plan]}, ask us whether online counseling fits instead.` }
        : null;
    return {
      path: service[0],
      service: service[1],
      program: "community",
      note: "Medicaid community service. Delivered at home, in the community, or by telehealth, as applicable.",
      fit,
      steps: ["Ask about eligibility online or by phone. No health details needed to start.", "Our team explains the Medicaid eligibility and enrollment steps.", "When eligible, services are planned around your goals."],
      cta: { href: "/community-services", label: "Ask about eligibility" },
    };
  }
  const service = youth ? ["Child & Teen Counseling", "child-teen-counseling", "My child or teen"] : ["Adult Counseling", "adult-counseling", "Myself"];
  const fit = !plan ? null
    : COUNSELING_PLANS.includes(plan) ? { tone: "good", text: `${PLAN_LABEL[plan]} is accepted for online counseling. We verify your benefits before you start.` }
    : plan === "medicaid" ? { tone: "warn", text: "Counseling does not currently accept Medicaid. You may qualify for community services, or ask about additional payment options." }
    : plan === "other" ? { tone: "neutral", text: "Ask about additional payment options. We explain what is available before you schedule." }
    : { tone: "neutral", text: "Not sure? We can check your plan for you, free." };
  const query = new URLSearchParams({ for: service[2], service: service[0], ...(plan ? { plan: PLAN_LABEL[plan] } : {}) }).toString();
  return {
    path: `Online ${service[0]}`,
    service: service[1],
    program: "counseling",
    note: "Secure video for clients located anywhere in Texas. No wait list. Free consultation.",
    fit,
    steps: ["Send a short request. It takes about a minute.", "We verify your insurance and match you with a clinician based on needs, availability, and expertise.", "Meet by secure video from home and set goals together."],
    cta: { href: `/telehealth?${query}#request`, label: "Ask about counseling" },
  };
}

// A visible phrase sized to its text, with the native select laid over it.
// The select stays the real, accessible control; the phrase is what people read.
function Blank({ id, label, value, onChange, options, placeholder, tail }) {
  const text = value ? options.find(([v]) => v === value)[1] : placeholder;
  const cut = text.lastIndexOf(" ");
  return (
    <span className={value ? "cp-blank is-set" : "cp-blank"}>
      <span className="cp-blank-text" aria-hidden="true">{text.slice(0, cut + 1)}<span className="cp-blank-end">{text.slice(cut + 1)}</span></span>{tail}
      <label className="visually-hidden" htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">{placeholder}</option>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </span>
  );
}

const WHO_PHRASE = [["adult", "myself or another adult"], ["child", "my child or teen"], ["pro", "someone I support professionally"]];
const NEED_PHRASE = [["talk", "someone to talk with"], ["resources", "help with resources and coordination"], ["skills", "help with daily living or social skills"]];
const PLAN_PHRASE = [["aetna", "Aetna"], ["cigna", "Cigna"], ["bcbs", "Blue Cross Blue Shield of Texas"], ["medicaid", "Texas Medicaid"], ["other", "another plan or self-pay"], ["unsure", "a plan I'm not sure about"]];

export default function CarePath({ heading = "h2" }) {
  const [who, setWho] = useState("");
  const [need, setNeed] = useState("");
  const [plan, setPlan] = useState("");
  const H = heading;
  const ready = who === "pro" || (who && need);
  const result = ready ? resolve({ who, need, plan }) : null;

  return (
    <div className="care-path">
      <div className="cp-intro-row">
        <H className="cp-title">Not sure where to start?</H>
        <p className="cp-intro">Fill in the blanks and we will point you to the right service, tell you whether your insurance fits, and explain what happens next. Nothing you choose is saved.</p>
      </div>
      <p className="cp-sentence">
        I&rsquo;m looking for care for{" "}
        <Blank id="cp-who" label="Who is the care for?" value={who} onChange={(v) => { setWho(v); if (v === "pro") setNeed(""); }} options={WHO_PHRASE} placeholder="choose who" tail={who === "pro" ? "." : ","} />
        {who !== "pro" && <>
          {" "}and we could use{" "}
          <Blank id="cp-need" label="What kind of help?" value={need} onChange={setNeed} options={NEED_PHRASE} placeholder="choose what kind of help" tail="." />
          {" "}We&rsquo;d pay with{" "}
          <Blank id="cp-plan" label="How will you pay? (optional)" value={plan} onChange={setPlan} options={PLAN_PHRASE} placeholder="our plan (optional)" tail="." />
        </>}
      </p>
      <div className="cp-answer" aria-live="polite">
        {!result ? (
          <p className="cp-empty-text">Our suggestion will appear here as soon as you choose who the care is for and what kind of help you need.</p>
        ) : (
          <div className="cp-answer-grid" key={result.path + (result.fit ? result.fit.text : "")}>
            <div>
              <p className="cp-kicker">We&rsquo;d suggest</p>
              <p className="cp-path">{result.path}</p>
              {result.note && <p className="cp-note">{result.note}</p>}
              {result.fit && <p className={`cp-fit cp-fit-${result.fit.tone}`}>{result.fit.text}</p>}
            </div>
            <div>
              <p className="cp-kicker">What happens next</p>
              <ol className="cp-steps">{result.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              <Link className="button cp-cta" href={result.cta.href}>{result.cta.label}</Link>
              {result.service && <p className="cp-more"><Link className="text-link" href={`/services/${result.service}`}>Read about {result.path.replace("Online ", "")}</Link> or call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>.</p>}
            </div>
          </div>
        )}
        <p className="cp-safety">If you or someone else is in immediate danger, call <a href="tel:911">911</a>. You can also call or text <a href="tel:988">988</a>.</p>
      </div>
    </div>
  );
}
