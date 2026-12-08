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
      <PageHero eyebrow="Texas Telehealth Services" title="Practical Support for Growth, Stability, and Everyday Life" intro="Our Houston-based team delivers care through secure telehealth across Texas. Services are selected through assessment and individualized planning." />
      <section className="section"><div className="shell service-grid wide">{services.map((service, index) => <article className="service-card" key={service.slug}><span className="card-number">{String(index + 1).padStart(2, "0")}</span><p className="eyebrow small">{service.eyebrow}</p><h2><Link href={`/services/${service.slug}`}>{service.title}</Link></h2><p>{service.short}</p><ul className="check-list">{service.bullets.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul><Link className="card-link" href={`/services/${service.slug}`}>Explore this service →</Link></article>)}</div></section>
      <section className="section soft-section"><div className="shell two-column"><div><p className="eyebrow">How Care Is Delivered</p><h2>Secure Telehealth Across Texas</h2></div><div><p>Stone Oak is based in Houston and provides behavioral health services through secure telehealth. We do not offer in-person appointments. Clients join visits from a private location in Texas using a compatible device and reliable internet connection.</p><p className="note">Service availability, clinical fit, health-plan authorization, and Texas residency or location requirements are confirmed before enrollment.</p></div></div></section>
      <CTA />
    </>
  );
}
