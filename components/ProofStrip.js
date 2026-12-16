import Link from "next/link";
import { therapyApproaches } from "@/lib/approaches";
import { insurances, site, logoDims } from "@/lib/site";

// Verifiable facts only, from the practice intake form. Each tile shows the evidence
// (the registry record, the logos, the methods) instead of describing it.
// Add reviews here once the practice supplies real, consented testimonials.

const plans = insurances.filter((i) => i.scope === "counseling" && i.logo);

export default function ProofStrip({ title = "Why people choose StoneOak", compact = false }) {
  return (
    <section className="section proof-section" aria-labelledby="proof-title">
      <div className="shell">
        <div className="proof-head">
          <h2 id="proof-title">{title}</h2>
          <p>Facts you can check before your first session.</p>
        </div>
        <div className="proof-bento">
          <article className="proof-tile proof-lead">
            <div>
              <h3>Licensed clinicians. Verifiable credentials.</h3>
              <p>Every StoneOak clinician is licensed in Texas, and you can look up each license yourself. {site.legalName} is also listed in the CMS NPI Registry.</p>
            </div>
            <p className="proof-links"><Link href="/clinicians#verify-a-license">Look up a license</Link><a href={site.npiRegistryUrl} target="_blank" rel="noreferrer">Verify our NPI ({site.npi})</a></p>
          </article>

          <div className="proof-row">
            <div className="proof-stack">
              <article className="proof-tile proof-plans">
                <h3>In network for counseling</h3>
                <ul className="proof-logos">{plans.map((p) => <li key={p.slug}><Link href={`/start/insurance/${p.slug}`}><img src={p.logo} {...logoDims(p.logo)} loading="lazy" decoding="async" alt={p.name} /></Link></li>)}</ul>
                <p>We verify your benefits before your first session, so you know where you stand. <Link href="/insurance#verify">Verify my insurance</Link></p>
              </article>

              {compact && <div className="proof-wait">
                <p><strong>No wait list</strong> for counseling right now.<br />Free consultation to start.</p>
                <a href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
              </div>}
            </div>

            <article className="proof-tile proof-match">
              <h3>Matched, not assigned</h3>
              <p>Your Texas-licensed clinician is chosen for your needs, their availability, and the approaches that fit your goals:</p>
              <ul className="proof-methods-list">{therapyApproaches.map((a) => <li key={a.slug}>{a.short}</li>)}</ul>
              <p className="proof-fine">Evidence-based and trauma-informed, in English and Spanish. <Link href="/therapy-approaches">About these approaches</Link></p>
            </article>
          </div>
        </div>
        {!compact && (
          <p className="proof-faith"><strong>Faith-informed, open to all.</strong> Our values are informed by the Christian faith, and people of every belief and background are welcome.</p>
        )}
      </div>
    </section>
  );
}
