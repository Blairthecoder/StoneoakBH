import Link from "next/link";
import { owners } from "@/lib/site";

export default function OwnerProfiles({ compact = false }) {
  return (
    <section className={`section owner-section${compact ? " compact-owner-section" : ""}`}>
      <div className="shell">
        <div className="section-heading centered editorial-heading">
          <p className="eyebrow">Meet the Owners</p>
          <h2>Leadership Grounded in Care and Service</h2>
          <p>Darius and Tamar Batton bring mentoring, nursing, behavioral health, and lived purpose to the work of helping families find a clearer path forward.</p>
        </div>
        <div className="owner-grid">
          {owners.map((owner) => (
            <article className="owner-card" key={owner.name}>
              <div className="owner-monogram" aria-hidden="true">{owner.initials}</div>
              <p className="eyebrow small">{owner.role}</p>
              <h3>{owner.name}</h3>
              <ul>{owner.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul>
              {!compact && <div className="owner-story"><h4>{owner.heading}</h4><p>{owner.story}</p></div>}
              <Link className="text-link owner-profile-link" href={`/about/${owner.slug}`}>View Full Profile →</Link>
            </article>
          ))}
        </div>
        {compact && <div className="centered owner-action"><Link className="button button-square button-outline" href="/about#owners">Meet Darius and Tamar</Link></div>}
      </div>
    </section>
  );
}
