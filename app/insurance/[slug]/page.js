import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { insuranceDetails, insuranceQuestions } from "@/lib/insuranceDetails";

export function generateStaticParams() { return insuranceDetails.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const insurance = insuranceDetails.find((item) => item.slug === slug);
  if (!insurance) return {};
  return { title: insurance.seoTitle, description: insurance.metaDescription, alternates: { canonical: `/insurance/${slug}` } };
}

export default async function InsuranceDetailPage({ params }) {
  const { slug } = await params;
  const insurance = insuranceDetails.find((item) => item.slug === slug);
  if (!insurance) notFound();
  const faqs = [[`Does Stone Oak Accept ${insurance.name}?`, insurance.intro], ["Does an Insurance Card Guarantee Coverage?", "No. Coverage depends on the exact plan, network, requested service, authorization, telehealth benefit, and member cost sharing."], ["How Do I Begin Verification?", `Choose ${insurance.name} on the secure intake path. Stone Oak will review available benefit information and explain the next step.`]];
  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insurance", href: "/insurance" }, { label: insurance.name, href: `/insurance/${insurance.slug}` }]} />
      <PageHero eyebrow="Insurance Verification" title={`${insurance.name} Behavioral Health Coverage`} intro={insurance.intro} />
      <section className="section"><div className="shell answer-panel"><p className="eyebrow small">Direct Answer</p><h2>What Coverage Verification Means</h2><p>{insurance.directAnswer}</p></div></section>
      <section className="section soft-section"><div className="shell service-detail-grid"><div><p className="eyebrow">Questions for the Health Plan</p><h2>What to Confirm Before Care</h2><ul className="large-check-list">{insuranceQuestions.map((question) => <li key={question}>{question}</li>)}</ul></div><aside className="info-card"><h2>Begin With {insurance.name}</h2><p>Use the plan-specific intake path without placing protected health information in an ordinary email or general contact form.</p><Link className="button" href={`/start/insurance/${insurance.slug}`}>Choose Services</Link><Link className="text-link" href="/contact">Ask a General Question →</Link></aside></div></section>
      <section className="section service-faq-section"><div className="shell service-faq-grid"><div><p className="eyebrow">Coverage Questions</p><h2>Answers About {insurance.name}</h2></div><div className="accordion-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
