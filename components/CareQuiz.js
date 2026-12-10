"use client";

import { useState } from "react";
import Link from "next/link";
import { getService, site } from "@/lib/site";

const steps = [
  { id: "who", q: "Who are you looking for support for?", options: [["child", "My child or teen"], ["adult", "Myself or another adult"], ["pro", "Someone I work with (professional referral)"]] },
  { id: "safety", q: "Is anyone in immediate danger, or thinking about harming themselves or someone else?", options: [["yes", "Yes, or I’m not sure"], ["no", "No"]] },
  { id: "concern", q: "Which best describes what you are looking for?", options: [
    ["talk", "Someone to talk with about emotions, stress, anxiety, or relationships"],
    ["coordinate", "Help coordinating doctors, school, benefits, or community resources"],
    ["skills", "Help with daily living, social skills, or managing symptoms day to day"],
    ["unsure", "I’m not sure yet"],
  ] },
  { id: "coverage", q: "How do you plan to pay for care?", options: [["commercial", "Aetna, Cigna, or Blue Cross Blue Shield of Texas"], ["medicaid", "Texas Medicaid or a Medicaid managed care plan"], ["other", "Another plan or self-pay"], ["unsure", "Not sure yet"]] },
];

function pickService({ who, concern }) {
  const youth = who === "child";
  if (concern === "coordinate") return "targeted-case-management";
  if (concern === "skills") return youth ? "skills-training" : "psychosocial-rehabilitation";
  return youth ? "child-teen-counseling" : "adult-counseling";
}

export default function CareQuiz() {
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState({});
  const done = i >= steps.length;
  const crisis = answers.safety === "yes";

  function choose(id, value) {
    const next = { ...answers, [id]: value };
    setAnswers(next);
    if (id === "safety" && value === "yes") { setI(steps.length); return; }
    if (id === "who" && value === "pro") { setI(steps.length); return; }
    setI(i + 1);
  }
  function restart() { setAnswers({}); setI(0); }

  if (done && crisis) {
    return (
      <div className="quiz-card quiz-crisis" role="alert">
        <p className="eyebrow">Get help now</p>
        <h2>Please reach emergency support right away</h2>
        <p>StoneOak’s website forms and voicemail are for routine inquiries. If you or someone else is in immediate danger, call <a href="tel:911"><strong>911</strong></a>. You can also call or text <a href="tel:988"><strong>988</strong></a> to reach the Suicide &amp; Crisis Lifeline.</p>
        <div className="button-row"><a className="button" href="tel:988">Call 988</a><a className="button button-outline" href="sms:988">Text 988</a><a className="button button-outline" href="tel:911">Call 911</a></div>
        <p className="note">When everyone is safe, you can contact our team about counseling at {site.phone}.</p>
        <button type="button" className="text-link quiz-restart" onClick={restart}>Start over</button>
      </div>
    );
  }

  if (done && answers.who === "pro") {
    return (
      <div className="quiz-card" aria-live="polite">
        <p className="eyebrow">Your recommended next step</p>
        <h2>Refer someone to StoneOak</h2>
        <p>Schools, doctors, case managers, and community partners can refer someone for online counseling or community services. Please make sure the client, parent, or guardian knows about the referral.</p>
        <div className="button-row"><Link className="button" href="/refer-a-client">Refer Someone</Link><a className="button button-outline" href={site.phoneHref}>Call {site.phone}</a></div>
        <button type="button" className="text-link quiz-restart" onClick={restart}>Start over</button>
      </div>
    );
  }

  if (done) {
    const primary = getService(pickService(answers));
    const isCounseling = primary.program === "counseling";
    const coverageNote = isCounseling
      ? {
          commercial: "StoneOak counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. We verify your benefits before you start.",
          medicaid: "Counseling currently accepts Aetna, Cigna, and BCBS of Texas. With Medicaid, you may qualify for our community services. Ask about eligibility.",
          other: "Ask about additional payment options. Our team will explain what is available.",
          unsure: "Not sure about coverage? Our team can help you check your options.",
        }[answers.coverage]
      : {
          medicaid: "Community services work with Texas Medicaid and managed care plans through a separate eligibility process.",
          commercial: "Community services work with Texas Medicaid. If you have Aetna, Cigna, or BCBS of Texas, online counseling may be a good fit.",
          other: "Community services work with Texas Medicaid. Ask our team about other options.",
          unsure: "Community services require Medicaid eligibility. Our team can help you check.",
        }[answers.coverage];
    return (
      <div className="quiz-card" aria-live="polite">
        <p className="eyebrow">Your suggested starting point</p>
        <h2>{primary.title}</h2>
        <p>{primary.short}</p>
        {!isCounseling && <p><strong>Opening soon:</strong> community services are opening for eligible individuals in Greater Houston. Ask about eligibility and availability.</p>}
        <ul className="check-list">
          <li>{primary.telehealth}</li>
          {coverageNote && <li>{coverageNote}</li>}
          {isCounseling && <li>No wait list. Ask about a free consultation.</li>}
        </ul>
        <div className="button-row">
          {isCounseling
            ? <Link className="button" href="/telehealth#request">Ask About Counseling</Link>
            : <Link className="button" href="/community-services">Explore Community Services</Link>}
          <Link className="button button-outline" href={`/start/service/${primary.slug}`}>Start Secure Intake</Link>
          <a className="button button-outline" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
        </div>
        <p className="note">This tool offers general guidance only. It is not a diagnosis or medical advice, and your answers are not saved or sent anywhere.</p>
        <p><Link className="text-link" href={`/services/${primary.slug}`}>Learn more about {primary.title}</Link></p>
        <button type="button" className="text-link quiz-restart" onClick={restart}>Start over</button>
      </div>
    );
  }

  const step = steps[i];
  return (
    <div className="quiz-card" aria-live="polite">
      <div className="quiz-progress" aria-hidden="true"><span style={{ width: `${(i / steps.length) * 100}%` }} /></div>
      <p className="eyebrow">Question {i + 1} of {steps.length}</p>
      <fieldset>
        <legend><h2>{step.q}</h2></legend>
        <div className="quiz-options">
          {step.options.map(([value, label]) => (
            <button type="button" key={value} className={answers[step.id] === value ? "selected" : ""} onClick={() => choose(step.id, value)}>{label}</button>
          ))}
        </div>
      </fieldset>
      {i > 0 && <button type="button" className="text-link quiz-restart" onClick={() => setI(i - 1)}>Back</button>}
      <p className="note">Your answers stay in your browser. Do not enter names or health details.</p>
    </div>
  );
}
