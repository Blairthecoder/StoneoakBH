import { pages } from "@/lib/pages";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ApproachIndex from "@/components/ApproachIndex";
import ServiceClose from "@/components/ServiceClose";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";
import { approachFaqs, therapyApproaches } from "@/lib/approaches";
import { site } from "@/lib/site";

export const metadata = {
  title: { absolute: "Therapy Approaches: CBT, TI-CBT, DBT & ACT | StoneOak" },
  description: "StoneOak online counseling uses CBT, TI-CBT, DBT, ACT, and neurodivergent-affirming care. Services in English and Spanish for kids, teens, and adults in Texas.",
  alternates: { canonical: "/therapy-approaches" },
};

// Each approach gets a band color and a small figure that shows how it works,
// drawn from the approach's own description. Light and branded bands alternate.
const LOOK = {
  cbt: "forest",
  "ti-cbt": "cream",
  dbt: "clay",
  act: "paper",
  "neurodivergent-affirming": "spruce",
};

function Figure({ slug }) {
  if (slug === "cbt") return (
    <figure className="ta-fig ta-fig-cbt" aria-label="Thoughts, feelings, and actions affect each other">
      <svg viewBox="0 0 300 260" aria-hidden="true"><path d="M150 40 L262 222 L38 222 Z" /></svg>
      <span className="n1">Thoughts</span><span className="n2">Feelings</span><span className="n3">Actions</span>
      <figcaption>Each one shapes the other two.</figcaption>
    </figure>
  );
  if (slug === "ti-cbt") return (
    <figure className="ta-fig ta-fig-steps" aria-label="Safety first, then coping skills, then processing at your pace">
      <ol><li>Safety</li><li>Coping skills</li><li>Processing, at a pace set together</li></ol>
      <figcaption>Caregivers involved for children and teens.</figcaption>
    </figure>
  );
  if (slug === "dbt") return (
    <figure className="ta-fig ta-fig-quad" aria-label="Four DBT skill areas">
      <ul><li>Mindfulness</li><li>Distress tolerance</li><li>Emotion regulation</li><li>Interpersonal effectiveness</li></ul>
      <figcaption>Acceptance and change, balanced.</figcaption>
    </figure>
  );
  if (slug === "act") return (
    <figure className="ta-fig ta-fig-act" aria-label="Make room for hard thoughts, then move toward what matters">
      <div><strong>Make room</strong><span>for difficult thoughts and feelings</span></div>
      <svg viewBox="0 0 80 24" aria-hidden="true"><path d="M4 12h70M62 4l10 8-10 8" /></svg>
      <div><strong>Move toward</strong><span>what matters to you</span></div>
    </figure>
  );
  if (slug === "neurodivergent-affirming") return (
    <figure className="ta-fig ta-fig-ring" aria-label="Goals in neurodivergent-affirming care">
      <ul><li>Understand your wiring</li><li>Ease burnout and overload</li><li>Supports that fit</li><li>Self-advocacy</li></ul>
    </figure>
  );
  return null;
}

export default function TherapyApproachesPage() {
  const index = [...therapyApproaches.map((a) => [a.slug, a.short]), ["spanish", "En español"]];
  return (
    <>
      <Breadcrumbs items={[["Therapy Approaches", "/therapy-approaches"]]} />

      <section className="sv-hero ta-hero">
        <div className="shell sv-hero-grid">
          <div className="sv-hero-copy">
            <p className="sv-kicker">{pages.therapyApproaches.eyebrow}</p>
            <h1>{pages.therapyApproaches.title}</h1>
            <p className="lede">{pages.therapyApproaches.intro}</p>
            <div className="sv-hero-actions">
              <Link className="button" href="/telehealth#request">Ask about counseling</Link>
              <Link className="button button-outline" href="/insurance#verify">Verify my insurance</Link>
            </div>
            <a className="sv-hero-call" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
          </div>
          <figure className="sv-hero-media">
            <div className="sv-hero-photo"><Image src="/images/about-care.jpg" alt="Hands holding a young oak tree in soil" fill priority sizes="(max-width: 900px) 100vw, 520px" /></div>
            <figcaption className="sv-plate ta-plate">
              <span className="sv-plate-label">Matched, not assigned</span>
              <span className="sv-plate-note">The approach depends on your goals and your Texas-licensed clinician, who explains it before you begin.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <ApproachIndex items={index} />

      {therapyApproaches.map((a, i) => (
        <section className={`ta-band look-${LOOK[a.slug] || (i % 2 ? "paper" : "forest")}${i % 2 ? " is-flipped" : ""}`} id={a.slug} key={a.slug} aria-labelledby={`${a.slug}-title`}>
          <div className="shell ta-band-grid">
            <div className="ta-copy">
              {a.short.length <= 8 && <p className="ta-abbr" aria-hidden="true">{a.short}</p>}
              <h2 id={`${a.slug}-title`}>{a.title}</h2>
              <p className="ta-summary">{a.summary}</p>
              <p>{a.detail}</p>
              <h3>Often used for</h3>
              <ul className="ta-chips">{a.helpsWith.map((h) => <li key={h}>{h}</li>)}</ul>
              {a.post && <Link className="ta-read" href={`/blog/${a.post}`}>Read the research on {a.short}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>}
            </div>
            <Figure slug={a.slug} />
          </div>
        </section>
      ))}

      <section className="ta-lang" id="spanish" aria-labelledby="ta-lang-title">
        <div className="shell ta-lang-grid">
          <div>
            <p className="ta-hola" aria-hidden="true">Hola.</p>
            <h2 id="ta-lang-title">Counseling en Español</h2>
            <p>StoneOak offers counseling in English and Spanish. Tell us your language preference when you reach out and we will match you with a clinician who can support you and your family.</p>
          </div>
          <div className="ta-lang-note">
            <h2>Care That Fits How You Think</h2>
            <p>Autistic, ADHD, and other neurodivergent clients and families are welcome. We focus on strengths, supports, and self-advocacy rather than changing who you are. <Link className="inline-link" href="/telehealth#request">Ask about counseling</Link></p>
          </div>
        </div>
      </section>

      <section className="section sv-faq tone-forest" aria-labelledby="ta-faq-title">
        <div className="shell">
          <div className="sv-faq-head">
            <h2 id="ta-faq-title">About Our Approaches</h2>
            <p>The approach used depends on your goals and your matched clinician. Results vary from person to person.</p>
          </div>
          <dl className={`sv-qa count-${approachFaqs.length}`}>
            {approachFaqs.map(([q, a]) => <div key={q}><dt className="faq-q">{q}</dt><dd>{a}</dd></div>)}
          </dl>
        </div>
      </section>

      <ServiceClose />
      <JsonLd data={faqSchema(approachFaqs)} />
    </>
  );
}
