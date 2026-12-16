import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClinicianCard from "@/components/ClinicianCard";
import JsonLd from "@/components/JsonLd";
import ServiceClose from "@/components/ServiceClose";
import { orgId } from "@/lib/schema";
import { clinicians, licenseBoards, site } from "@/lib/site";
import IntakeCTA from "@/components/IntakeCTA";

const hasProfiles = clinicians.length > 0;

// Kept out of the index (and the sitemap) until real profiles are published, so a
// "coming soon" page never competes with the service pages.
export const metadata = {
  title: "Our Clinicians: Licensed Therapists in Texas",
  description: "Meet StoneOak Behavioral Health's Texas-licensed clinicians: credentials, license verification, areas of focus, and the clients each clinician works with.",
  alternates: { canonical: "/clinicians" },
  ...(hasProfiles ? {} : { robots: { index: false, follow: true } }),
};

const matching = [
  ["Texas-licensed", "Counseling is provided by clinicians licensed in Texas, for clients located in Texas."],
  ["Matched, not assigned", "We match you based on your needs and each clinician’s availability and expertise."],
  ["Approaches that fit", "CBT, trauma-informed CBT, DBT, ACT, and neurodivergent-affirming care, in English and Spanish."],
];

export default function CliniciansPage() {
  const schema = hasProfiles && {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${site.name} clinicians`,
    itemListElement: clinicians.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Person",
        name: c.name,
        url: `${site.url}/clinicians#${c.slug}`,
        jobTitle: c.title || undefined,
        worksFor: { "@id": orgId },
        knowsLanguage: c.languages.length ? c.languages : undefined,
        knowsAbout: c.specialties.length ? c.specialties : undefined,
        hasCredential: c.license ? { "@type": "EducationalOccupationalCredential", credentialCategory: "license", name: c.license, recognizedBy: c.licenseBoard ? { "@type": "Organization", name: c.licenseBoard } : undefined } : undefined,
      },
    })),
  };

  return (
    <>
      <Breadcrumbs items={[["About", "/about"], ["Our Clinicians", "/clinicians"]]} />
      <section className="page-hero cl-hero">
        <div className="shell narrow">
          <p className="eyebrow">Our clinicians</p>
          <h1>The People You’ll Work With</h1>
          <p className="lede">Every StoneOak clinician is matched to clients based on needs, availability, and expertise. Each profile lists credentials, a license you can verify, and the people that clinician works with.</p>
        </div>
      </section>

      <section className="section cl-section" aria-labelledby="cl-list-title">
        <div className="shell">
          <h2 id="cl-list-title" className="visually-hidden">Clinician profiles</h2>
          {hasProfiles ? (
            <div className="cl-grid">{clinicians.map((c) => <ClinicianCard key={c.slug} c={c} />)}</div>
          ) : (
            <div className="cl-soon">
              <p className="cl-soon-tag">Coming soon</p>
              <h3>Clinician profiles are on the way</h3>
              <p>We are preparing profiles for our clinical team, with credentials, license numbers you can look up, and areas of focus. Until then, our team will tell you about your clinician when we match you, and you are welcome to ask about their background and approach.</p>
              <div className="cl-soon-actions">
                <IntakeCTA program="counseling" className="button" />
                <a className="text-link" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section soft-section" aria-labelledby="cl-match-title">
        <div className="shell cl-match">
          <div>
            <h2 id="cl-match-title">How We Match You</h2>
            <ul className="cl-match-list">{matching.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
            <p><Link className="inline-link" href="/therapy-approaches">About our therapy approaches</Link></p>
          </div>
          <div className="cl-verify" id="verify-a-license">
            <h2>Verify a License</h2>
            <p>Texas licenses are public. You can look up any clinician’s license with the board that issued it.</p>
            <ul>{licenseBoards.map((b) => <li key={b.name}><a href={b.url} target="_blank" rel="noreferrer">{b.name}</a><span>{b.covers}</span></li>)}</ul>
            <p className="cl-npi">Our organization record: <a href={site.npiRegistryUrl} target="_blank" rel="noreferrer">NPI {site.npi} in the CMS NPI Registry</a></p>
          </div>
        </div>
      </section>

      <ServiceClose />
      {schema && <JsonLd data={schema} />}
    </>
  );
}
