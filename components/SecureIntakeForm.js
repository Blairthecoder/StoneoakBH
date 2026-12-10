import { insurances, services, site } from "@/lib/site";

export default function SecureIntakeForm({ fixedService, fixedInsurance }) {
  return (
    <form className="secure-intake-form" action={site.intakeUrl} method="GET" target="_blank">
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

      <div className="intake-privacy-note">
        <strong>No Personal or Clinical Details Here</strong>
        <span>Your selection opens StoneOak’s secure intake form in a new tab. Coverage, eligibility, and availability are confirmed before services begin.</span>
      </div>
      <button className="button button-square" type="submit">Continue to Secure Intake</button>
    </form>
  );
}
