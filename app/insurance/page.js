import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import NetlifyForm from "@/components/NetlifyForm";
import { faqSchema } from "@/lib/schema";
import RelatedPosts from "@/components/RelatedPosts";
import { postsForTopic } from "@/lib/blog";
import { insurances, programs, services, site } from "@/lib/site";

const counselingPlans = insurances.filter((i) => i.scope === "counseling");
const medicaid = insurances.find((i) => i.scope === "community");

export const metadata = {
  title: "Insurance: Aetna, Cigna & BCBS of Texas",
  description: "StoneOak online counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Medicaid applies to community services. Request a free verification.",
  alternates: { canonical: "/insurance" },
};

const insuranceFaqs = [
  ["What insurance do you accept for counseling?", "StoneOak counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Benefits vary by plan, so we verify coverage before you start."],
  ["Do you accept Medicaid?", "Medicaid applies to StoneOak community services, such as targeted case management, skills development training, and psychosocial rehabilitation. These services have a separate eligibility process. Counseling does not currently accept Medicaid."],
  ["What if my plan is not listed?", "Ask about additional payment options. Our team will explain what is available before you schedule."],
  ["Do you offer a free consultation?", "Yes. Contact us to ask about a free consultation and next steps."],
  ["Does verification cost anything or commit me to services?", "No. Verification is free and does not commit you to services."],
  ["Why don’t you ask for my member ID here?", "To protect your privacy, this form collects only contact details and your plan name. Our team will collect member information securely when we follow up."],
];

export default function InsurancePage() {
  return (
    <>
      <Breadcrumbs items={[["Insurance", "/insurance"]]} />
      <PageHero eyebrow="Insurance & Payment" title="Insurance for Online Counseling in Texas" intro="StoneOak counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Ask about additional payment options and a free consultation. Medicaid applies to community services through a separate eligibility process."  actions={[["Verify my insurance", "#verify"], ["Ask about counseling", "/telehealth#request"]]} phone />
      <section className="section">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">{programs.counseling.label}</p><h2>Plans Accepted for Counseling</h2></div>
          <div className="insurance-grid">
            {counselingPlans.map((insurance) => <Link className="insurance-card" key={insurance.slug} href={`/start/insurance/${insurance.slug}`}><span>Counseling</span>{insurance.logo ? <img className="insurance-logo" src={insurance.logo} alt={insurance.name} /> : <strong>{insurance.name}</strong>}<small>Start With This Plan</small></Link>)}
          </div>
          <p className="coverage-disclaimer">Benefits and network participation can change. Coverage is confirmed for each client before services begin. Don’t see your plan? Ask about additional payment options.</p>
        </div>
      </section>
      <section className="section soft-section" id="verify">
        <div className="shell intake-form-layout">
          <div>
            <p className="eyebrow">Free Insurance Verification</p>
            <h2>We’ll Check Your Benefits for You</h2>
            <ul className="check-list">
              <li>Free and no commitment</li>
              <li>No wait list for counseling</li>
              <li>Follow-up during business hours</li>
              <li>No member ID or health details needed on this form</li>
            </ul>
            <p>Prefer to talk? Call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>. {site.responseTime}</p>
            <p>Not sure which service you need? <Link className="inline-link" href="/find-care">Find your care path</Link> to see which service fits and whether your plan is accepted.</p>
          </div>
          <NetlifyForm name="insurance-verification" className="contact-form lead-form" submitLabel="Request Free Verification">
            <div className="field-row"><label>First name<input name="first-name" autoComplete="given-name" required /></label><label>Last name<input name="last-name" autoComplete="family-name" required /></label></div>
            <div className="field-row"><label>Phone<input type="tel" name="phone" autoComplete="tel" required /></label><label>Email<input type="email" name="email" autoComplete="email" /></label></div>
            <label>Insurance plan<select aria-label="Insurance plan" name="plan" defaultValue="" required><option value="" disabled>Select a plan</option>{insurances.map((i) => <option key={i.slug}>{i.name}</option>)}<option>Other plan or self-pay</option><option>Not sure</option></select></label>
            <label>Service of interest<select aria-label="Service of interest" name="service" defaultValue=""><option value="">Not sure yet</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select></label>
            <div className="field-row"><label>Who is the care for?<select aria-label="Who is the care for?" name="care-for" defaultValue=""><option value="">Select</option><option>My child</option><option>My teen</option><option>Myself</option><option>Another adult</option></select></label><label>Best time to call<select aria-label="Best time to call" name="best-time" defaultValue="Any time"><option>Any time</option><option>Morning</option><option>Midday</option><option>Afternoon</option></select></label></div>
            <label className="checkbox"><input type="checkbox" name="consent" value="yes" required /> <span>I agree to be contacted by StoneOak by phone, text, or email about my request.</span></label>
            <p className="form-note">Please do not include member IDs, dates of birth, diagnoses, or other health information.</p>
          </NetlifyForm>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">{programs.community.label}</p><h2>Medicaid for Community Services</h2><p>Targeted case management, skills development training, and psychosocial rehabilitation work with {medicaid.name} through a separate eligibility process. <Link className="inline-link" href="/community-services">About community services</Link></p></div>
          <div className="insurance-grid"><div className="insurance-card static"><span>Community services</span><img className="insurance-logo tall" src="/images/insurance/tchp.png" alt="Texas Children’s Health Plan" /><small>Medicaid managed care plan</small></div></div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Insurance Questions</p><h2>Coverage FAQs</h2></div>
          <FaqList items={insuranceFaqs} />
        </div>
      </section>
      <RelatedPosts posts={postsForTopic("insurance")} eyebrow="Insurance & Cost Guides" title="Understand Coverage and Cost" />
      <JsonLd data={faqSchema(insuranceFaqs)} />
    </>
  );
}
