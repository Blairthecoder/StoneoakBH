import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { faqs } from "@/lib/site";

export const metadata = { title: "Behavioral Health FAQs", description: "Answers about Stone Oak telehealth services, insurance, eligibility, assessments, and how to begin care in Texas.", alternates: { canonical: "/faq" } };

export default function FAQPage() {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return <><PageHero eyebrow="Frequently Asked Questions" title="Clear Answers for the First Step" intro="Learn about telehealth delivery, eligibility, insurance, assessments, and what to do during an emergency." /><section className="section"><div className="shell narrow accordion-list large">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section><CTA /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></>;
}
