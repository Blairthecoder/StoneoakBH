import Link from "next/link";
import { site } from "@/lib/site";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="shell cta-card">
        <div>
          <h2>Support Starts With a Conversation</h2>
          <p>Tell us what your family needs. We’ll help you understand eligibility and the next appropriate step.</p>
        </div>
        <div className="cta-actions">
          <Link className="button button-light" href="/start">Start Secure Intake</Link>
          <a className="cta-phone" href={site.phoneHref}><span>Or call</span>{site.phone}</a>
          <small>Monday–Friday, 9 AM–5 PM</small>
        </div>
      </div>
    </section>
  );
}
