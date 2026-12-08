import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { concerns } from "@/lib/concerns";
import { services } from "@/lib/site";

export function generateStaticParams() { return concerns.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const concern = concerns.find((item) => item.slug === slug);
  if (!concern) return {};
  return { title: concern.seoTitle, description: concern.metaDescription, alternates: { canonical: `/support/${slug}` } };
}

export default async function ConcernPage({ params }) {
  const { slug } = await params;
  const concern = concerns.find((item) => item.slug === slug);
  if (!concern) notFound();
  const service = services.find((item) => item.slug === concern.relatedService);
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: concern.faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Concerns", href: "/support" }, { label: concern.title, href: `/support/${concern.slug}` }]} />
      <PageHero eyebrow="Behavioral Health Guidance" title={concern.title} intro={concern.summary} />
      <section className="section"><div className="shell service-detail-grid"><div><p className="eyebrow">What You May Be Noticing</p><h2>Reasons People Seek Guidance</h2><ul className="large-check-list">{concern.signs.map((sign) => <li key={sign}>{sign}</li>)}</ul></div><aside className="info-card"><h2>Related Service</h2><p><strong>{service.title}</strong></p><p>{service.short}</p><Link className="button" href={`/services/${service.slug}`}>Explore This Service</Link></aside></div></section>
      <section className="section soft-section"><div className="shell"><div className="section-heading centered"><p className="eyebrow">How Support May Work</p><h2>Options Based on Assessed Need</h2></div><ul className="service-needs-grid">{concern.support.map((item) => <li key={item}>{item}</li>)}</ul><p className="coverage-disclaimer">These examples are general information, not a diagnosis or guarantee of enrollment. Clinical fit, eligibility, coverage, authorization, and availability are confirmed before services begin.</p></div></section>
      <section className="section service-faq-section"><div className="shell service-faq-grid"><div><p className="eyebrow">Common Questions</p><h2>Clear Answers for the Next Step</h2></div><div className="accordion-list">{concern.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
