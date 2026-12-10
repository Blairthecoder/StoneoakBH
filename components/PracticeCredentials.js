import { site } from "@/lib/site";

export default function PracticeCredentials({ detailed = false }) {
  const facts = detailed
    ? [
        ["Organization NPI", site.npi],
        ["Registry status", "Active organization record"],
        ["Registered taxonomy", `${site.taxonomy} (${site.taxonomyCode})`],
        ["Authorized official", site.authorizedOfficial],
      ]
    : [
        ["Organization NPI", site.npi],
        ["Registered taxonomy", site.taxonomy],
        ["Service model", "Texas-wide telehealth"],
      ];

  return (
    <section className={`practice-credentials${detailed ? " detailed" : ""}`} aria-labelledby={detailed ? "credentials-title" : "credentials-summary-title"}>
      <div className="shell credentials-inner">
        <div className="credentials-heading">
          <p className="eyebrow">Registered practice</p>
          <h2 id={detailed ? "credentials-title" : "credentials-summary-title"}>Practice information you can verify</h2>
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
          <a className="text-link" href={site.npiRegistryUrl} target="_blank" rel="noreferrer">Verify this record with the CMS NPI Registry</a>
        </div>
      </div>
    </section>
  );
}
