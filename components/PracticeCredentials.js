import { site } from "@/lib/site";

export default function PracticeCredentials({ detailed = false }) {
  const facts = detailed
    ? [
        ["Organization NPI", site.npi],
        ["Registry Status", "Active Organization Record"],
        ["Registered Taxonomy", `${site.taxonomy} (${site.taxonomyCode})`],
        ["Authorized Official", site.authorizedOfficial],
      ]
    : [
        ["Organization NPI", site.npi],
        ["Registered Taxonomy", site.taxonomy],
        ["Service Model", "Texas-Wide Telehealth"],
      ];

  return (
    <section className={`practice-credentials${detailed ? " detailed" : ""}`} aria-labelledby={detailed ? "credentials-title" : "credentials-summary-title"}>
      <div className="shell credentials-inner">
        <div className="credentials-heading">
          <p className="eyebrow">Registered Practice</p>
          <h2 id={detailed ? "credentials-title" : "credentials-summary-title"}>Practice Information You Can Verify</h2>
          <p>{site.legalName} is a Houston-based behavioral health organization serving eligible clients across Texas by secure telehealth.</p>
        </div>
        <dl className="credentials-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="credentials-source">
          {detailed && <p>The NPI record was enumerated March 10, 2026. An NPI identifies the organization in the federal registry; it does not, by itself, validate professional licensure or credentialing.</p>}
          <a className="text-link" href={site.npiRegistryUrl} target="_blank" rel="noreferrer">Verify This Record With the CMS NPI Registry →</a>
        </div>
      </div>
    </section>
  );
}
