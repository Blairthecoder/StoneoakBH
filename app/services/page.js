import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import { approach, programs, services } from "@/lib/site";

export const metadata = {
  title: "Online Counseling & Community Services in Texas",
  description: "Online adult and child & teen counseling anywhere in Texas, plus Medicaid community services in Greater Houston: case management, skills training, and PSR.",
  alternates: { canonical: "/services" },
};

function Card({ service, index }) {
  return (
    <article className="service-card">
      {index !== undefined && <span className="card-number">{String(index + 1).padStart(2, "0")}</span>}
      <p className="eyebrow small">{service.eyebrow}</p>
      <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
      <p>{service.short}</p>
      <ul className="check-list">{service.bullets.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>
      <Link className="card-link" href={`/services/${service.slug}`}>Explore {service.title} →</Link>
    </article>
  );
}

export default function ServicesPage() {
  const counseling = services.filter((s) => s.program === "counseling");
  const community = services.filter((s) => s.program === "community");
  return (
    <>
      <Breadcrumbs items={[["Services", "/services"]]} />
      <PageHero eyebrow="Our Services" title="Online Counseling and Community Services" intro="StoneOak offers online counseling for children, teens, and adults located anywhere in Texas. Medicaid community services are opening for eligible individuals in Greater Houston." />
      <section className="section">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">{programs.counseling.label}</p><h2>Online Counseling Anywhere in Texas</h2><p>{programs.counseling.delivery}. Accepting {programs.counseling.coverage}. No wait list, and a free consultation is available.</p></div>
          <div className="service-grid two">{counseling.map((s, i) => <Card key={s.slug} service={s} index={i} />)}</div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading"><p className="eyebrow">{programs.community.label} · Opening soon</p><h2>Medicaid Community Services in Greater Houston</h2><p>{programs.community.delivery}. These services work with {programs.community.coverage} and have a separate eligibility process. <Link className="inline-link" href="/community-services">About community services →</Link></p></div>
          <div className="service-grid three">{community.map((s) => <Card key={s.slug} service={s} />)}</div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Our Approach</p><h2>How We Care for Clients</h2></div>
          <div className="principles-grid">{approach.map((t) => <article key={t}><h3>{t}</h3></article>)}</div>
          <p className="centered note">Each client is matched with a clinician based on needs, clinician availability, and expertise. Service fit and eligibility are confirmed before services begin.</p>
          <div className="centered service-action"><Link className="button button-outline" href="/find-care">Not sure where to start? Take the guide</Link></div>
        </div>
      </section>
      <CTA />
    </>
  );
}
