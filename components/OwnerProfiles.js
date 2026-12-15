import Image from "next/image";
import Link from "next/link";
import { owners } from "@/lib/site";

export default function OwnerProfiles({ compact = false, embedded = false }) {
  const Wrap = embedded ? "div" : "section";
  return (
    <Wrap className={`section owner-section${compact ? " compact-owner-section" : ""}${embedded ? " owner-embedded" : ""}`}>
      <div className="shell">
        <div className="section-heading centered editorial-heading">
          <p className="eyebrow">Meet Our Leadership</p>
          <h2>The Dedicated Hearts Behind StoneOak</h2>
          <p>From our roots in Louisiana to the heart of Houston, Tamar Batton, PMHNP, and Darius Batton bring nursing, psychiatric care, and mentorship experience to helping people find a clearer path forward.</p>
        </div>
        <div className="owner-grid">
          {owners.map((owner) => (
            <article className="owner-card" key={owner.name}>
              <div className="owner-head">
                {owner.photo ? <Image className="owner-photo" src={owner.photo} alt={`Portrait of ${owner.name}`} width={132} height={132} /> : <div className="owner-monogram" aria-hidden="true">{owner.initials}</div>}
                <div><h3>{owner.name}</h3><p className="owner-role">{owner.role}</p></div>
              </div>
              <ul>{owner.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul>
              {!compact && <div className="owner-story"><h4>{owner.heading}</h4><p>{owner.story}</p></div>}
            </article>
          ))}
        </div>
        {compact && <div className="centered owner-action"><Link className="button button-square button-outline" href="/about#owners">Meet Tamar and Darius</Link></div>}
      </div>
    </Wrap>
  );
}
