import Link from "next/link";
import { owners } from "@/lib/site";

export default function OwnerProfiles({ compact = false }) {
  return (
    <section className={`section owner-section${compact ? " compact-owner-section" : ""}`}>
      <div className="shell">
        <div className="section-heading centered editorial-heading">
          <p className="eyebrow">Meet the Owners</p>
          <h2>The Dedicated Hearts Behind Stone Oak</h2>
          <p>From our roots in Louisiana to the heart of Houston, Darius and Tamar Batton bring mentoring, nursing, and psychiatric care experience to helping families find a clearer path forward.</p>
        </div>
        <div className="owner-grid">
          {owners.map((owner) => (
            <article className="owner-card" key={owner.name}>
              <div className="owner-monogram" aria-hidden="true">{owner.initials}</div>
              <p className="eyebrow small">{owner.role}</p>
              <h3>{owner.name}</h3>
              <ul>{owner.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul>
              {!compact && <div className="owner-story"><h4>{owner.heading}</h4><p>{owner.story}</p></div>}
            </article>
          ))}
        </div>
        {compact && <div className="centered owner-action"><Link className="button button-square button-outline" href="/about#owners">Meet Darius and Tamar</Link></div>}
      </div>
    </section>
  );
}
