import Link from "next/link";
import IntakeCTA, { CtaNote } from "@/components/IntakeCTA";
import { site } from "@/lib/site";

// actions: [[label, href], ...] or "counseling" / "community" for an intake form CTA; the first is the primary button.
// Set phone to show click-to-call.
export default function PageHero({ eyebrow, title, intro, actions, phone = false }) {
  return (
    <section className="page-hero">
      <div className="shell narrow">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p className="lede">{intro}</p>}
        {(actions?.length > 0 || phone) && (
          <div className="page-hero-actions">
            {actions?.map((action, i) => {
              const className = i === 0 ? "button" : "button button-outline";
              if (typeof action === "string") return <IntakeCTA key={action} program={action} className={className} />;
              const [label, href] = action;
              return <Link key={href} className={className} href={href}>{label}</Link>;
            })}
            {phone && <a className="text-link" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>}
          </div>
        )}
        {typeof actions?.[0] === "string" && <CtaNote program={actions[0]} />}
      </div>
    </section>
  );
}
