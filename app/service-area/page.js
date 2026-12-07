import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { services, site } from "@/lib/site";

export const metadata = {
  title: "Service Area: Houston, Galveston & Gulf Coast",
  description: "Stone Oak Behavioral Health serves Houston, Galveston, and surrounding Texas Gulf Coast communities with in-home, school, and community services, plus telehealth.",
  alternates: { canonical: "/service-area" },
};

const areaFaqs = [
  ["Do you provide services in Galveston?", "Yes. Stone Oak serves families in Houston, Galveston, and surrounding Gulf Coast communities. Availability for a specific address is confirmed during intake."],
  ["Do you come to our home or my child’s school?", "Depending on eligibility and the care plan, many services can be provided in the home, at school, or in the community."],
  ["Can I receive services if I live outside Houston?", "Telehealth may be available across Texas when appropriate for the client and service. Call 281-896-3537 to check availability for your area."],
];

export default function ServiceAreaPage() {
  return (
    <>
      <Breadcrumbs items={[["Service Area", "/service-area"]]} />
      <PageHero eyebrow="Service Area" title="Behavioral Health Services in Houston, Galveston & the Gulf Coast" intro="Stone Oak proudly serves children and families across the Gulf Coast region of Texas, in the home, at school, in the community, and through telehealth." />
      <section className="section">
        <div className="shell values-grid">
          <article><p className="eyebrow small">Greater Houston</p><h2>Houston &amp; Harris County</h2><p>In-home, in-school, and community behavioral health services for children, adolescents, adults, and families throughout Houston. Our team is based in Houston and available {site.hours}.</p></article>
          <article><p className="eyebrow small">Galveston County</p><h2>Galveston &amp; Surrounding Communities</h2><p>Families in Galveston and nearby Gulf Coast communities can access assessments, skills training, case management, counseling, and more, depending on eligibility and availability.</p></article>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell two-column">
          <div><p className="eyebrow">Telehealth</p><h2>Telehealth Across Texas</h2></div>
          <div><p>When it fits the person’s needs and the service plan, telehealth can make support easier to reach for families across Texas. <Link className="text-link" href="/telehealth">See telehealth services</Link> or read <Link className="text-link" href="/blog/how-telehealth-behavioral-health-works-in-texas">how telehealth works in Texas</Link>.</p></div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Services Available</p><h2>Local Services We Provide</h2></div>
          <div className="intake-link-grid">{services.map((s) => <Link className="intake-link-card" key={s.slug} href={`/services/${s.slug}`}><span>{s.eyebrow}</span><strong>{s.title}</strong><small>Learn More →</small></Link>)}</div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell faq-grid"><div><p className="eyebrow">Service Area Questions</p><h2>Can Stone Oak Serve My Area?</h2><p>Call <a className="text-link" href={site.phoneHref}>{site.phone}</a> to confirm availability.</p></div><FaqList items={areaFaqs} /></div>
      </section>
      <CTA />
      <JsonLd data={faqSchema(areaFaqs)} />
    </>
  );
}
