import { pages } from "@/lib/pages";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceClose from "@/components/ServiceClose";
import { approach, insurances, programs, services, site, logoDims } from "@/lib/site";
import IntakeCTA from "@/components/IntakeCTA";

export const metadata = {
  title: "Online Counseling & Community Services in Texas",
  description: "Online adult and child & teen counseling anywhere in Texas, plus Medicaid community services in Greater Houston: case management, skills training, and PSR.",
  alternates: { canonical: "/services" },
};

const plans = insurances.filter((i) => i.scope === "counseling" && i.logo);

// Who each service is for, in a visitor's words. Photos are the site's own.
const COUNSELING = {
  "adult-counseling": { who: "For adults", photo: "/images/assessment-session.jpg", topics: ["Anxiety", "Stress", "Depression", "Grief", "Life transitions", "Boundaries"] },
  "child-teen-counseling": { who: "For children and teens", photo: "/images/therapist-child.jpg", topics: ["Mood", "Friendships", "School adjustment", "Family strain"] },
};
const COMMUNITY = {
  "targeted-case-management": { who: "Individuals and families" },
  "skills-training": { who: "Youth, families, and adults" },
  "psychosocial-rehabilitation": { who: "Adults 18 and older" },
};

export default function ServicesPage() {
  const counseling = services.filter((s) => s.program === "counseling");
  const community = services.filter((s) => s.program === "community");
  return (
    <>
      <Breadcrumbs items={[["Services", "/services"]]} />

      <section className="so-hero">
        <div className="shell so-hero-grid">
          <div>
            <p className="sv-kicker">{pages.services.eyebrow}</p>
            <h1>{pages.services.title}</h1>
            <p className="lede">{pages.services.intro}</p>
          </div>
          <nav className="so-jump" aria-label="Choose who the care is for">
            <a href="#counseling"><strong>Counseling for me or my child</strong><span>Online, anywhere in Texas</span></a>
            <a href="#community"><strong>Medicaid community services</strong><span>Greater Houston, eligibility required</span></a>
            <Link href="/find-care"><strong>Not sure yet</strong><span>Find the right support</span></Link>
          </nav>
        </div>
        <div className="shell so-hero-actions">
          <IntakeCTA program="counseling" className="button" />
          <a className="sv-hero-call" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
        </div>
      </section>

      <section className="section so-counseling" id="counseling" aria-labelledby="so-counseling-title">
        <div className="shell">
          <div className="so-counseling-head">
            <h2 id="so-counseling-title">Online Counseling Anywhere in Texas</h2>
            <div>
              <p>{programs.counseling.delivery}. No wait list, and a free consultation is available.</p>
              <ul className="so-logos" aria-label="In network for counseling">{plans.map((p) => <li key={p.slug}><Link href={`/start/insurance/${p.slug}`} aria-label={`${p.name} coverage`}><img src={p.logo} {...logoDims(p.logo)} loading="lazy" decoding="async" alt={p.name} /></Link></li>)}</ul>
            </div>
          </div>
          <div className="so-panels">
            {counseling.map((s) => {
              const c = COUNSELING[s.slug] || {};
              return (
                <Link className="so-panel" key={s.slug} href={`/services/${s.slug}`}>
                  <span className="so-panel-photo"><Image src={c.photo || s.image} alt="" fill sizes="(max-width: 900px) 100vw, 580px" /></span>
                  <span className="so-panel-body">
                    <small>{c.who}</small>
                    <h3>{s.title}</h3>
                    <span className="so-panel-text">{s.short}</span>
                    <span className="so-chips" aria-hidden="true">{(c.topics || []).map((t) => <span key={t}>{t}</span>)}</span>
                    <span className="so-panel-go">Explore {s.title}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section so-community" id="community" aria-labelledby="so-community-title">
        <div className="shell so-community-grid">
          <div className="so-community-intro">
            <h2 id="so-community-title">Medicaid Community Services in Greater Houston</h2>
            <p>{programs.community.delivery}. These services work with {programs.community.coverage} and have a separate eligibility process.</p>
            <img className="so-tchp" src="/images/insurance/tchp.png" width={539} height={383} loading="lazy" decoding="async" alt="Texas Children’s Health Plan" />
            <Link className="inline-link" href="/community-services">About community services</Link>
          </div>
          <ul className="so-rows">
            {community.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <span className="so-row-photo"><Image src={s.image} alt="" fill sizes="120px" /></span>
                  <span className="so-row-body">
                    <small>{COMMUNITY[s.slug]?.who}</small>
                    <h3>{s.title}</h3>
                    <span>{s.short}</span>
                  </span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  <span className="visually-hidden">Explore {s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="so-approach" aria-labelledby="so-approach-title">
        <div className="shell so-approach-grid">
          <h2 id="so-approach-title">How We Care for Clients</h2>
          <ul>{approach.map((t) => <li key={t}>{t}</li>)}</ul>
          <p>Each client is matched with a clinician based on needs, clinician availability, and expertise. Service fit and eligibility are confirmed before services begin. <Link className="inline-link" href="/find-care">Not sure where to start? Take the guide</Link></p>
        </div>
      </section>

      <ServiceClose />
    </>
  );
}
