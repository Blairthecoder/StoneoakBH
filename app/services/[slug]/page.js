import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { faqSchema, orgId } from "@/lib/schema";
import RelatedPosts from "@/components/RelatedPosts";
import ProofStrip from "@/components/ProofStrip";
import { postsForService } from "@/lib/blog";
import { getService, programs, services, site } from "@/lib/site";

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: `${service.metaTitle} | StoneOak`, description: service.metaDescription, url: `${site.url}/services/${slug}`, images: [{ url: service.image, alt: service.imageAlt }] },
  };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = service.related.map(getService).filter(Boolean);
  const guides = postsForService(service.slug);
  const isCounseling = service.program === "counseling";
  const program = programs[service.program];
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Service", "MedicalTherapy"],
    name: service.title,
    serviceType: service.title,
    description: service.intro,
    provider: { "@id": orgId },
    areaServed: isCounseling ? [{ "@type": "State", name: "Texas" }] : site.areaServed.filter((n) => n !== "Texas").map((name) => ({ "@type": "Place", name })),
    ...(service.slug === "psychosocial-rehabilitation" ? { audience: { "@type": "PeopleAudience", suggestedMinAge: 18 } } : {}),
    availableChannel: isCounseling
      ? { "@type": "ServiceChannel", name: "Online counseling (secure video)", serviceUrl: `${site.url}/contact`, servicePhone: site.phoneE164, serviceLocation: { "@type": "VirtualLocation", url: `${site.url}/telehealth` } }
      : { "@type": "ServiceChannel", name: program.delivery, serviceUrl: `${site.url}/community-services`, servicePhone: site.phoneE164 },
    url: `${site.url}/services/${service.slug}`,
  };
  return (
    <>
      <Breadcrumbs items={[["Services", "/services"], [service.title, `/services/${service.slug}`]]} />
      <PageHero eyebrow={service.eyebrow} title={isCounseling ? `Online ${service.title} in Texas` : `${service.title} in Houston`} intro={service.intro}  actions={isCounseling ? [["Ask about counseling", "/telehealth#request"], ["Verify my insurance", "/insurance#verify"]] : [["Ask about eligibility", `/start/service/${service.slug}`], ["Refer someone", "/refer-a-client"]]} phone />
      <section className="section">
        <div className="shell service-detail-grid">
          <div>
            <p className="eyebrow">What This Service Can Include</p>
            <h2>Support Shaped Around Individual Goals</h2>
            <ul className="large-check-list">{service.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
            <h2 className="subhead">Who {service.title} May Help</h2>
            <ul className="check-list">{service.whoFor.map((item) => <li key={item}>{item}</li>)}</ul>
            <h2 className="subhead">{isCounseling ? "How Online Counseling Works" : "Where Services Happen"}</h2>
            <p>{service.telehealth}</p>
            {isCounseling
              ? <div className="tele-note"><strong>Online counseling</strong><p>StoneOak counseling is provided by secure video for clients located anywhere in Texas. No wait list, and a free consultation is available. <Link className="inline-link" href="/telehealth">See how online counseling works</Link></p></div>
              : <div className="tele-note"><strong>Medicaid community service</strong><p>Community services are available to eligible individuals in <Link className="inline-link" href="/service-area">Greater Houston</Link>. They work with {program.coverage}. Ask about eligibility and availability. <Link className="inline-link" href="/community-services">About community services</Link></p></div>}
          </div>
          <aside className="info-card">
            <Image className="rounded-image" src={service.image} alt={service.imageAlt} width={640} height={480} sizes="(max-width: 760px) 100vw, 380px" />
            <h2>{isCounseling ? "Ask about counseling" : "Ask about eligibility"}</h2>
            <p>{isCounseling ? "Ask about a free consultation. We verify Aetna, Cigna, and BCBS of Texas benefits before you start." : "Community services have a separate eligibility process. Our team will explain the steps and current availability."}</p>
            <Link className="button" href={isCounseling ? "/telehealth#request" : `/start/service/${service.slug}`}>{isCounseling ? "Ask about counseling" : "Ask about eligibility"}</Link>
            {isCounseling ? <Link className="button button-outline" href="/insurance#verify">Verify My Insurance</Link> : <Link className="button button-outline" href="/refer-a-client">Refer Someone</Link>}
            <a className="text-link" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
          </aside>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">How It Works</p><h2>How {service.title} Works at StoneOak</h2></div>
          <ol className="how-grid">
            {service.howItWorks.map(([title, text], i) => <li key={title}><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </section>
      {isCounseling && <ProofStrip compact title="Why clients choose StoneOak" />}
      <section className="section">
        <div className="shell two-column">
          <div><p className="eyebrow">What to Expect</p><h2>What You Can Expect</h2>{service.expect.map((p) => <p key={p}>{p}</p>)}</div>
          <div><p className="eyebrow">Potential Benefits</p><h2 className="h3-size">How {service.title} May Help</h2><ul className="large-check-list single">{service.benefits.map((b) => <li key={b}>{b}</li>)}</ul><p className="note">Every person is different. Goals and progress are reviewed together and are not guaranteed.</p></div>
        </div>
      </section>
      <section className="section">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Common Questions</p><h2>{service.title} FAQs</h2><p>Have a question that is not answered here? <Link className="text-link" href="/contact">Contact our team</Link>.</p></div>
          <FaqList items={service.faqs} />
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Related Services</p><h2>Services Often Paired With {service.title}</h2></div>
          <div className="intake-link-grid">
            {related.map((r) => <Link className="intake-link-card" key={r.slug} href={`/services/${r.slug}`}><span>{r.eyebrow}</span><strong>{r.title}</strong><small>Learn More</small></Link>)}
            <Link className="intake-link-card" href="/find-care"><span>Not sure?</span><strong>Find the Right Support</strong><small>Take the 1-minute guide</small></Link>
          </div>
        </div>
      </section>
      <RelatedPosts posts={guides} eyebrow={`${service.title} Guides`} title={`Learn More About ${service.title}`} intro="Plain-language articles from our team to help you prepare and decide on next steps." />
      <CTA />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema(service.faqs)} />
    </>
  );
}
