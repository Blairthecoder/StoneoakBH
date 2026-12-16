"use client";

import { useState } from "react";
import IntakeContactFields from "@/components/IntakeContactFields";
import { saveLeadThenOpenIntake } from "@/lib/intake";
import { insurances, services } from "@/lib/site";

export default function SecureIntakeForm({ fixedService, fixedInsurance }) {
  const [sending, setSending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setSending(true);
    await saveLeadThenOpenIntake(event.currentTarget);
  }

  return (
    <form className="secure-intake-form" name="intake-start" method="POST" data-netlify="true" netlify-honeypot="company-website" onSubmit={onSubmit}>
      <input type="hidden" name="form-name" value="intake-start" />
      <p className="visually-hidden"><label>Leave this field empty<input name="company-website" tabIndex={-1} autoComplete="off" /></label></p>
      {fixedService || fixedInsurance ? <input type="hidden" name="program" value={fixedService?.program || fixedInsurance?.scope} /> : null}
      {fixedService ? <input type="hidden" name="service" value={fixedService.title} /> : null}
      {fixedInsurance ? <input type="hidden" name="insurance" value={fixedInsurance.name} /> : null}

      {fixedService ? (
        <fieldset>
          <legend>Select Your Insurance</legend>
          <p>Choose the plan you would like StoneOak to verify.</p>
          <div className="intake-options">
            {insurances.filter((i) => i.scope === fixedService.program).map((insurance) => (
              <label key={insurance.slug}><input type="radio" name="insurance" value={insurance.name} required /> <span>{insurance.name}</span></label>
            ))}
            <label><input type="radio" name="insurance" value="Other, self-pay, or not sure" required /> <span>Other, Self-Pay, or Not Sure</span></label>
          </div>
        </fieldset>
      ) : null}

      {fixedInsurance ? (
        <fieldset>
          <legend>Select a Service</legend>
          <p>Choose the service that best matches the support you are seeking.</p>
          <div className="intake-options service-options">
            {services.filter((s) => s.program === fixedInsurance.scope).map((service) => (
              <label key={service.slug}><input type="radio" name="service" value={service.title} required /> <span>{service.title}</span></label>
            ))}
            <label><input type="radio" name="service" value="Not sure" required /> <span>Not Sure Yet</span></label>
          </div>
        </fieldset>
      ) : null}

      <IntakeContactFields />

      <div className="intake-privacy-note">
        <strong>No Clinical Details Here</strong>
        <span>Please do not include diagnoses, member IDs, or health information. You will add those on the secure intake form. Coverage, eligibility, and availability are confirmed before services begin.</span>
      </div>
      <button className="button" type="submit" disabled={sending}>{sending ? "Opening secure intake…" : "Continue to Secure Intake"}</button>
    </form>
  );
}
