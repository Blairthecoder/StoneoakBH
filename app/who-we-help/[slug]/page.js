import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { audiences } from "@/lib/audiences";

export function generateStaticParams() { return audiences.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const audience = audiences.find((item) => item.slug === slug);
  if (!audience) return {};
  return { title: audience.seoTitle, description: audience.metaDescription, alternates: { canonical: `/who-we-help/${slug}` } };
}

export default async function AudiencePage({ params }) {
  const { slug } = await params;
  const audience = audiences.find((item) => item.slug === slug);
  if (!audience) notFound();
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: audience.faq.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Who We Help", href: "/who-we-help" }, { label: audience.navTitle, href: `/who-we-help/${audience.slug}` }]} />
      <PageHero eyebrow="Who We Help" title={audience.title} intro={audience.intro} />
      <section className="section"><div className="shell answer-panel"><p className="eyebrow small">Direct Answer</p><h2>How Stone Oak May Help</h2><p>{audience.directAnswer}</p></div></section>
      <section className="section soft-section"><div className="shell service-detail-grid"><div><p className="eyebrow">Reasons to Explore Support</p><h2>When Families Often Reach Out</h2><ul className="large-check-list">{audience.needs.map((need) => <li key={need}>{need}</li>)}</ul></div><aside className="info-card"><h2>Start With Intake</h2><p>You do not need to know the service name. Share what is happening and the team will explain the next appropriate step.</p><Link className="button" href="/start">Start Secure Intake</Link><Link className="text-link" href="/services">Compare Services →</Link></aside></div></section>
      <section className="section"><div className="shell two-column"><div><p className="eyebrow">Family Participation</p><h2>Care That Recognizes the Support System</h2></div><div><p>{audience.caregiver}</p><p>Information is shared only with appropriate consent or authorization. The care team explains privacy, participation, and communication expectations before services begin.</p></div></div></section>
      <section className="section service-faq-section"><div className="shell service-faq-grid"><div><p className="eyebrow">Common Questions</p><h2>Answers Before You Begin</h2></div><div className="accordion-list">{audience.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
