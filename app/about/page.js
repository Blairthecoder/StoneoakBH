import { pages } from "@/lib/pages";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FirstSession from "@/components/FirstSession";
import LiteYouTube from "@/components/LiteYouTube";
import ServiceClose from "@/components/ServiceClose";
import { clinicians, faithStatement, insurances, licenseBoards, mission, orgStory, photos, site, values } from "@/lib/site";
import IntakeCTA from "@/components/IntakeCTA";

export const metadata = {
  title: "About Us: Mission, Values & Our Care Model",
  description: "StoneOak Behavioral Health is a Houston-based practice: our mission, Louisiana roots, faith-informed values, how we match clients with Texas-licensed clinicians.",
  alternates: { canonical: "/about" },
};

const facts = [
  ["Organization NPI", site.npi],
  ["Registry status", "Active organization record"],
  ["Registered taxonomy", `${site.taxonomy} (${site.taxonomyCode})`],
  ["Legal name", site.legalName],
];

const counselingPlans = insurances.filter((i) => i.scope === "counseling").map((i) => i.name);

// How care works at StoneOak, drawn from facts published elsewhere on the site.
const careModel = [
  ["Matched, not assigned", "Your Texas-licensed clinician is chosen for your needs and their availability and expertise. If you would like your faith considered, let us know."],
  ["Evidence-based and trauma-informed", "CBT, trauma-informed CBT, DBT, ACT, and neurodivergent-affirming care, in English and Spanish."],
  ["Families as partners", "Parents and caregivers are supported and involved throughout care for children and teens."],
  ["Two programs, one team", "Online counseling by secure video anywhere in Texas, and Medicaid community services for eligible individuals in Greater Houston."],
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
              <IntakeCTA program="counseling" className="button" />
              <a className="button button-outline" href="#care-model">How we work</a>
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
            <p className="ab-quote">{orgStory}</p>
            <p className="ab-mission">{mission} Like a seed growing into a strong oak, lasting change takes guidance, structure, and time.</p>
          </div>
          <ol className="ab-route" aria-label="Where StoneOak comes from and who it serves">
            {route.map(([place, text]) => <li key={place}><strong>{place}</strong><span>{text}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="section ab-model" id="care-model" aria-labelledby="ab-model-title">
        <div className="shell">
          <div className="ab-model-head">
            <h2 id="ab-model-title">How Care Works at StoneOak</h2>
            <p>We are a practice built around a care model, not a single provider. Every client gets the same clear process, a clinician matched to their needs, and a team that explains what happens next.</p>
          </div>
          <ol className="ab-model-list">
            {careModel.map(([title, text], i) => <li key={title}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
          <FirstSession id="first-session" embedded />
          <div className="ab-team" id="clinicians">
            <div>
              <p className="ab-team-tag">{clinicians.length ? "Our clinicians" : "Coming soon"}</p>
              <h3>Meet Our Clinicians</h3>
              <p>{clinicians.length
                ? `Profiles for ${clinicians.length} clinician${clinicians.length > 1 ? "s" : ""}, with credentials, licenses you can verify, and areas of focus.`
                : "Profiles for our clinical team, with credentials, license numbers you can look up, and areas of focus, are on the way. Until then, our team will tell you about your clinician when we match you."}</p>
            </div>
            <Link className="button button-outline" href="/clinicians">{clinicians.length ? "Meet our clinicians" : "How we match you"}</Link>
          </div>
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
            <ul className="ab-checks">
              <li><strong>Clinician licenses</strong><span>Look up any Texas license with the <a href={licenseBoards[0].url} target="_blank" rel="noreferrer">Behavioral Health Executive Council</a> or the <a href={licenseBoards[1].url} target="_blank" rel="noreferrer">Texas Board of Nursing</a>.</span></li>
              <li><strong>Insurance for counseling</strong><span>{counselingPlans.join(", ")}. <Link href="/insurance#verify">Verify my insurance</Link></span></li>
              <li><strong>Community services</strong><span>Texas Medicaid and managed care plans, with a separate eligibility process. <Link href="/community-services">Learn more</Link></span></li>
              <li><strong>Privacy</strong><span>HIPAA-compliant practices and secure video for every online session.</span></li>
            </ul>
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
