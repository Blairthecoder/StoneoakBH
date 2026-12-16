import Image from "next/image";
import Link from "next/link";
import { getService, licenseBoards } from "@/lib/site";

// One clinician profile. Only fields the practice has entered in /admin are shown.
export default function ClinicianCard({ c, headingLevel = "h3" }) {
  const H = headingLevel;
  const board = licenseBoards.find((b) => b.name === c.licenseBoard) || null;
  const verifyUrl = c.licenseLookupUrl || board?.url;
  const serviceLinks = c.services.map(getService).filter(Boolean);
  return (
    <article className="cl-card" id={c.slug}>
      <div className="cl-photo">
        {c.photo ? <Image src={c.photo} alt={c.photoAlt || `Headshot of ${c.name}`} fill sizes="(max-width: 760px) 40vw, 180px" /> : <span aria-hidden="true">{c.initials}</span>}
      </div>
      <div className="cl-body">
        <H className="cl-name">{c.name}</H>
        {c.title && <p className="cl-title">{c.title}</p>}
        {c.license && (
          <p className="cl-license">
            {c.license}
            {verifyUrl && <> · <a href={verifyUrl} target="_blank" rel="noreferrer">Verify license{board ? <span className="visually-hidden"> with the {board.name}</span> : null}</a></>}
          </p>
        )}
        {c.workingWithMe && <blockquote className="cl-quote"><p>{c.workingWithMe}</p></blockquote>}
        {c.specialties.length > 0 && <><h4>Areas of focus</h4><ul className="cl-chips">{c.specialties.map((s) => <li key={s}>{s}</li>)}</ul></>}
        {(c.populations.length > 0 || c.languages.length > 0) && (
          <dl className="cl-meta">
            {c.populations.length > 0 && <div><dt>Works with</dt><dd>{c.populations.join(", ")}</dd></div>}
            {c.languages.length > 0 && <div><dt>Languages</dt><dd>{c.languages.join(", ")}</dd></div>}
          </dl>
        )}
        {serviceLinks.length > 0 && <p className="cl-services">{serviceLinks.map((s, i) => <span key={s.slug}>{i > 0 && " · "}<Link className="inline-link" href={`/services/${s.slug}`}>{s.title}</Link></span>)}</p>}
      </div>
    </article>
  );
}
