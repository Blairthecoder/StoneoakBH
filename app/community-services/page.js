import { pages } from "@/lib/pages";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ServiceClose from "@/components/ServiceClose";
import ServicePath from "@/components/ServicePath";
import { faqSchema, orgId } from "@/lib/schema";
import { posts } from "@/lib/blog";
import { programs, services, site } from "@/lib/site";

export const metadata = {
  title: "Medicaid Community Services in Houston",
  description: "Targeted case management, skills development training, and psychosocial rehabilitation for Medicaid-eligible individuals in Greater Houston.",
  alternates: { canonical: "/community-services" },
};

const community = services.filter((s) => s.program === "community");

const steps = [
  ["Ask about eligibility", "Contact us or send the intake form. No health details are needed to start the conversation."],
  ["Eligibility review", "Community services have a separate eligibility and enrollment process with Texas Medicaid and managed care plans. Our team explains each step."],
  ["Plan and services", "When eligible, services are planned around individual goals and delivered at home, in the community, or by telehealth, as applicable."],
];

const faqs = [
  ["Are community services available now?", "Community services are for eligible individuals in Greater Houston. Eligibility is confirmed through a separate Medicaid process, so ask our team about availability for your area."],
  ["Who may qualify?", "Medicaid-eligible individuals in Greater Houston who need help with resources, coordination, or everyday skills. Psychosocial rehabilitation is for adults. Eligibility is confirmed through a separate process."],
  ["Where are community services provided?", "At home, in the community, or by telehealth, as applicable. This is different from StoneOak counseling, which is online only."],
  ["Is counseling part of community services?", "No. Counseling is a separate program offered online anywhere in Texas and currently accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas."],
  ["Can a school, doctor, or agency refer someone?", "Yes. Professionals can refer someone with the person’s or family’s permission using our referral form."],
  ["What if someone is in immediate danger?", "StoneOak’s website forms and voicemail are for routine inquiries. If you or someone else is in immediate danger, call 911. You can also call or text 988."],
];

export default function CommunityServicesPage() {
  const guides = posts.filter((p) => community.some((s) => s.slug === p.service));
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/community-services#service`,
    name: "Medicaid Community Behavioral Health Services",
    serviceType: "Community behavioral health services",
    description: "Targeted case management, skills development training, and psychosocial rehabilitation for Medicaid-eligible individuals in Greater Houston.",
    provider: { "@id": orgId },
    areaServed: site.areaServed.filter((n) => n !== "Texas").map((name) => ({ "@type": "Place", name })),
    availableChannel: { "@type": "ServiceChannel", name: programs.community.delivery, serviceUrl: `${site.url}/community-services`, servicePhone: site.phoneE164 },
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Community services", itemListElement: community.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` } })) },
    url: `${site.url}/community-services`,
  };
  return (
    <>
      <Breadcrumbs items={[["Community Services", "/community-services"]]} />

      <section className="sv-hero is-flipped">
        <div className="shell sv-hero-grid">
          <div className="sv-hero-copy">
            <p className="sv-kicker">{pages.communityServices.eyebrow}</p>
            <h1>{pages.communityServices.title}</h1>
            <p className="lede">{pages.communityServices.intro}</p>
            <div className="sv-hero-actions">
              <Link className="button" href="/start">Ask about eligibility</Link>
              <Link className="button button-outline" href="/refer-a-client">Refer someone</Link>
            </div>
            <a className="sv-hero-call" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
            <ul className="sv-facts" aria-label="At a glance">{["Home, community, or telehealth", "Greater Houston", "Medicaid eligibility required"].map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <figure className="sv-hero-media">
            <div className="sv-hero-photo"><Image src="/images/family-support.jpg" alt="A skills trainer reading with a group of children" fill priority sizes="(max-width: 900px) 100vw, 520px" /></div>
            <figcaption className="sv-plate">
              <span className="sv-plate-label">Works with Texas Medicaid</span>
              <ul className="sv-plate-logos is-single"><li><Link href="/start/insurance/medicaid" aria-label="Texas Medicaid coverage"><img src="/images/insurance/tchp.png" alt="Texas Children’s Health Plan" /></Link></li></ul>
              <span className="sv-plate-note">Managed care plans, including Texas Children’s Health Plan. Eligibility required.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section cs-include" aria-labelledby="cs-include-title">
        <div className="shell so-community-grid">
          <div className="so-community-intro">
            <h2 id="cs-include-title">What Community Services Include</h2>
            <p>Each service has a distinct purpose. Therapy, skills training, and case management are not the same thing, and they can work together when eligible.</p>
          </div>
          <ul className="so-rows">
            {community.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <span className="so-row-photo"><Image src={s.image} alt="" fill sizes="120px" /></span>
                  <span className="so-row-body">
                    <small>{s.eyebrow}</small>
                    <h3>{s.title}</h3>
                    <span>{s.short}</span>
                  </span>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  <span className="visually-hidden">Learn more about {s.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section sv-how" aria-labelledby="cs-how-title">
        <div className="shell sv-how-grid">
          <div className="sv-how-steps">
            <h2 id="cs-how-title">How Eligibility Works</h2>
            <p className="sv-how-sub">No health details are needed to start the conversation. Our team explains each step.</p>
            <ServicePath steps={steps} />
          </div>
          <aside className="sv-expect" aria-label="Coverage">
            <h3>Coverage</h3>
            <p>Community services work with {programs.community.coverage}.</p>
            <div className="cs-aside-actions">
              <Link className="button" href="/start">Ask about eligibility</Link>
              <Link className="button button-outline" href="/refer-a-client">Refer Someone</Link>
            </div>
            <p className="sv-fine">Looking for counseling instead? See <Link className="inline-link" href="/telehealth">online counseling</Link>.</p>
          </aside>
        </div>
      </section>

      <section className="section sv-faq tone-forest" aria-labelledby="cs-faq-title">
        <div className="shell">
          <div className="sv-faq-head">
            <h2 id="cs-faq-title">Questions About Community Services</h2>
            <p>Have another question? <Link className="text-link" href="/contact">Contact our team</Link> or call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>.</p>
          </div>
          <dl className="sv-qa count-6">
            {faqs.map(([q, a]) => <div key={q}><dt className="faq-q">{q}</dt><dd>{a}</dd></div>)}
          </dl>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="section sv-next" aria-labelledby="cs-guides-title">
          <div className="shell">
            <div className="sv-reading cs-reading">
              <div className="sv-reading-head">
                <h2 id="cs-guides-title">Learn More About Community Services</h2>
                <Link className="text-link" href="/blog">All Resources</Link>
              </div>
              <ul>{guides.slice(0, 6).map((g) => <li key={g.slug}><Link href={`/blog/${g.slug}`}><span>{g.category}</span>{g.title}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link></li>)}</ul>
            </div>
          </div>
        </section>
      )}

      <ServiceClose community />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
