import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata = { title: "Contact Stone Oak Behavioral Health", description: "Contact our Houston-based telehealth behavioral health team. Call 281-896-3537 or send a general inquiry about Texas services and eligibility.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return <>
    <PageHero eyebrow="Contact Stone Oak" title="Let’s Talk About the Next Step" intro="Call, email, or send a general inquiry. Please use the secure intake form, not this contact form, for clinical or health information." />
    <section className="section"><div className="shell contact-grid">
      <div className="contact-panel">
        <p className="eyebrow light">Connect With Us</p><h2>We’re Here to Help You Understand Your Options</h2>
        <a href={site.phoneHref}>{site.phone}</a><a href={`mailto:${site.email}`}>{site.email}</a>
        <p>Based in Houston, Texas<br />Telehealth services only<br />Monday–Friday, 9 AM–5 PM</p>
        <div className="emergency-note"><strong>Need Immediate Help?</strong><span>Call 911 for immediate danger. Call or text 988 for crisis support.</span></div>
      </div>
      <form className="contact-form" name="general-inquiry" method="POST" action="/thank-you" data-netlify="true">
        <input type="hidden" name="form-name" value="general-inquiry" />
        <div className="field-row"><label>First name<input name="first-name" autoComplete="given-name" required /></label><label>Last name<input name="last-name" autoComplete="family-name" required /></label></div>
        <label>Email address<input type="email" name="email" autoComplete="email" required /></label>
        <label>Phone number<input type="tel" name="phone" autoComplete="tel" /></label>
        <label>What can we help with?<select name="topic" defaultValue=""><option value="" disabled>Select a topic</option><option>Services and eligibility</option><option>Insurance and benefits</option><option>Referral question</option><option>General question</option></select></label>
        <label>Message<textarea name="message" rows="5" maxLength="1000" required /></label>
        <p className="form-note">Do not include diagnoses, medications, dates of birth, policy numbers, or other protected health information.</p>
        <button className="button" type="submit">Send General Inquiry</button>
      </form>
    </div></section>
  </>;
}
