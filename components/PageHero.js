import Link from "next/link";
import { site } from "@/lib/site";

// actions: [[label, href], ...]; the first is the primary button. Set phone to show click-to-call.
export default function PageHero({ eyebrow, title, intro, actions, phone = false }) {
  return (
    <section className="page-hero">
      <div className="shell narrow">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p className="lede">{intro}</p>}
        {(actions?.length > 0 || phone) && (
          <div className="page-hero-actions">
            {actions?.map(([label, href], i) => <Link key={href} className={i === 0 ? "button" : "button button-outline"} href={href}>{label}</Link>)}
            {phone && <a className="text-link" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>}
          </div>
        )}
      </div>
    </section>
  );
}
