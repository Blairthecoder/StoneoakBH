import Link from "next/link";
import { site } from "@/lib/site";

// Verifiable facts only, from the practice intake form. Add reviews here once the
// practice supplies real, consented testimonials or a review-platform rating.
const proof = [
  ["Founded by a PMHNP", "StoneOak is led by Tamar Batton, PMHNP, a psychiatric mental health nurse practitioner and registered nurse."],
  ["Matched, not assigned", "You are matched with a Texas-licensed clinician based on your needs, their availability, and their expertise."],
  ["No wait list", "We currently have no wait list for counseling, and a free consultation is available."],
  ["In network for counseling", "Aetna, Cigna, and Blue Cross Blue Shield of Texas. We verify your benefits before you start."],
  ["Evidence-based care", "Trauma-informed, person-centered, and holistic, with goals you set together and review over time."],
  ["Faith-informed, open to all", "Our values are informed by the Christian faith. People of all beliefs and backgrounds are welcome."],
];

export default function ProofStrip({ title = "Why people choose StoneOak", compact = false }) {
  const items = compact ? proof.slice(0, 4) : proof;
  return (
    <section className="section proof-section" aria-labelledby="proof-title">
      <div className="shell">
        <div className="proof-head">
          <h2 id="proof-title">{title}</h2>
          <p>Facts you can check before your first session. <Link className="text-link" href="/about">Meet our leadership</Link> or <a className="text-link" href={site.npiRegistryUrl} target="_blank" rel="noreferrer">verify our NPI</a>.</p>
        </div>
        <dl className="proof-grid">
          {items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
