import { pages } from "@/lib/pages";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import LiteYouTube from "@/components/LiteYouTube";
import ServiceClose from "@/components/ServiceClose";
import { faithStatement, mission, owners, ownersStory, photos, site, values } from "@/lib/site";

export const metadata = {
  title: "About Us: Owners, Mission & Values",
  description: "Meet Tamar Batton, PMHNP, and Darius Batton, founders of StoneOak Behavioral Health in Houston. Our mission, faith-informed values, and approach to care.",
  alternates: { canonical: "/about" },
};

const facts = [
  ["Organization NPI", site.npi],
  ["Registry status", "Active organization record"],
  ["Registered taxonomy", `${site.taxonomy} (${site.taxonomyCode})`],
  ["Authorized official", site.authorizedOfficial],
];

// Where the practice comes from and who it reaches, in order.
const route = [
  ["Louisiana", "Where our values of hospitality and resilience began"],
  ["Houston", "Home base, with community services in Greater Houston"],
  ["All of Texas", "Online counseling for clients anywhere in the state"],
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[["About", "/about"]]} />

      <section className="sv-hero ab-hero">
        <div className="shell sv-hero-grid">
          <div className="sv-hero-copy">
            <p className="sv-kicker">{pages.about.eyebrow}</p>
            <h1>{pages.about.title}</h1>
            <p className="lede">{pages.about.intro}</p>
            <div className="sv-hero-actions">
              <Link className="button" href="/telehealth#request">Ask about counseling</Link>
              <a className="button button-outline" href="#owners">Meet our founders</a>
            </div>
            <a className="sv-hero-call" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
          </div>
          <figure className="sv-hero-media">
            <div className="sv-hero-photo ab-hero-photo"><Image src={photos.about.image} alt={photos.about.alt} fill priority sizes="(max-width: 900px) 100vw, 520px" /></div>
            <figcaption className="sv-plate ab-plate">
              <span className="sv-plate-label">Registered practice</span>
              <span className="ab-plate-npi">NPI {site.npi}</span>
              <a className="ab-plate-link" href={site.npiRegistryUrl} target="_blank" rel="noreferrer">Verify with the CMS NPI Registry</a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="ab-story" aria-labelledby="ab-story-title">
        <div className="shell ab-story-grid">
          <div>
            <h2 id="ab-story-title">From Louisiana Roots to the Heart of Houston</h2>
            <p className="ab-quote">{ownersStory}</p>
            <p className="ab-mission">{mission} Like a seed growing into a strong oak, lasting change takes guidance, structure, and time.</p>
          </div>
          <ol className="ab-route" aria-label="Where StoneOak comes from and who it serves">
            {route.map(([place, text]) => <li key={place}><strong>{place}</strong><span>{text}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="section ab-owners" id="owners" aria-labelledby="ab-owners-title">
        <div className="shell">
          <div className="ab-owners-head">
            <h2 id="ab-owners-title">The Dedicated Hearts Behind StoneOak</h2>
            <p>Tamar and Darius Batton bring nursing, psychiatric care, and mentorship experience to helping people find a clearer path forward.</p>
          </div>
          {owners.map((o, i) => (
            <article className={`ab-person${i % 2 ? " is-flipped" : ""}`} key={o.name}>
              <div className="ab-portrait">
                {o.photo ? <Image src={o.photo} alt={`Portrait of ${o.name}`} fill sizes="(max-width: 760px) 70vw, 340px" /> : <span aria-hidden="true">{o.initials}</span>}
              </div>
              <div className="ab-person-body">
                <p className="ab-role">{o.role}</p>
                <h3>{o.name}</h3>
                <ul className="ab-creds">{o.credentials.map((c) => <li key={c}>{c}</li>)}</ul>
                <h4>{o.heading}</h4>
                <blockquote><p>{o.story}</p></blockquote>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ab-proof" aria-label="Verify and watch">
        <div className="shell ab-proof-grid">
          <div>
            <h2 id="credentials-title">Practice information you can verify</h2>
            <p>{site.legalName} is a Houston-based behavioral health organization serving eligible clients across Texas by secure telehealth.</p>
            <dl className="ab-facts">
              {facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <a className="ab-verify" href={site.npiRegistryUrl} target="_blank" rel="noreferrer">Verify this record with the CMS NPI Registry<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg></a>
          </div>
          <div className="ab-video">
            <h2>Get to Know StoneOak</h2>
            <p>Hear how our team supports people across Houston and Texas.</p>
            <LiteYouTube id={site.videoId} title="About StoneOak Behavioral Health" />
          </div>
        </div>
      </section>

      <section className="section ab-values" id="values" aria-labelledby="ab-values-title">
        <div className="shell ab-values-grid">
          <div className="ab-values-intro">
            <h2 id="ab-values-title">The Principles That Guide Us</h2>
            <p>Our work is anchored in a commitment to excellence, integrity, and the long-term well-being of the families we serve.</p>
            <div className="ab-faith">
              <h2>Faith-Informed, Open to All</h2>
              <p>{faithStatement}</p>
            </div>
          </div>
          <ul className="ab-values-list">
            {values.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </div>
      </section>

      <ServiceClose email />
    </>
  );
}
