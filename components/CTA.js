import Link from "next/link";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="shell cta-card">
        <div>
          <p className="eyebrow light">Take the first step</p>
          <h2>Support Starts With a Conversation</h2>
          <p>No wait list for online counseling. Ask about a free consultation, or explore community services for eligible individuals.</p>
        </div>
        <div className="button-row">
          <Link className="button button-light" href="/telehealth#request">Ask About Counseling</Link>
          <Link className="text-link light" href="/community-services">Explore Community Services →</Link>
          <Link className="text-link light" href="/refer-a-client">Refer Someone →</Link>
        </div>
      </div>
    </section>
  );
}
