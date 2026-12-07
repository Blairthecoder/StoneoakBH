import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import NetlifyForm from "@/components/NetlifyForm";
import { services, site } from "@/lib/site";

export const metadata = { title: "Contact Us: Houston Behavioral Health", description: "Contact Stone Oak Behavioral Health in Houston. Call 281-896-3537, Monday–Friday 9–5, or request an appointment or callback online.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <>
    <Breadcrumbs items={[["Contact", "/contact"]]} />
    <PageHero eyebrow="Contact Stone Oak" title="Support for Your Next Step" intro="Whether you have questions about our services, need help with Medicaid onboarding, or are ready to begin intake, we are here to guide you with clarity and care." />
    <section className="section"><div className="shell contact-grid">
      <div className="contact-panel">
        <p className="eyebrow light">Connect With Us</p><h2>We’re Here to Help You Understand Your Options</h2>
        <a href={site.phoneHref} data-track="click-to-call">{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a>
        <p>{site.name}<br />Houston, Texas<br />{site.hours}</p>
        <div className="emergency-note"><strong>Need Immediate Help?</strong><span>Call 911 for immediate danger. Call or text 988 for crisis support.</span></div>
      </div>
      <NetlifyForm name="general-inquiry" className="contact-form" submitLabel="Send Message">
        <div className="field-row"><label>First name<input name="first-name" autoComplete="given-name" required /></label><label>Last name<input name="last-name" autoComplete="family-name" required /></label></div>
        <div className="field-row"><label>Email address<input type="email" name="email" autoComplete="email" required /></label><label>Phone number<input type="tel" name="phone" autoComplete="tel" /></label></div>
        <div className="field-row">
          <label>What can we help with?<select name="topic" defaultValue="" required><option value="" disabled>Select a topic</option><option>Request an appointment</option><option>Request a callback</option><option>Services and eligibility</option><option>Insurance and Medicaid</option><option>Referral question</option><option>General question</option></select></label>
          <label>Service of interest<select name="service" defaultValue=""><option value="">Not sure yet</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select></label>
        </div>
        <div className="field-row">
          <label>Preferred contact method<select name="contact-method" defaultValue="Phone"><option>Phone</option><option>Text</option><option>Email</option></select></label>
          <label>Best time to reach you<select name="best-time" defaultValue="Any time"><option>Any time</option><option>Morning</option><option>Midday</option><option>Afternoon</option></select></label>
        </div>
        <label>Message<textarea name="message" rows="5" maxLength="1000" required /></label>
        <p className="form-note">Do not include diagnoses, medications, dates of birth, policy numbers, or other protected health information. Use secure intake for those details.</p>
      </NetlifyForm>
    </div></section>
  </>;
}
