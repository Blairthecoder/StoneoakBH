"use client";

import { useState } from "react";
import IntakeContactFields from "@/components/IntakeContactFields";
import { saveLeadThenOpenIntake } from "@/lib/intake";
import { insurances, services } from "@/lib/site";

const people = ["Myself", "My Child or Teen", "My Family", "Someone I Am Referring"];
const coverage = [...insurances.map(({ name }) => name), "Medicaid", "Other or Not Sure"];

export default function GuidedIntake() {
  const [step, setStep] = useState(0);
  const [urgent, setUrgent] = useState(null);
  const [supportFor, setSupportFor] = useState("");
  const [service, setService] = useState("");
  const [insurance, setInsurance] = useState("");
  const [sending, setSending] = useState(false);
  const selectedService = services.find((item) => item.title === service);

  const progress = ((step + 1) / 4) * 100;

  return (
    <div className="guided-intake">
      <div className="guided-intake-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      <div className="guided-intake-meta"><span>Guided Intake</span><span>Step {step + 1} of 4</span></div>

      {step === 0 && (
        <section className="guided-intake-step" aria-labelledby="intake-safety-title">
          <p className="eyebrow">Safety First</p>
          <h2 id="intake-safety-title">Is Anyone in Immediate Danger?</h2>
          <p>This quick check helps direct you to the appropriate next step.</p>
          <div className="guided-choice-grid two-choice">
            <button type="button" className={urgent === false ? "selected" : ""} onClick={() => setUrgent(false)}><strong>No Immediate Danger</strong><span>Continue with Stone Oak’s intake guide.</span></button>
            <button type="button" className={urgent === true ? "selected urgent" : ""} onClick={() => setUrgent(true)}><strong>Yes or I Am Not Sure</strong><span>See immediate crisis resources.</span></button>
          </div>
          {urgent === true && <div className="guided-crisis-panel"><strong>Do Not Wait for an Online Response</strong><p>Call 911 for immediate danger. In the United States, call or text <a href="tel:988">988</a> for the Suicide &amp; Crisis Lifeline.</p></div>}
          {urgent === false && <div className="guided-intake-actions"><button className="button" type="button" onClick={() => setStep(1)}>Continue</button></div>}
        </section>
      )}

      {step === 1 && (
        <section className="guided-intake-step" aria-labelledby="intake-person-title">
          <p className="eyebrow">Who Needs Support?</p>
          <h2 id="intake-person-title">Who Are You Starting Intake For?</h2>
          <div className="guided-choice-grid">
            {people.map((item) => <button type="button" className={supportFor === item ? "selected" : ""} key={item} onClick={() => setSupportFor(item)}><strong>{item}</strong></button>)}
          </div>
          <div className="guided-intake-actions"><button className="button button-outline" type="button" onClick={() => setStep(0)}>Back</button><button className="button" type="button" disabled={!supportFor} onClick={() => setStep(2)}>Continue</button></div>
        </section>
      )}

      {step === 2 && (
        <section className="guided-intake-step" aria-labelledby="intake-service-title">
          <p className="eyebrow">Choose a Starting Point</p>
          <h2 id="intake-service-title">What Kind of Support Are You Exploring?</h2>
          <p>You do not need to know the perfect service. Assessment and intake help confirm the appropriate fit.</p>
          <div className="guided-choice-grid service-choice-grid">
            {services.map((item) => <button type="button" className={service === item.title ? "selected" : ""} key={item.slug} onClick={() => setService(item.title)}><strong>{item.plainTitle}</strong><span>{item.plainDescription}</span><small>{item.title}</small></button>)}
            <button type="button" className={service === "Not Sure Yet" ? "selected" : ""} onClick={() => setService("Not Sure Yet")}><strong>Not Sure Yet</strong><span>Let the intake team help identify a starting point.</span></button>
          </div>
          <div className="guided-intake-actions"><button className="button button-outline" type="button" onClick={() => setStep(1)}>Back</button><button className="button" type="button" disabled={!service} onClick={() => setStep(3)}>Continue</button></div>
        </section>
      )}

      {step === 3 && (
        <form className="guided-intake-step" name="intake-start" method="POST" data-netlify="true" netlify-honeypot="company-website" aria-labelledby="intake-coverage-title" onSubmit={async (event) => { event.preventDefault(); setSending(true); await saveLeadThenOpenIntake(event.currentTarget); }}>
          <input type="hidden" name="form-name" value="intake-start" />
          <p className="visually-hidden"><label>Leave this field empty<input name="company-website" tabIndex={-1} autoComplete="off" /></label></p>
          <input type="hidden" name="support-for" value={supportFor} />
          <input type="hidden" name="service" value={service} />
          <p className="eyebrow">Coverage and Next Step</p>
          <h2 id="intake-coverage-title">Which Coverage Should We Verify?</h2>
          <div className="guided-choice-grid coverage-choice-grid">
            {coverage.map((item) => <label className={insurance === item ? "selected" : ""} key={item}><input type="radio" name="insurance" value={item} checked={insurance === item} onChange={() => setInsurance(item)} /><strong>{item}</strong></label>)}
          </div>
          <div className="guided-intake-summary"><p className="eyebrow small">Your Selections</p><dl><div><dt>Support for</dt><dd>{supportFor}</dd></div><div><dt>Support need</dt><dd>{selectedService?.plainTitle || service}{selectedService && <small>Clinical service: {selectedService.title}</small>}</dd></div><div><dt>Coverage</dt><dd>{insurance || "Choose an option above"}</dd></div></dl><p>Your selections and contact details are saved so our team can follow up, then carried into StoneOak’s secure intake form. Please do not include diagnoses, member IDs, or health information here.</p></div>
          <IntakeContactFields />
          <div className="guided-intake-actions"><button className="button button-outline" type="button" onClick={() => setStep(2)}>Back</button><button className="button" type="submit" disabled={!insurance || sending}>{sending ? "Opening secure intake…" : "Continue to Secure Intake"}</button></div>
        </form>
      )}
    </div>
  );
}
