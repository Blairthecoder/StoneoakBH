import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { services } from "@/lib/site";

export const metadata = {
  title: "Telehealth Behavioral Health Services in Texas",
  description: "Explore telehealth assessments, counseling, skills training, case management, psychosocial rehabilitation, and crisis support from a Houston-based team serving Texas.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Texas Telehealth Services" title="What Kind of Help Are You Looking For?" intro="Start with the situation that feels familiar. You do not need to know the clinical service name because intake and assessment help determine the appropriate fit." />
      <section className="section"><div className="shell service-grid wide">{services.map((service, index) => <article className="service-card plain-language-card" key={service.slug}><span className="card-number">{String(index + 1).padStart(2, "0")}</span><p className="eyebrow small">Clinical Service: {service.title}</p><h2><Link href={`/services/${service.slug}`}>{service.plainTitle}</Link></h2><p>{service.plainDescription}</p><ul className="check-list">{service.bullets.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul><Link className="card-link" href={`/services/${service.slug}`}>See How This Support Works →</Link></article>)}</div></section>
      <section className="section soft-section"><div className="shell resource-card-grid"><article className="resource-card"><p className="eyebrow small">Begin With the Person</p><h2><Link href="/who-we-help">Support by Life Stage</Link></h2><p>Explore how Stone Oak approaches support for children, teens, adults, and families.</p><Link className="text-link" href="/who-we-help">See Who We Help →</Link></article><article className="resource-card"><p className="eyebrow small">Begin With the Concern</p><h2><Link href="/support">Plain-Language Guidance</Link></h2><p>Start with emotional regulation, family conflict, behavior changes, grief, or care coordination instead of a program name.</p><Link className="text-link" href="/support">Explore Common Concerns →</Link></article></div></section>
      <section className="section"><div className="shell two-column"><div><p className="eyebrow">How Care Is Delivered</p><h2>Secure Telehealth Across Texas</h2></div><div><p>Stone Oak is based in Houston and provides behavioral health services through secure telehealth. We do not offer in-person appointments. Clients join visits from a private location in Texas using a compatible device and reliable internet connection.</p><p className="note">Service availability, clinical fit, health-plan authorization, and Texas residency or location requirements are confirmed before enrollment.</p></div></div></section>
      <CTA />
    </>
  );
}
