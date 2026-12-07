import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { faqs } from "@/lib/site";

export const metadata = { title: "Behavioral Health FAQs", description: "Answers about Stone Oak services, Medicaid, eligibility, service locations, assessments, and how to begin care.", alternates: { canonical: "/faq" } };

export default function FAQPage() {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return <><PageHero eyebrow="Frequently asked questions" title="Clear answers for the first step." intro="Learn about eligibility, service settings, Medicaid, assessments, and what to do during an emergency." /><section className="section"><div className="shell narrow accordion-list large">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section><CTA /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></>;
}
