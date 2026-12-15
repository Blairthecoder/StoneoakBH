import Image from "next/image";
import Link from "next/link";
import { therapyApproaches } from "@/lib/approaches";
import { insurances, owners, site } from "@/lib/site";

// Verifiable facts only, from the practice intake form. Each tile shows the evidence
// (the person, the logos, the methods) instead of describing it.
// Add reviews here once the practice supplies real, consented testimonials.

const plans = insurances.filter((i) => i.scope === "counseling" && i.logo);

export default function ProofStrip({ title = "Why people choose StoneOak", compact = false }) {
  const lead = owners[0];
  return (
    <section className="section proof-section" aria-labelledby="proof-title">
      <div className="shell">
        <div className="proof-head">
          <h2 id="proof-title">{title}</h2>
          <p>Facts you can check before your first session.</p>
        </div>
        <div className={compact ? "proof-bento is-compact" : "proof-bento"}>
          <article className="proof-tile proof-lead">
            {lead.photo && <Image className="proof-lead-photo" src={lead.photo} alt={`Portrait of ${lead.name}`} width={360} height={360} sizes="(max-width: 760px) 120px, 160px" />}
            <h3>Founded and led by a psychiatric nurse practitioner</h3>
            <p>{lead.name}, is a psychiatric mental health nurse practitioner and registered nurse. She started StoneOak to help adults and families who know something needs to change but are unsure where to start.</p>
            <ul className="proof-creds">{lead.credentials.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="proof-links"><Link href="/about#owners">Meet our leadership</Link><a href={site.npiRegistryUrl} target="_blank" rel="noreferrer">Verify our NPI ({site.npi})</a></p>
          </article>

          <article className="proof-tile proof-plans">
            <h3>In network for counseling</h3>
            <ul className="proof-logos">{plans.map((p) => <li key={p.slug}><img src={p.logo} alt={p.name} /></li>)}</ul>
            <p>We verify your benefits before your first session, so you know where you stand. <Link href="/insurance">How insurance works</Link></p>
          </article>

          <article className="proof-tile proof-wait">
            <p className="proof-big">No wait list</p>
            <p>for counseling right now, with a free consultation to start.</p>
            <a href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
          </article>

          <article className="proof-tile proof-match">
            <h3>Matched, not assigned</h3>
            <p>Your Texas-licensed clinician is chosen around three things:</p>
            <ol>
              <li>What you need help with</li>
              <li>Who has availability that fits your week</li>
              <li>Whose training fits your goals</li>
            </ol>
          </article>

          {!compact && <>
            <article className="proof-tile proof-methods">
              <h3>Evidence-based, trauma-informed care</h3>
              <ul className="proof-methods-list">{therapyApproaches.map((a) => <li key={a.slug}>{a.short}</li>)}</ul>
              <p>Person-centered and holistic, with goals you set together and review over time. Available in English and Spanish. <Link href="/therapy-approaches">About these approaches</Link></p>
            </article>

            <article className="proof-tile proof-faith">
              <h3>Faith-informed, open to all</h3>
              <p>Our values are informed by the Christian faith, and people of every belief and background are welcome. If you&rsquo;d like your faith considered in counseling, tell us and we&rsquo;ll factor it into your match.</p>
            </article>
          </>}
        </div>
      </div>
    </section>
  );
}
