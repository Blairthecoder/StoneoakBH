"use client";

import { useState } from "react";
import Link from "next/link";
import { getService, site } from "@/lib/site";

const steps = [
  { id: "who", q: "Who are you looking for support for?", options: [["child", "My child (ages 4–12)"], ["teen", "My teen (ages 13–17)"], ["adult", "Myself or another adult"], ["family", "Our family"], ["pro", "A client or student I work with"]] },
  { id: "safety", q: "Is anyone in immediate danger, or thinking about harming themselves or someone else?", options: [["yes", "Yes, or I’m not sure"], ["no", "No"]] },
  { id: "concern", q: "Which best describes what is happening right now?", options: [
    ["behavior", "Behavior or emotions are causing problems at home or school"],
    ["talk", "We want someone to talk through emotions, stress, or family conflict"],
    ["coordinate", "We need help coordinating doctors, school, benefits, or resources"],
    ["skills", "Daily living, social skills, or managing symptoms is a struggle"],
    ["recent-crisis", "There was a recent crisis or ER visit and we need follow-up"],
    ["unsure", "I’m not sure what kind of help is needed"],
  ] },
  { id: "assessed", q: "Has there been a behavioral health assessment in the past year?", options: [["yes", "Yes"], ["no", "No"], ["unsure", "Not sure"]] },
  { id: "setting", q: "Where would support work best?", options: [["home", "At home"], ["school", "At school"], ["community", "In the community"], ["telehealth", "Telehealth (video)"], ["any", "No preference"]] },
  { id: "coverage", q: "How do you plan to pay for care?", options: [["medicaid", "Texas Medicaid / CHIP"], ["tchp", "Texas Children’s Health Plan"], ["commercial", "Private insurance"], ["unsure", "Not sure yet"]] },
];

const concernToService = {
  behavior: "skills-training",
  talk: "counseling-services",
  coordinate: "targeted-case-management",
  skills: "psychosocial-rehabilitation",
  "recent-crisis": "crisis-support",
  unsure: "behavioral-health-assessments",
};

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
        <p>Stone Oak is not an emergency service. If anyone is in immediate danger, call <a href="tel:911"><strong>911</strong></a> or go to the nearest emergency room. For a mental health crisis, call or text <a href="tel:988"><strong>988</strong></a> to reach the Suicide &amp; Crisis Lifeline, available 24/7.</p>
        <div className="button-row"><a className="button" href="tel:988">Call 988</a><a className="button button-outline" href="sms:988">Text 988</a><a className="button button-outline" href="tel:911">Call 911</a></div>
        <p className="note">When everyone is safe, our team can help with follow-up care. Call {site.phone}.</p>
        <button type="button" className="text-link quiz-restart" onClick={restart}>Start over</button>
      </div>
    );
  }

  if (done && answers.who === "pro") {
    return (
      <div className="quiz-card">
        <p className="eyebrow">Your recommended next step</p>
        <h2>Refer a client to Stone Oak</h2>
        <p>Schools, pediatricians, case managers, and community partners can start a referral online. Please make sure the parent, guardian, or client knows about the referral.</p>
        <div className="button-row"><Link className="button" href="/refer-a-client">Refer a Client</Link><a className="button button-outline" href={site.phoneHref}>Call {site.phone}</a></div>
        <button type="button" className="text-link quiz-restart" onClick={restart}>Start over</button>
      </div>
    );
  }

  if (done) {
    const primary = getService(concernToService[answers.concern] || "behavioral-health-assessments");
    const needsAssessment = answers.assessed !== "yes" && primary.slug !== "behavioral-health-assessments";
    const assessment = getService("behavioral-health-assessments");
    const coverageNote = {
      medicaid: "Stone Oak works with Texas Medicaid. We will verify eligibility and any authorization needed.",
      tchp: "Stone Oak works with Texas Children’s Health Plan. We will verify benefits and authorization.",
      commercial: "We will check whether your plan is in network and what your benefits cover.",
      unsure: "Not sure about coverage? Our team can help you check your options.",
    }[answers.coverage];
    const settingNote = answers.setting === "telehealth" ? (primary.telehealth || "Telehealth may be available when it fits the person’s needs and the service plan.") : answers.setting && answers.setting !== "any" ? `Many services can be provided ${answers.setting === "home" ? "in the home" : answers.setting === "school" ? "at school" : "in the community"} when eligible.` : null;
    return (
      <div className="quiz-card">
        <p className="eyebrow">Your suggested starting point</p>
        <h2>{primary.title}</h2>
        <p>{primary.short}</p>
        {needsAssessment && <p><strong>Recommended first step:</strong> a <Link href={`/services/${assessment.slug}`}>behavioral health assessment</Link> helps confirm the right services and builds an individualized care plan.</p>}
        <ul className="check-list">
          {settingNote && <li>{settingNote}</li>}
          {coverageNote && <li>{coverageNote}</li>}
          <li>We serve {site.ages} in Houston, Galveston, and nearby Gulf Coast communities.</li>
        </ul>
        <div className="button-row">
          <Link className="button" href={`/start/service/${(needsAssessment ? assessment : primary).slug}`}>Start Secure Intake</Link>
          {answers.setting === "telehealth" ? <Link className="button button-outline" href="/telehealth#request">Request a Telehealth Visit</Link> : <Link className="button button-outline" href="/insurance#verify">Verify My Insurance</Link>}
          <a className="button button-outline" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
        </div>
        <p className="note">This tool offers general guidance only. It is not a diagnosis or medical advice, and your answers are not saved or sent anywhere.</p>
        <p><Link className="text-link" href={`/services/${primary.slug}`}>Learn more about {primary.title} →</Link></p>
        <button type="button" className="text-link quiz-restart" onClick={restart}>Start over</button>
      </div>
    );
  }

  const step = steps[i];
  return (
    <div className="quiz-card">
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
      {i > 0 && <button type="button" className="text-link quiz-restart" onClick={() => setI(i - 1)}>← Back</button>}
      <p className="note">Your answers stay in your browser. Do not enter names or health details.</p>
    </div>
  );
}
