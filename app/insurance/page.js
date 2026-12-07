import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import NetlifyForm from "@/components/NetlifyForm";
import { faqSchema } from "@/lib/schema";
import RelatedPosts from "@/components/RelatedPosts";
import { postsForTopic } from "@/lib/blog";
import { insurances, services, site } from "@/lib/site";

export const metadata = {
  title: "Insurance & Medicaid Verification",
  description: "Stone Oak Behavioral Health works with Texas Medicaid, Texas Children’s Health Plan, and other plans in Houston. Request a free insurance verification online.",
  alternates: { canonical: "/insurance" },
};

const insuranceFaqs = [
  ["Do you accept Texas Medicaid?", "Yes. Stone Oak works with Texas Medicaid to provide behavioral health services for eligible children, adults, and families. We verify eligibility and any authorization before services begin."],
  ["Do you accept Texas Children’s Health Plan?", "Yes. We work with Texas Children’s Health Plan. Our team confirms benefits and authorization requirements for each client."],
  ["How long does insurance verification take?", "Our team typically follows up during business hours, Monday through Friday, 9 AM to 5 PM. Timing can depend on the health plan."],
  ["Does verification cost anything or commit me to services?", "No. Verification is free and does not commit you to services. It helps you understand your options before you begin."],
  ["Why don’t you ask for my member ID here?", "To protect your privacy, this form collects only contact details and your plan name. Our team will collect member information securely when we follow up or during secure intake."],
];

export default function InsurancePage() {
  return (
    <>
      <Breadcrumbs items={[["Insurance", "/insurance"]]} />
      <PageHero eyebrow="Insurance & Medicaid" title="Check Your Coverage for Behavioral Health Services" intro="We work with Texas Medicaid, Texas Children’s Health Plan, and other plans. Request a free verification and our team will confirm benefits, authorization, and eligibility before services begin." />
      <section className="section">
        <div className="shell">
          <div className="insurance-grid">
            {insurances.map((insurance) => <Link className="insurance-card" key={insurance.slug} href={`/start/insurance/${insurance.slug}`}><span>Accepted Plan</span><strong>{insurance.name}</strong><small>Start With This Plan →</small></Link>)}
          </div>
          <p className="coverage-disclaimer">Benefits and network participation can change. Coverage is confirmed for each client before services begin. Don’t see your plan? Request a verification below.</p>
        </div>
      </section>
      <section className="section soft-section" id="verify">
        <div className="shell intake-form-layout">
          <div>
            <p className="eyebrow">Free Insurance Verification</p>
            <h2>We’ll Check Your Benefits for You</h2>
            <ul className="check-list">
              <li>Free and no commitment</li>
              <li>Follow-up during business hours</li>
              <li>No member ID or health details needed on this form</li>
            </ul>
            <p>Prefer to talk? Call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>, {site.hours}.</p>
          </div>
          <NetlifyForm name="insurance-verification" className="contact-form lead-form" submitLabel="Request Free Verification">
            <div className="field-row"><label>First name<input name="first-name" autoComplete="given-name" required /></label><label>Last name<input name="last-name" autoComplete="family-name" required /></label></div>
            <div className="field-row"><label>Phone<input type="tel" name="phone" autoComplete="tel" required /></label><label>Email<input type="email" name="email" autoComplete="email" /></label></div>
            <label>Insurance plan<select name="plan" defaultValue="" required><option value="" disabled>Select a plan</option>{insurances.map((i) => <option key={i.slug}>{i.name}</option>)}<option>Other plan</option><option>Not sure</option></select></label>
            <label>Service of interest<select name="service" defaultValue=""><option value="">Not sure yet</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select></label>
            <div className="field-row"><label>Who is care for?<select name="care-for" defaultValue=""><option value="">Select</option><option>My child (4–12)</option><option>My teen (13–17)</option><option>Myself</option><option>Another adult</option><option>Our family</option></select></label><label>Best time to call<select name="best-time" defaultValue="Any time"><option>Any time</option><option>Morning</option><option>Midday</option><option>Afternoon</option></select></label></div>
            <label className="checkbox"><input type="checkbox" name="consent" value="yes" required /> <span>I agree to be contacted by Stone Oak by phone, text, or email about my request.</span></label>
            <p className="form-note">Please do not include member IDs, dates of birth, diagnoses, or other health information.</p>
          </NetlifyForm>
        </div>
      </section>
      <section className="section">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Insurance Questions</p><h2>Coverage FAQs</h2></div>
          <FaqList items={insuranceFaqs} />
        </div>
      </section>
      <RelatedPosts posts={postsForTopic("insurance")} eyebrow="Insurance Guides" title="Understand Your Coverage" />
      <JsonLd data={faqSchema(insuranceFaqs)} />
    </>
  );
}
