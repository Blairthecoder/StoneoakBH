import Link from "next/link";
import { site } from "@/lib/site";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="shell cta-card">
        <div>
          <p className="eyebrow light">Take the first step</p>
          <h2>Support starts with a conversation.</h2>
          <p>Tell us what your family needs. We’ll help you understand eligibility and the next appropriate step.</p>
        </div>
        <div className="button-row">
          <a className="button button-light" href={site.intakeUrl} target="_blank" rel="noreferrer">Start secure intake</a>
          <Link className="text-link light" href="/contact">Contact our team →</Link>
        </div>
      </div>
    </section>
  );
}
