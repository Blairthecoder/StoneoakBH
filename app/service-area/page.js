import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { services, site } from "@/lib/site";

export const metadata = {
  title: "Service Area: Houston, Humble, Spring & Katy",
  description: "Houston-based StoneOak offers online counseling anywhere in Texas and Medicaid community services in Greater Houston, including Humble, Spring, Katy, and surrounding areas.",
  alternates: { canonical: "/service-area" },
};

const areaFaqs = [
  ["Do you serve clients outside Houston?", "Yes. Online counseling is available to clients located anywhere in Texas. Community services are for eligible individuals in Greater Houston."],
  ["Do you have an office I can visit?", "StoneOak counseling is provided online by secure video, so there is no office visit or commute. Community services may be delivered at home, in the community, or by telehealth, as applicable."],
  ["Which Houston-area communities do community services cover?", "Greater Houston, including Humble, Spring, Katy, and surrounding areas. Ask about eligibility and availability for your area."],
  ["Can I have online counseling if I travel outside Texas?", "Clients need to be located in Texas at the time of each session. Let your clinician know about travel so sessions can be scheduled accordingly."],
];

export default function ServiceAreaPage() {
  const counseling = services.filter((s) => s.program === "counseling");
  const community = services.filter((s) => s.program === "community");
  return (
    <>
      <Breadcrumbs items={[["Service Area", "/service-area"]]} />
      <PageHero eyebrow="Service Area" title="Rooted in Houston, Counseling Across Texas" intro="StoneOak is based in Houston. Online counseling is available to clients located anywhere in Texas, and community services are available to eligible individuals in Greater Houston."  actions={[["Ask about counseling", "/telehealth#request"], ["Ask about community services", "/start"]]} phone />
      <section className="section">
        <div className="shell values-grid">
          <article><p className="eyebrow small">Statewide</p><h2>Online Counseling Anywhere in Texas</h2><p>Children, teens, and adults located anywhere in Texas can meet a StoneOak clinician by secure video, from Houston to rural communities. <Link className="inline-link" href="/telehealth">How online counseling works</Link></p></article>
          <article><p className="eyebrow small">Greater Houston</p><h2>Community Services Near You</h2><p>Medicaid community services are for eligible individuals in Greater Houston, including {site.localAreas.slice(0, -1).join(", ")}, and {site.localAreas.at(-1)}. Delivered at home, in the community, or by telehealth, as applicable. <Link className="inline-link" href="/community-services">About community services</Link></p></article>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Local Communities</p><h2>Greater Houston Communities We Serve</h2></div>
          <div className="principles-grid">{site.localAreas.map((a) => <article key={a}><h3>{a}</h3><p>Online counseling, plus community services for eligible individuals.</p></article>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Services Available</p><h2>Services by Area</h2></div>
          <div className="intake-link-grid">
            {counseling.map((s) => <Link className="intake-link-card" key={s.slug} href={`/services/${s.slug}`}><span>Online, all of Texas</span><strong>{s.title}</strong><small>Learn More</small></Link>)}
            {community.map((s) => <Link className="intake-link-card" key={s.slug} href={`/services/${s.slug}`}><span>Greater Houston, Medicaid</span><strong>{s.title}</strong><small>Learn More</small></Link>)}
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell faq-grid"><div><p className="eyebrow">Service Area Questions</p><h2>Can StoneOak Serve My Area?</h2><p>Call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a> to confirm availability.</p></div><FaqList items={areaFaqs} /></div>
      </section>
      <CTA />
      <JsonLd data={faqSchema(areaFaqs)} />
    </>
  );
}
