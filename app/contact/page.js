import { pages } from "@/lib/pages";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import NetlifyForm from "@/components/NetlifyForm";
import SecureFormLink from "@/components/SecureFormLink";
import { services, site } from "@/lib/site";

export const metadata = { title: "Contact Us: Ask About Online Counseling", description: "Contact StoneOak Behavioral Health in Houston. Call 281-504-7187 or send a message to ask about online counseling, a free consultation, or community services.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <>
    <Breadcrumbs items={[["Contact", "/contact"]]} />
    <PageHero eyebrow={pages.contact.eyebrow} title={pages.contact.title} intro={pages.contact.intro} />
    <section className="section"><div className="shell contact-grid">
      <div className="contact-panel">
        <p className="eyebrow light">Connect With Us</p><h2>We’re Here to Help You Understand Your Options</h2>
        <a href={site.phoneHref} data-track="click-to-call">{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a>
        <p>{site.name}<br />Houston, Texas<br />{site.responseTime}</p>
        <div className="secure-form-links"><strong>Ready to Start? Use a Secure Form</strong><SecureFormLink program="counseling" className="">Counseling Inquiry Form</SecureFormLink><SecureFormLink program="community" className="">Community Services Intake Form</SecureFormLink></div>
        <div className="emergency-note"><strong>Need Immediate Help?</strong><span>{site.crisis} You can also call or text 988.</span></div>
      </div>
      <NetlifyForm name="general-inquiry" className="contact-form" submitLabel="Send Message">
        <div className="field-row"><label>First name<input name="first-name" autoComplete="given-name" required /></label><label>Last name<input name="last-name" autoComplete="family-name" required /></label></div>
        <div className="field-row"><label>Email address<input type="email" name="email" autoComplete="email" required /></label><label>Phone number<input type="tel" name="phone" autoComplete="tel" /></label></div>
        <div className="field-row">
          <label>What can we help with?<select aria-label="What can we help with?" name="topic" defaultValue="" required><option value="" disabled>Select a topic</option><option>Ask about counseling</option><option>Free consultation</option><option>Community services eligibility</option><option>Insurance or payment options</option><option>Referral question</option><option>General question</option></select></label>
          <label>Service of interest<select aria-label="Service of interest" name="service" defaultValue=""><option value="">Not sure yet</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select></label>
        </div>
        <div className="field-row">
          <label>Preferred contact method<select aria-label="Preferred contact method" name="contact-method" defaultValue="Phone"><option>Phone</option><option>Text</option><option>Email</option></select></label>
          <label>Best time to reach you<select aria-label="Best time to reach you" name="best-time" defaultValue="Any time"><option>Any time</option><option>Morning</option><option>Midday</option><option>Afternoon</option></select></label>
        </div>
        <label>Message<textarea name="message" rows="5" maxLength="1000" required /></label>
        <p className="form-note">Do not include diagnoses, medications, dates of birth, policy numbers, or other protected health information. Use secure intake for those details.</p>
      </NetlifyForm>
    </div></section>
  </>;
}
