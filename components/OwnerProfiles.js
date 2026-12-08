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
              <div className="owner-head">
                <div className="owner-monogram" aria-hidden="true">{owner.initials}</div>
                <div><h3>{owner.name}</h3><p className="owner-role">{owner.role}</p></div>
              </div>
              <ul>{owner.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul>
              {!compact && <div className="owner-story"><h4>{owner.heading}</h4><p>{owner.story}</p></div>}
            </article>
          ))}
        </div>
        {compact && <div className="centered owner-action"><Link className="button button-outline" href="/about#owners">Meet Darius and Tamar</Link></div>}
      </div>
    </section>
  );
}
