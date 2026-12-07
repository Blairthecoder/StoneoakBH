import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { faqSchema, orgId } from "@/lib/schema";
import { getService, services, site } from "@/lib/site";

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title: `${service.metaTitle} | Stone Oak`, description: service.metaDescription, url: `${site.url}/services/${slug}`, images: [{ url: service.image, alt: service.imageAlt }] },
  };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = service.related.map(getService).filter(Boolean);
  const schema = {
    "@context": "https://schema.org",
    "@type": ["Service", "MedicalTherapy"],
    name: service.title,
    serviceType: service.title,
    description: service.intro,
    provider: { "@id": orgId },
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    audience: { "@type": "PeopleAudience", suggestedMinAge: 4, suggestedMaxAge: 74 },
    availableChannel: { "@type": "ServiceChannel", serviceUrl: `${site.url}/start/service/${service.slug}`, servicePhone: site.phoneE164 },
    url: `${site.url}/services/${service.slug}`,
  };
  return (
    <>
      <Breadcrumbs items={[["Services", "/services"], [service.title, `/services/${service.slug}`]]} />
      <PageHero eyebrow={service.eyebrow} title={`${service.title} in Houston`} intro={service.intro} />
      <section className="section">
        <div className="shell service-detail-grid">
          <div>
            <p className="eyebrow">What This Service Can Include</p>
            <h2>Support Shaped Around Individual Goals</h2>
            <ul className="large-check-list">{service.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
            <h2 className="subhead">Who {service.title} May Help</h2>
            <ul className="check-list">{service.whoFor.map((item) => <li key={item}>{item}</li>)}</ul>
            <h2 className="subhead">Where Services Happen</h2>
            <p>Depending on eligibility and the care plan, services may be provided {site.settings.join(", ").replace(/, ([^,]*)$/, ", or $1")}. We serve {site.ages} across <Link href="/service-area">Houston, Galveston, and nearby Gulf Coast communities</Link>.</p>
          </div>
          <aside className="info-card">
            <Image className="rounded-image" src={service.image} alt={service.imageAlt} width={640} height={480} sizes="(max-width: 760px) 100vw, 380px" />
            <h2>Start With Eligibility</h2>
            <p>Service fit depends on assessment, current needs, coverage, authorization, and availability in your area.</p>
            <Link className="button" href={`/start/service/${service.slug}`}>Begin Secure Intake</Link>
            <Link className="button button-outline" href="/insurance#verify">Verify My Insurance</Link>
            <a className="text-link" href={site.phoneHref} data-track="click-to-call">Call {site.phone} →</a>
          </aside>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell two-column">
          <div><p className="eyebrow">What to Expect</p><h2>A Clear, Collaborative Process</h2></div>
          <ol className="steps-list">
            <li><span>1</span><div><h3>Submit Your Inquiry</h3><p>Complete the secure intake form or call our team.</p></div></li>
            <li><span>2</span><div><h3>Initial Review</h3><p>We review eligibility, insurance, and the most appropriate next step.</p></div></li>
            <li><span>3</span><div><h3>Assessment &amp; Planning</h3><p>A detailed assessment shapes a personalized care plan.</p></div></li>
            <li><span>4</span><div><h3>Ongoing Support</h3><p>Continuous guidance and monitoring keep progress on track.</p></div></li>
          </ol>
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
            {related.map((r) => <Link className="intake-link-card" key={r.slug} href={`/services/${r.slug}`}><span>{r.eyebrow}</span><strong>{r.title}</strong><small>Learn More →</small></Link>)}
            <Link className="intake-link-card" href="/find-care"><span>Not sure?</span><strong>Find the Right Support</strong><small>Take the 1-minute guide →</small></Link>
          </div>
        </div>
      </section>
      <CTA />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema(service.faqs)} />
    </>
  );
}
