import { notFound } from "next/navigation";
import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { services, site } from "@/lib/site";

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) return {};
  return { title: `${service.title} by Telehealth in Texas`, description: `${service.short} Available by secure telehealth from our Houston-based team.`, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  const schema = { "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.short, provider: { "@id": `${site.url}/#organization` }, areaServed: "Texas", availableChannel: { "@type": "ServiceChannel", serviceUrl: `${site.url}/start/service/${service.slug}`, serviceLocation: { "@type": "VirtualLocation", url: site.url } }, url: `${site.url}/services/${service.slug}` };
  return (
    <>
      <PageHero eyebrow={`${service.eyebrow} · Texas telehealth`} title={service.title} intro={`${service.intro} Services are delivered through secure telehealth; in-person appointments are not available.`} />
      <section className="section"><div className="shell service-detail-grid"><div><p className="eyebrow">What This Service Can Include</p><h2>Support Shaped Around Individual Goals</h2><ul className="large-check-list">{service.bullets.map(item => <li key={item}>{item}</li>)}</ul></div><aside className="info-card"><h2>Start With Eligibility</h2><p>Service fit depends on assessment, current needs, coverage, authorization, and availability in your area.</p><Link className="button" href={`/start/service/${service.slug}`}>Begin Secure Intake</Link><Link className="text-link" href="/contact">Ask a Question →</Link></aside></div></section>
      <section className="section soft-section"><div className="shell two-column"><div><p className="eyebrow">What to Expect</p><h2>A Clear, Collaborative Process</h2></div><div><p>We begin by listening to the person and family, reviewing strengths and concerns, and determining the appropriate level of care. If Stone Oak is a fit, the team develops goals, coordinates services, and monitors progress over time.</p></div></div></section>
      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
