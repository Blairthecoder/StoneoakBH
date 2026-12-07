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
import { telehealthFaqs } from "@/lib/telehealth";
import { insurances, services, site } from "@/lib/site";

export const metadata = {
  title: "Telehealth Behavioral Health Services in Texas",
  description: "Secure telehealth counseling and behavioral health visits for children, teens, adults, and families anywhere in Texas. Medicaid accepted. Request a visit.",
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
    description: "Secure video visits for counseling and select assessment, case management, and follow-up behavioral health services for clients located in Texas.",
    provider: { "@id": orgId },
    areaServed: { "@type": "State", name: "Texas" },
    audience: { "@type": "PeopleAudience", suggestedMinAge: 4, suggestedMaxAge: 74 },
    availableChannel: { "@type": "ServiceChannel", name: "Telehealth (secure video)", serviceUrl: `${site.url}/telehealth`, servicePhone: site.phoneE164, serviceLocation: { "@type": "VirtualLocation", url: `${site.url}/telehealth` } },
    url: `${site.url}/telehealth`,
  };
  return (
    <>
      <Breadcrumbs items={[["Telehealth", "/telehealth"]]} />
      <PageHero eyebrow="Telehealth Across Texas" title="Telehealth Behavioral Health Services in Texas" intro="Meet with a Stone Oak professional by secure video from home, anywhere in Texas. Counseling and select assessment, case management, and follow-up visits, for ages 4 to 74. Medicaid accepted." />
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">How It Works</p><h2>Getting Started With Telehealth</h2></div>
          <ol className="how-grid">{steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Services</p><h2>What You Can Do by Telehealth</h2><p>Your care team recommends the best format for each service. Many families combine telehealth with in-person support.</p></div>
          <div className="service-grid wide">
            {services.map((s) => <article className="service-card" key={s.slug}><p className="eyebrow small">{s.eyebrow}</p><h3><Link href={`/services/${s.slug}`}>{s.title}</Link></h3><p>{s.telehealth}</p><Link className="card-link" href={`/services/${s.slug}`}>Explore {s.title} →</Link></article>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell two-column">
          <div><p className="eyebrow">Is Telehealth Right for You?</p><h2>When Telehealth Fits, and When In Person Is Better</h2></div>
          <div>
            <h3>Telehealth often works well for</h3>
            <ul className="check-list"><li>Counseling for teens, adults, and families</li><li>Busy schedules, school, and work</li><li>Families outside Houston or without reliable transportation</li><li>Follow-up and check-in appointments</li></ul>
            <h3>In-person care may be better for</h3>
            <ul className="check-list"><li>Young children who need hands-on skills practice</li><li>Goals that need to be practiced at home, school, or in the community</li><li>Situations where privacy at home is hard to find</li><li>Any situation involving immediate safety concerns (call 911 or 988)</li></ul>
            <p>Read more: <Link className="inline-link" href="/blog/telehealth-vs-in-person-behavioral-health">telehealth vs. in-person care</Link>.</p>
          </div>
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
