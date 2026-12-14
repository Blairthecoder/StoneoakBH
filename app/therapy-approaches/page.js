import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { approachFaqs, therapyApproaches } from "@/lib/approaches";

export const metadata = {
  title: { absolute: "Therapy Approaches: CBT, TI-CBT, DBT & ACT | StoneOak" },
  description: "StoneOak online counseling uses CBT, TI-CBT, DBT, ACT, and neurodivergent-affirming care. Services in English and Spanish for kids, teens, and adults in Texas.",
  alternates: { canonical: "/therapy-approaches" },
};

export default function TherapyApproachesPage() {
  return (
    <>
      <Breadcrumbs items={[["Therapy Approaches", "/therapy-approaches"]]} />
      <PageHero eyebrow="Therapy Approaches" title="Research-Supported Approaches, Matched to You" intro="StoneOak clinicians draw on established, research-supported methods, including CBT, TI-CBT, DBT, ACT, and neurodivergent-affirming care. Online sessions are available in English and Spanish for children, teens, and adults in Texas."  actions={[["Ask about counseling", "/telehealth#request"], ["Verify my insurance", "/insurance#verify"]]} phone />
      <section className="section">
        <div className="shell">
          <div className="approach-list">
            {therapyApproaches.map((a) => (
              <article className="approach-item" id={a.slug} key={a.slug}>
                <div>
                  <p className="eyebrow small">{a.short}</p>
                  <h2>{a.title}</h2>
                  <p className="approach-summary">{a.summary}</p>
                  <p>{a.detail}</p>
                  {a.post && <Link className="text-link" href={`/blog/${a.post}`}>Read the research on {a.short}</Link>}
                </div>
                <div className="approach-helps">
                  <h3>Often used for</h3>
                  <ul>{a.helpsWith.map((h) => <li key={h}>{h}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
          <p className="centered note">The approach used depends on your goals and your matched clinician. Your clinician will explain it before you begin. Results vary from person to person.</p>
        </div>
      </section>
      <section className="section soft-section" id="spanish">
        <div className="shell values-grid">
          <article>
            <p className="eyebrow small">Spanish &amp; English</p>
            <h2>Counseling en Español</h2>
            <p>StoneOak offers counseling in English and Spanish. Tell us your language preference when you reach out and we will match you with a clinician who can support you and your family.</p>
          </article>
          <article>
            <p className="eyebrow small">Neurodiversity</p>
            <h2>Care That Fits How You Think</h2>
            <p>Autistic, ADHD, and other neurodivergent clients and families are welcome. We focus on strengths, supports, and self-advocacy rather than changing who you are. <Link className="inline-link" href="/telehealth#request">Ask about counseling</Link></p>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Questions</p><h2>About Our Approaches</h2></div>
          <FaqList items={approachFaqs} />
        </div>
      </section>
      <CTA />
      <JsonLd data={faqSchema(approachFaqs)} />
    </>
  );
}
