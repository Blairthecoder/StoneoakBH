"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import IntakeCTA from "@/components/IntakeCTA";
import { ctas, site, logoDims } from "@/lib/site";

// "Find your care path": three short questions, one at a time, then a plain answer.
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
      steps: ["Apply on our secure community services form, or call us with questions first.", "Our team explains the Medicaid eligibility and enrollment steps.", "When eligible, services are planned around your goals."],
      cta: { href: ctas.community.href, label: ctas.community.label },
    };
  }
  const service = youth ? ["Child & Teen Counseling", "child-teen-counseling", "My child or teen"] : ["Adult Counseling", "adult-counseling", "Myself"];
  const fit = !plan ? null
    : COUNSELING_PLANS.includes(plan) ? { tone: "good", text: `${PLAN_LABEL[plan]} is accepted for online counseling. We verify your benefits before you start.` }
    : plan === "medicaid" ? { tone: "warn", text: "Counseling does not currently accept Medicaid. You may qualify for community services, or ask about additional payment options." }
    : plan === "other" ? { tone: "neutral", text: "Ask about additional payment options. We explain what is available before you schedule." }
    : { tone: "neutral", text: "Not sure? We can check your plan for you, free." };
  // Pre-fill the counseling inquiry form (JotForm unique names: whoAre, howDo, whatIs11).
  const prefill = new URLSearchParams({ whoAre: youth ? "Child or Adolescent" : "Myself" });
  if (COUNSELING_PLANS.includes(plan)) { prefill.set("howDo", "Private or employer-sponsored insurance"); prefill.set("whatIs11", PLAN_LABEL[plan]); }
  else if (plan === "medicaid") prefill.set("howDo", "Medicaid");
  else if (plan) prefill.set("howDo", "Not Sure");
  return {
    path: `Online ${service[0]}`,
    service: service[1],
    program: "counseling",
    note: "Secure video for clients located anywhere in Texas. No wait list. Free consultation.",
    fit,
    steps: ["Request an appointment on our secure form. It takes about 3 minutes.", "We verify your insurance and match you with a clinician based on needs, availability, and expertise.", "Meet by secure video from home and set goals together."],
    cta: { href: `${ctas.counseling.href}?${prefill}`, label: ctas.counseling.label },
  };
}

const Icon = ({ name }) => {
  const paths = {
    adult: <><circle cx="16" cy="10" r="5" /><path d="M6 28c0-6 4.5-10 10-10s10 4 10 10" /></>,
    child: <><circle cx="12" cy="9" r="4.5" /><path d="M3 28c0-5.5 4-9 9-9s9 3.5 9 9" /><circle cx="24" cy="15" r="3.2" /><path d="M19 28c0-3.6 2.2-6 5-6s5 2.4 5 6" /></>,
    pro: <><rect x="7" y="5" width="18" height="23" rx="2.5" /><path d="M12 5V3.5h8V5M11.5 13h9M11.5 18h9M11.5 23h5" /></>,
    talk: <><path d="M4 7h15v10H10l-4 4v-4H4z" /><path d="M22 12h6v10h-2v4l-4-4h-8v-3" /></>,
    resources: <><circle cx="7" cy="8" r="3" /><circle cx="25" cy="8" r="3" /><circle cx="16" cy="25" r="3" /><path d="M9.5 9.5l5 13M22.5 9.5l-5 13M10 8h12" /></>,
    skills: <><path d="M4 27h8v-7h8v-7h8" /><path d="M24 6l4 4-4 4" /></>,
  };
  return <svg className="cp-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">{paths[name]}</svg>;
};

const WHO_TILES = [
  ["adult", "Myself or another adult", "For you, a partner, or a family member 18 or older"],
  ["child", "My child or teen", "Parents and caregivers stay involved"],
  ["pro", "Someone I support professionally", "Teachers, case workers, physicians, and other referrers"],
];
const NEED_TILES = [
  ["talk", "Someone to talk with", "Counseling for stress, anxiety, mood, grief, or family changes"],
  ["resources", "Help with resources and coordination", "Connecting school, doctors, and community supports"],
  ["skills", "Help with daily living or social skills", "Practical routines, emotional regulation, independence"],
];
const PLAN_TILES = [
  ["aetna", "Aetna", "/images/insurance/aetna.png"],
  ["cigna", "Cigna", "/images/insurance/cigna.png"],
  ["bcbs", "Blue Cross Blue Shield of Texas", "/images/insurance/bcbstx.png"],
  ["medicaid", "Texas Medicaid or a Medicaid plan"],
  ["other", "Another plan or self-pay"],
  ["unsure", "I'm not sure"],
];
const label = (list, v) => (list.find(([k]) => k === v) || [])[1];

function Tiles({ name, options, value, onPick, logos = false }) {
  return (
    <div className={logos ? "cp-tiles cp-tiles-plans" : "cp-tiles"} role="radiogroup" aria-label={name}>
      {options.map(([v, title, extra]) => (
        <button type="button" role="radio" aria-checked={value === v} key={v} className={value === v ? "cp-tile is-on" : "cp-tile"} onClick={() => onPick(v)}>
          {logos ? (extra ? <img src={extra} {...logoDims(extra)} loading="lazy" decoding="async" alt={title} className="cp-logo" /> : <span className="cp-tile-title">{title}</span>)
            : <><Icon name={v} /><span className="cp-tile-title">{title}</span><span className="cp-tile-sub">{extra}</span></>}
        </button>
      ))}
    </div>
  );
}

export default function CarePath({ heading = "h2" }) {
  const [who, setWho] = useState("");
  const [need, setNeed] = useState("");
  const [plan, setPlan] = useState("");
  const [planDone, setPlanDone] = useState(false);
  const stepRef = useRef(null);
  const [touched, setTouched] = useState(false);
  const H = heading;

  const step = !who ? 1 : who !== "pro" && !need ? 2 : who !== "pro" && !planDone ? 3 : 4;
  const total = who === "pro" ? 1 : 3;
  const result = step === 4 ? resolve({ who, need, plan: planDone ? plan : "" }) : null;

  useEffect(() => { if (touched && stepRef.current) stepRef.current.focus({ preventScroll: true }); }, [step, touched]);

  const pickWho = (v) => { setTouched(true); setWho(v); setNeed(""); setPlan(""); setPlanDone(false); };
  const pickNeed = (v) => { setTouched(true); setNeed(v); };
  const pickPlan = (v) => { setTouched(true); setPlan(v); setPlanDone(true); };
  const restart = () => { setTouched(true); setWho(""); setNeed(""); setPlan(""); setPlanDone(false); };

  const answered = [
    who && ["Care for", label(WHO_TILES, who), () => { setTouched(true); setWho(""); setNeed(""); setPlanDone(false); }],
    need && ["Looking for", label(NEED_TILES, need), () => { setTouched(true); setNeed(""); setPlanDone(false); }],
    planDone && ["Paying with", plan ? label(PLAN_TILES, plan) : "Skipped", () => { setTouched(true); setPlan(""); setPlanDone(false); }],
  ].filter(Boolean);

  return (
    <div className="care-path">
      <div className="cp-head">
        <H className="cp-title">Not sure where to start?</H>
        <p className="cp-intro">Answer three quick questions. You&rsquo;ll see which service fits, whether your insurance is accepted, and what happens next.</p>
      </div>
      <aside className="cp-trust" aria-label="About StoneOak">
        <figure className="cp-quote cp-quote-org">
          <blockquote>Many people know something needs to change but are not sure where to start. We built StoneOak to make that first step easier.</blockquote>
          <figcaption>The StoneOak team</figcaption>
        </figure>
        <ul className="cp-promises">
          <li><strong>A person on our team follows up,</strong> Monday to Friday, 9 am to 5 pm.</li>
          <li><strong>Private by design.</strong> Nothing you tap here is saved or sent.</li>
        </ul>
      </aside>

      <div className="cp-panel">
        <div className="cp-progress" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => <span key={i} className={i + 1 < step || step === 4 ? "is-done" : i + 1 === step ? "is-now" : ""} />)}
        </div>

        {answered.length > 0 && (
          <dl className="cp-answered">
            {answered.map(([k, v, change]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd><button type="button" className="cp-change" onClick={change}>Change<span className="visually-hidden"> {k.toLowerCase()}</span></button></div>
            ))}
          </dl>
        )}

        <div className="cp-step" key={step} aria-live="polite">
          {step === 1 && <>
            <p className="cp-q" tabIndex={-1} ref={stepRef}><span>Question 1 of 3</span>Who is the care for?</p>
            <Tiles name="Who is the care for?" options={WHO_TILES} value={who} onPick={pickWho} />
          </>}
          {step === 2 && <>
            <p className="cp-q" tabIndex={-1} ref={stepRef}><span>Question 2 of 3</span>What kind of help would make the biggest difference?</p>
            <Tiles name="What kind of help?" options={NEED_TILES} value={need} onPick={pickNeed} />
          </>}
          {step === 3 && <>
            <p className="cp-q" tabIndex={-1} ref={stepRef}><span>Question 3 of 3</span>How would you like to pay?</p>
            <Tiles name="How will you pay?" options={PLAN_TILES} value={plan} onPick={pickPlan} />
            <button type="button" className="cp-skip" onClick={() => { setTouched(true); setPlanDone(true); }}>Skip this question</button>
          </>}
          {step === 4 && result && <>
            <p className="cp-q cp-q-result" tabIndex={-1} ref={stepRef}><span>Our suggestion</span>{result.path}</p>
            {result.note && <p className="cp-note">{result.note}</p>}
            {result.fit && <p className={`cp-fit cp-fit-${result.fit.tone}`}>{result.fit.text}</p>}
            <ol className="cp-steps">{result.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            <div className="cp-actions">
              <IntakeCTA program={result.program} className="button cp-cta" href={result.cta.href} />
              <a className="cp-call" href={site.phoneHref} data-track="click-to-call">Or call {site.phone}</a>
            </div>
            <p className="cp-more">
              {result.service && <><Link className="text-link" href={`/services/${result.service}`}>Read about {result.path.replace("Online ", "")}</Link>{" "}or{" "}</>}
              <button type="button" className="cp-change" onClick={restart}>{result.service ? "start over" : "Start over"}</button>.
            </p>
          </>}
        </div>
        <p className="cp-safety">If you or someone else is in immediate danger, call <a href="tel:911">911</a>. You can also call or text <a href="tel:988">988</a>.</p>
      </div>
    </div>
  );
}
