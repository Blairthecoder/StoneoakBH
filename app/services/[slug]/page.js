import { notFound } from "next/navigation";
import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import { services, site } from "@/lib/site";
import { serviceDetails } from "@/lib/serviceDetails";

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  const details = serviceDetails[slug];
  if (!service) return {};
  return { title: `${service.title} Telehealth Texas`, description: details?.seoDescription || `${service.short} Available by secure telehealth from our Houston-based team.`, alternates: { canonical: `/services/${slug}` } };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  const details = serviceDetails[slug];
  const relatedServices = services.filter(item => item.slug !== slug).slice(0, 3);
  const schema = { "@context": "https://schema.org", "@type": "Service", name: service.title, alternateName: service.plainTitle, description: service.short, provider: { "@id": `${site.url}/#organization` }, areaServed: "Texas", availableChannel: { "@type": "ServiceChannel", serviceUrl: `${site.url}/start/service/${service.slug}`, serviceLocation: { "@type": "VirtualLocation", url: site.url } }, url: `${site.url}/services/${service.slug}` };
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: details.faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title, href: `/services/${service.slug}` }]} />
      <PageHero eyebrow={`${service.title} · Texas Telehealth`} title={service.plainTitle} intro={`${service.plainDescription} Stone Oak calls this service ${service.title}. Care is delivered through secure telehealth; in-person appointments are not available.`} />
      <section className="section"><div className="shell answer-panel"><p className="eyebrow small">Direct Answer</p><h2>What This Service Means</h2><p>{details.overview[0]}</p></div></section>
      <section className="section soft-section"><div className="shell service-detail-grid"><div><p className="eyebrow">What This Service Can Include</p><h2>Support Shaped Around Individual Goals</h2><ul className="large-check-list">{service.bullets.map(item => <li key={item}>{item}</li>)}</ul></div><aside className="info-card"><h2>Start With Eligibility</h2><p>Service fit depends on assessment, current needs, coverage, authorization, and availability in your area.</p><Link className="button" href={`/start/service/${service.slug}`}>Begin Secure Intake</Link><Link className="text-link" href="/contact">Ask a Question →</Link></aside></div></section>
      <section className="section"><div className="shell service-overview"><div><p className="eyebrow">In Plain Language</p><h2>What Does “{service.title}” Actually Mean?</h2></div><div>{details.overview.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></div></section>
      <section className="section"><div className="shell"><div className="section-heading centered"><p className="eyebrow">When It May Help</p><h2>Reasons Families Explore This Service</h2></div><ul className="service-needs-grid">{details.helpWith.map(item => <li key={item}>{item}</li>)}</ul></div></section>
      <section className="section service-process-section"><div className="shell"><div className="section-heading centered"><p className="eyebrow">What to Expect</p><h2>A Clear, Collaborative Process</h2></div><div className="service-process-grid">{details.steps.map(([title, text], index) => <article key={title}><span>{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><p className="service-fit-note"><strong>Important Fit Information</strong>{details.fitNote}</p></div></section>
      <section className="section service-faq-section"><div className="shell service-faq-grid"><div><p className="eyebrow">Service Questions</p><h2>What Families Often Ask</h2><p>These answers explain the service in general. Intake and assessment determine what is appropriate for each person.</p></div><div className="accordion-list">{details.faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
      <section className="section"><div className="shell"><div className="section-heading split-heading"><div><p className="eyebrow">Related Support</p><h2>Other Situations We Can Help You Explore</h2></div><Link className="text-link" href="/services">View All Support Options →</Link></div><div className="related-service-grid">{relatedServices.map(item => <Link className="related-service-card" href={`/services/${item.slug}`} key={item.slug}><span>{item.title}</span><strong>{item.plainTitle}</strong><small>See How This Support Works →</small></Link>)}</div></div></section>
      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
