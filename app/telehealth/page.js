import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import NetlifyForm from "@/components/NetlifyForm";
import PrefillFromQuery from "@/components/PrefillFromQuery";
import RelatedPosts from "@/components/RelatedPosts";
import ProofStrip from "@/components/ProofStrip";
import { faqSchema, orgId } from "@/lib/schema";
import { postsForTopic } from "@/lib/blog";
import { telehealthBenefits, telehealthFaqs } from "@/lib/telehealth";
import { insurances, programs, services, site } from "@/lib/site";

export const metadata = {
  title: "Online Counseling in Texas: Kids, Teens & Adults",
  description: "Online therapy by secure video for clients anywhere in Texas. No wait list, free consultation. Aetna, Cigna, and BCBS of Texas accepted. Houston-based.",
  alternates: { canonical: "/telehealth" },
};

const steps = [
  ["Ask about counseling", "Send the request form or call us. Ask about a free consultation. We confirm you are located in Texas."],
  ["Verify coverage", "We check Aetna, Cigna, or BCBS of Texas benefits, or discuss other payment options."],
  ["Get matched", "You are matched with a clinician based on needs, availability, and expertise, and receive a secure video link."],
  ["Meet online", "Join from a private space. Your clinician confirms identity, location, and a safe way to reconnect."],
];

export default function TelehealthPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Service", "MedicalTherapy"],
    "@id": `${site.url}/telehealth#service`,
    name: "Online Counseling in Texas",
    serviceType: "Online counseling (telehealth therapy)",
    description: "Online counseling by secure video for children, teens, and adults located anywhere in Texas, from a Houston-based practice.",
    provider: { "@id": orgId },
    areaServed: { "@type": "State", name: "Texas" },
    availableChannel: { "@type": "ServiceChannel", name: "Online counseling (secure video)", serviceUrl: `${site.url}/telehealth`, servicePhone: site.phoneE164, serviceLocation: { "@type": "VirtualLocation", url: `${site.url}/telehealth` } },
    url: `${site.url}/telehealth`,
  };
  return (
    <>
      <Breadcrumbs items={[["Online Counseling", "/telehealth"]]} />
      <PageHero eyebrow="Online Counseling Across Texas" title="Online Counseling in Texas for Children, Teens, and Adults" intro="Meet a StoneOak clinician by secure video from anywhere in Texas. No commute, no waiting room, and no wait list. Aetna, Cigna, and Blue Cross Blue Shield of Texas accepted."  actions={[["Ask about counseling", "#request"], ["Verify my insurance", "/insurance#verify"]]} phone />
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">How It Works</p><h2>Getting Started With Online Counseling</h2></div>
          <ol className="how-grid">{steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
        </div>
      </section>
      <section className="section soft-section" id="request">
        <div className="shell intake-form-layout">
          <div>
            <p className="eyebrow">Ask about counseling</p>
            <h2>We’ll Call You to Get Started</h2>
            <ul className="check-list"><li>Available for clients located anywhere in Texas</li><li>No wait list, free consultation</li><li>We verify Aetna, Cigna, and BCBS of Texas benefits</li><li>No health details needed on this form</li></ul>
            <p>Prefer to talk? Call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>. {site.responseTime}</p>
          </div>
          <NetlifyForm name="telehealth-request" className="contact-form lead-form" submitLabel="Ask about counseling">
            <input type="hidden" name="service" defaultValue="" />
            <div className="field-row"><label>First name<input name="first-name" autoComplete="given-name" required /></label><label>Phone<input type="tel" name="phone" autoComplete="tel" required /></label></div>
            <label>Email <span className="optional">(optional)</span><input type="email" name="email" autoComplete="email" /></label>
            <div className="field-row"><label>Who is the care for?<select aria-label="Who is the care for?" name="care-for" defaultValue=""><option value="">Select</option><option>Myself</option><option>My child or teen</option><option>Another adult</option></select></label><label>Insurance<select aria-label="Insurance" name="plan" defaultValue=""><option value="">Select</option>{insurances.map((i) => <option key={i.slug}>{i.name}</option>)}<option>Another plan or self-pay</option><option>Not sure</option></select></label></div>
            <label className="checkbox"><input type="checkbox" name="in-texas" value="yes" required /> <span>The person receiving care will be located in Texas during sessions.</span></label>
            <label className="checkbox"><input type="checkbox" name="consent" value="yes" required /> <span>StoneOak may contact me by phone, text, or email about this request.</span></label>
            <p className="form-note">Please don’t include member IDs, dates of birth, diagnoses, or other health information.</p>
          </NetlifyForm>
          <PrefillFromQuery formName="telehealth-request" map={{ for: "care-for", plan: "plan", service: "service" }} />
        </div>
      </section>
      <ProofStrip compact />
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Counseling</p><h2>Online Counseling Services</h2><p>{programs.counseling.delivery}.</p></div>
          <div className="service-grid two">
            {services.filter((s) => s.program === "counseling").map((s) => <article className="service-card" key={s.slug}><p className="eyebrow small">{s.eyebrow}</p><h3><Link href={`/services/${s.slug}`}>{s.title}</Link></h3><p>{s.telehealth}</p><Link className="card-link" href={`/services/${s.slug}`}>Explore {s.title}</Link></article>)}
          </div>
          <p className="centered note">Looking for Medicaid case management, skills training, or psychosocial rehabilitation? These <Link className="inline-link" href="/community-services">community services</Link> are delivered at home, in the community, or by telehealth, as applicable.</p>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Benefits</p><h2>Benefits of Online Counseling</h2></div>
          <div className="benefit-grid">{telehealthBenefits.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
          <p className="centered note">Read more: <Link className="inline-link" href="/blog/benefits-of-telehealth-behavioral-health">the benefits of telehealth</Link> and <Link className="inline-link" href="/blog/does-online-therapy-work">does online therapy work?</Link></p>
        </div>
      </section>
      <section className="section">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Online Counseling FAQs</p><h2>Questions About Online Counseling</h2><p>See also our <Link className="text-link" href="/insurance">insurance page</Link>.</p></div>
          <FaqList items={telehealthFaqs} />
        </div>
      </section>
      <RelatedPosts posts={postsForTopic("telehealth")} eyebrow="Online Therapy Guides" title="Learn More About Online Therapy" />
      <CTA />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema(telehealthFaqs)} />
    </>
  );
}
