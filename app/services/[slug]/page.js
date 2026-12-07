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
  return { title: `${service.title} in Houston`, description: service.short, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  const schema = { "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.short, provider: { "@id": `${site.url}/#organization` }, areaServed: ["Houston", "Galveston", "Texas Gulf Coast"], url: `${site.url}/services/${service.slug}` };
  return (
    <>
      <PageHero eyebrow={service.eyebrow} title={service.title} intro={service.intro} />
      <section className="section"><div className="shell service-detail-grid"><div><p className="eyebrow">What this service can include</p><h2>Support shaped around individual goals.</h2><ul className="large-check-list">{service.bullets.map(item => <li key={item}>{item}</li>)}</ul></div><aside className="info-card"><h2>Start with eligibility</h2><p>Service fit depends on assessment, current needs, coverage, authorization, and availability in your area.</p><a className="button" href={site.intakeUrl} target="_blank" rel="noreferrer">Begin secure intake</a><Link className="text-link" href="/contact">Ask a question →</Link></aside></div></section>
      <section className="section soft-section"><div className="shell two-column"><div><p className="eyebrow">What to expect</p><h2>A clear, collaborative process.</h2></div><div><p>We begin by listening to the person and family, reviewing strengths and concerns, and determining the appropriate level of care. If Stone Oak is a fit, the team develops goals, coordinates services, and monitors progress over time.</p></div></div></section>
      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
