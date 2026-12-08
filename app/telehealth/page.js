import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import NetlifyForm from "@/components/NetlifyForm";
import RelatedPosts from "@/components/RelatedPosts";
import { faqSchema, orgId } from "@/lib/schema";
import { postsForTopic } from "@/lib/blog";
import { telehealthBenefits, telehealthFaqs } from "@/lib/telehealth";
import { insurances, services, site } from "@/lib/site";

export const metadata = {
  title: "Telehealth Behavioral Health Services in Texas",
  description: "All Stone Oak services by secure telehealth: counseling, assessments, skills training, and case management for ages 4–74 across Texas. Medicaid accepted.",
  alternates: { canonical: "/telehealth" },
};

const steps = [
  ["Request a visit", "Send the request form or call us. We confirm you are located in Texas and which service you need."],
  ["Verify coverage", "We check Medicaid, Texas Children’s Health Plan, or other insurance benefits and any authorization."],
  ["Get your link", "You receive simple instructions and a secure video link before your appointment."],
  ["Meet by video", "Join from a private space. Your provider confirms identity, location, and a safe way to reconnect."],
];

export default function TelehealthPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Service", "MedicalTherapy"],
    "@id": `${site.url}/telehealth#service`,
    name: "Telehealth Behavioral Health Services",
    serviceType: "Telehealth behavioral health",
    description: "Telehealth-only behavioral health services by secure video and phone, including assessments, counseling, skills training, case management, psychosocial rehabilitation, and crisis support for clients located in Texas.",
    provider: { "@id": orgId },
    areaServed: { "@type": "State", name: "Texas" },
    audience: { "@type": "PeopleAudience", suggestedMinAge: 4, suggestedMaxAge: 74 },
    availableChannel: { "@type": "ServiceChannel", name: "Telehealth (secure video and phone)", serviceUrl: `${site.url}/telehealth`, servicePhone: site.phoneE164, serviceLocation: { "@type": "VirtualLocation", url: `${site.url}/telehealth` } },
    url: `${site.url}/telehealth`,
  };
  return (
    <>
      <Breadcrumbs items={[["Telehealth", "/telehealth"]]} />
      <PageHero eyebrow="Telehealth Across Texas" title="Telehealth Behavioral Health Services in Texas" intro="Stone Oak is a telehealth-only practice. Every service happens by secure video from home, for ages 4 to 74, anywhere in Texas. No commute, no waiting room. Medicaid accepted." />
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">How It Works</p><h2>Getting Started With Telehealth</h2></div>
          <ol className="how-grid">{steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Services</p><h2>Every Service, by Telehealth</h2><p>Here is how each service works by secure video.</p></div>
          <div className="service-grid wide">
            {services.map((s) => <article className="service-card" key={s.slug}><p className="eyebrow small">{s.eyebrow}</p><h3><Link href={`/services/${s.slug}`}>{s.title}</Link></h3><p>{s.telehealth}</p><Link className="card-link" href={`/services/${s.slug}`}>Explore {s.title} →</Link></article>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Benefits</p><h2>Why Families Choose Telehealth</h2></div>
          <div className="benefit-grid">{telehealthBenefits.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
          <p className="centered note">Read more: <Link className="inline-link" href="/blog/benefits-of-telehealth-behavioral-health">the benefits of telehealth behavioral health</Link>.</p>
        </div>
      </section>
      <section className="section soft-section" id="request">
        <div className="shell intake-form-layout">
          <div>
            <p className="eyebrow">Request a Telehealth Visit</p>
            <h2>We’ll Call You to Get Started</h2>
            <ul className="check-list"><li>Available for clients located in Texas</li><li>We verify insurance and Medicaid for you</li><li>No health details needed on this form</li></ul>
            <p>Prefer to talk? Call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>, {site.hours}.</p>
          </div>
          <NetlifyForm name="telehealth-request" className="contact-form lead-form" submitLabel="Request a Telehealth Visit">
            <div className="field-row"><label>First name<input name="first-name" autoComplete="given-name" required /></label><label>Last name<input name="last-name" autoComplete="family-name" required /></label></div>
            <div className="field-row"><label>Phone<input type="tel" name="phone" autoComplete="tel" required /></label><label>Email<input type="email" name="email" autoComplete="email" /></label></div>
            <div className="field-row"><label>City in Texas<input name="city" autoComplete="address-level2" required /></label><label>Who is care for?<select name="care-for" defaultValue=""><option value="">Select</option><option>My child (4–12)</option><option>My teen (13–17)</option><option>Myself</option><option>Another adult</option><option>Our family</option></select></label></div>
            <div className="field-row"><label>Service of interest<select name="service" defaultValue="Individual & Family Counseling">{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Not sure</option></select></label><label>Insurance<select name="plan" defaultValue=""><option value="">Select</option>{insurances.map((i) => <option key={i.slug}>{i.name}</option>)}<option>Other plan</option><option>Not sure</option></select></label></div>
            <label className="checkbox"><input type="checkbox" name="in-texas" value="yes" required /> <span>The person receiving care will be located in Texas during visits.</span></label>
            <label className="checkbox"><input type="checkbox" name="consent" value="yes" required /> <span>I agree to be contacted by Stone Oak by phone, text, or email about my request.</span></label>
            <p className="form-note">Please do not include member IDs, dates of birth, diagnoses, or other health information.</p>
          </NetlifyForm>
        </div>
      </section>
      <section className="section">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Telehealth FAQs</p><h2>Questions About Telehealth</h2><p>See also our <Link className="text-link" href="/insurance">insurance and Medicaid page</Link>.</p></div>
          <FaqList items={telehealthFaqs} />
        </div>
      </section>
      <RelatedPosts posts={postsForTopic("telehealth")} eyebrow="Telehealth Guides" title="Learn More About Telehealth" />
      <CTA />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema(telehealthFaqs)} />
    </>
  );
}
