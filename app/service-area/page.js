import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { services, site } from "@/lib/site";

export const metadata = {
  title: "Telehealth Service Area: Houston & All of Texas",
  description: "Houston-based Stone Oak Behavioral Health provides telehealth services to clients in Houston, Galveston, the Gulf Coast, and across Texas.",
  alternates: { canonical: "/service-area" },
};

const areaFaqs = [
  ["Do you serve families outside Houston?", "Yes. Because all services are provided by telehealth, eligible clients located anywhere in Texas can receive care, including Galveston and Gulf Coast communities."],
  ["Do you have an office I can visit?", "Stone Oak is a telehealth-only practice based in Houston. All services happen by secure video and phone, so there is no office visit or commute."],
  ["Can I use telehealth if I travel outside Texas?", "Clients need to be located in Texas at the time of each visit. Let your provider know about travel so sessions can be scheduled accordingly."],
];

export default function ServiceAreaPage() {
  return (
    <>
      <Breadcrumbs items={[["Service Area", "/service-area"]]} />
      <PageHero eyebrow="Service Area" title="Telehealth Behavioral Health for Houston and All of Texas" intro="Stone Oak is a Houston-based telehealth practice. Families in Houston, Galveston, the Gulf Coast, and across Texas can get care by secure video from home." />
      <section className="section">
        <div className="shell values-grid">
          <article><p className="eyebrow small">Our Home Base</p><h2>Houston &amp; the Gulf Coast</h2><p>Our team is based in Houston and serves families across Harris County, Galveston, and the Gulf Coast. Telehealth means no drive across town or across the causeway. Available {site.hours}.</p></article>
          <article><p className="eyebrow small">Statewide</p><h2>Anywhere in Texas</h2><p>Eligible clients located anywhere in Texas can access assessments, counseling, skills training, case management, and more by secure video, from cities to rural communities.</p></article>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell two-column">
          <div><p className="eyebrow">How It Works</p><h2>All Care by Telehealth</h2></div>
          <div><p>Every Stone Oak service happens by secure video and phone, so location is never a barrier to care. <Link className="text-link" href="/telehealth">See how telehealth works</Link> or read <Link className="text-link" href="/blog/how-telehealth-behavioral-health-works-in-texas">our guide to telehealth in Texas</Link>.</p></div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Services Available</p><h2>Telehealth Services We Provide</h2></div>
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
