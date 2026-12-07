import Link from "next/link";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="shell cta-card">
        <div>
          <p className="eyebrow light">Take the first step</p>
          <h2>Support Starts With a Conversation</h2>
          <p>Tell us what your family needs. We’ll help you understand eligibility and the next appropriate step.</p>
        </div>
        <div className="button-row">
          <Link className="button button-light" href="/start">Start Secure Intake</Link>
          <Link className="text-link light" href="/contact">Contact Our Team →</Link>
        </div>
      </div>
    </section>
  );
}
