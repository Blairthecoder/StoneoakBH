import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import { services } from "@/lib/site";

export const metadata = {
  title: "Telehealth Behavioral Health Services in Texas",
  description: "Telehealth assessments, counseling, skills training, case management, psychosocial rehabilitation, and crisis support for Houston and Texas families.",
  alternates: { canonical: "/services" },
};

const core = ["Behavioral Health Assessments", "Individualized Care Planning", "Referral and Linkage Services", "Ongoing Monitoring"];

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[["Services", "/services"]]} />
      <PageHero eyebrow="Behavioral Health Services" title="Telehealth Behavioral Health Services" intro="Structured services that help children and families achieve stability, growth, and long-term emotional well-being. Services are selected through assessment and individualized planning." />
      <section className="section"><div className="shell service-grid wide">{services.map((service, index) => <article className="service-card" key={service.slug}><span className="card-number">{String(index + 1).padStart(2, "0")}</span><p className="eyebrow small">{service.eyebrow}</p><h2><Link href={`/services/${service.slug}`}>{service.title}</Link></h2><p>{service.short}</p><ul className="check-list">{service.bullets.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul><Link className="card-link" href={`/services/${service.slug}`}>Explore {service.title} →</Link></article>)}</div></section>
      <section className="section soft-section"><div className="shell two-column"><div><p className="eyebrow">Core Behavioral Health Services</p><h2>Every Plan Starts With Understanding</h2></div><div><ul className="check-list">{core.map((c) => <li key={c}>{c}</li>)}</ul><p>Every service is delivered by secure telehealth, so clients and families join from home or another private space. Our team sets up everything during intake.</p><p className="note">Service availability, clinical fit, and health-plan authorization are confirmed before enrollment.</p><Link className="button button-outline" href="/find-care">Not sure where to start? Take the guide</Link></div></div></section>
      <section className="section"><div className="shell"><div className="section-heading centered"><p className="eyebrow">The Stone Oak Difference</p><h2>Clinical Structure With a Compassionate Heart</h2></div><div className="principles-grid three">{[["Clinically Guided", "Services are guided by licensed clinicians, overseen by medical providers, and provided by qualified mental health professionals."], ["Compassionate Heart", "Our approach combines professional expertise with a deep commitment to human dignity and understanding."], ["Privacy & Professional Standards", "We follow HIPAA-compliant practices to help protect the privacy, confidentiality, and security of client information."]].map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div></section>
      <CTA />
    </>
  );
}
