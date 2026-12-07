import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { services } from "@/lib/site";

export const metadata = {
  title: "Behavioral Health Services in Houston",
  description: "Explore assessments, counseling, skills training, case management, psychosocial rehabilitation, and crisis support in Houston and the Gulf Coast.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Behavioral health services" title="Practical support for growth, stability, and everyday life." intro="Services are selected through assessment and individualized planning, then coordinated around each person’s needs and goals." />
      <section className="section"><div className="shell service-grid wide">{services.map((service, index) => <article className="service-card" key={service.slug}><span className="card-number">{String(index + 1).padStart(2, "0")}</span><p className="eyebrow small">{service.eyebrow}</p><h2><Link href={`/services/${service.slug}`}>{service.title}</Link></h2><p>{service.short}</p><ul className="check-list">{service.bullets.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul><Link className="card-link" href={`/services/${service.slug}`}>Explore this service →</Link></article>)}</div></section>
      <section className="section soft-section"><div className="shell two-column"><div><p className="eyebrow">Where care happens</p><h2>Support designed around real life.</h2></div><div><p>Depending on eligibility and the individualized plan, services may take place in the home, school, community, or another appropriate setting. Our team coordinates the details during intake.</p><p className="note">Service availability, clinical fit, health-plan authorization, and geographic coverage are confirmed before enrollment.</p></div></div></section>
      <CTA />
    </>
  );
}
