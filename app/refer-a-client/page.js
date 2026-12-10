import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import NetlifyForm from "@/components/NetlifyForm";
import { services, site } from "@/lib/site";

export const metadata = { title: "Refer Someone: Schools, Doctors & Agencies", description: "Schools, doctors, case managers, and community partners can refer someone to StoneOak for online counseling in Texas or Medicaid community services in Houston.", alternates: { canonical: "/refer-a-client" } };

export default function ReferClientPage() {
  return <>
    <Breadcrumbs items={[["Refer Someone", "/refer-a-client"]]} />
    <PageHero eyebrow="For Community Partners" title="Refer Someone to StoneOak" intro="We welcome referrals from schools, healthcare providers, case managers, community organizations, and family advocates for online counseling or Medicaid community services. A member of our team will follow up during business hours." />
    <section className="section"><div className="shell referral-grid">
      <div>
        <p className="eyebrow">How Referrals Work</p><h2>Help Us Make the Handoff Clear</h2>
        <p>Please confirm that the parent, guardian, or client is aware of the referral and agrees to be contacted. Our team reviews service fit, location, insurance or Medicaid eligibility, and next steps. Counseling is online anywhere in Texas; community services are for eligible individuals in Greater Houston.</p>
        <ol className="steps-list">
          <li><span>1</span><div><h3>Send Your Contact Details</h3><p>Use the partner form so our intake team can reach you. No client health information is needed here.</p></div></li>
          <li><span>2</span><div><h3>Share the Secure Intake</h3><p>The parent, guardian, or client completes the <Link className="text-link" href="/start">secure intake form</Link> directly.</p></div></li>
          <li><span>3</span><div><h3>Coordinate the Next Step</h3><p>With appropriate consent in place, we coordinate documentation and keep you informed.</p></div></li>
        </ol>
        <p>Questions about referral workflow? Call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>.</p>
      </div>
      <NetlifyForm name="referral-partner" className="contact-form lead-form" submitLabel="Submit Referral Request">
        <div className="field-row"><label>Your name<input name="referrer-name" autoComplete="name" required /></label><label>Organization / agency<input name="organization" autoComplete="organization" /></label></div>
        <div className="field-row"><label>Your email<input type="email" name="email" autoComplete="email" required /></label><label>Your phone<input type="tel" name="phone" autoComplete="tel" required /></label></div>
        <label>Your role<select aria-label="Your role" name="role" defaultValue=""><option value="">Select</option><option>School / counselor</option><option>Pediatrician / medical provider</option><option>Case manager / caseworker</option><option>Community organization</option><option>Family member / advocate</option><option>Other</option></select></label>
        <fieldset className="checkbox-group"><legend>Services requested</legend>{services.map((s) => <label className="checkbox" key={s.slug}><input type="checkbox" name="services-requested" value={s.title} /> <span>{s.title}</span></label>)}<label className="checkbox"><input type="checkbox" name="services-requested" value="Not sure" /> <span>Not sure</span></label></fieldset>
        <label>Notes for our intake team<textarea name="notes" rows="4" maxLength="800" placeholder="Best time to reach you, general area (city), or referral workflow questions" /></label>
        <label className="checkbox"><input type="checkbox" name="guardian-aware" value="yes" required /> <span>I confirm the parent, guardian, or client is aware of this referral and has agreed to be contacted.</span></label>
        <p className="form-note">Do not include the client’s name, date of birth, diagnosis, or insurance ID. The family shares those details through secure intake.</p>
      </NetlifyForm>
    </div></section>
    <CTA />
  </>;
}
