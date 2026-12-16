import Link from "next/link";
import { site } from "@/lib/site";
import IntakeCTA, { CtaNote } from "@/components/IntakeCTA";

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="shell cta-card">
        <div>
          <h2>Support Starts With a Conversation</h2>
          <p>No wait list for online counseling. Ask about a free consultation, or explore community services for eligible individuals.</p>
        </div>
        <div className="button-row">
          <IntakeCTA className="button button-light" />
          <Link className="text-link light" href="/community-services">Explore Community Services</Link>
          <Link className="text-link light" href="/refer-a-client">Refer Someone</Link>
          <CtaNote className="light" />
        </div>
      </div>
    </section>
  );
}
