import { pages } from "@/lib/pages";
import Link from "next/link";
import SecureFormLink from "@/components/SecureFormLink";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import RelatedPosts from "@/components/RelatedPosts";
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
      <PageHero eyebrow={pages.communityServices.eyebrow} title={pages.communityServices.title} intro={pages.communityServices.intro}  actions={[["Ask about eligibility", "/start"], ["Refer someone", "/refer-a-client"]]} phone />
      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Services</p><h2>What Community Services Include</h2><p>Each service has a distinct purpose. Therapy, skills training, and case management are not the same thing, and they can work together when eligible.</p></div>
          <div className="service-grid three">
            {community.map((s) => <article className="service-card" key={s.slug}><p className="eyebrow small">{s.eyebrow}</p><h3><Link href={`/services/${s.slug}`}>{s.title}</Link></h3><p>{s.short}</p><Link className="card-link" href={`/services/${s.slug}`}>Learn more<span className="visually-hidden"> about {s.title}</span></Link></article>)}
          </div>
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Getting Started</p><h2>How Eligibility Works</h2></div>
          <ol className="how-grid">{steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
          <div className="centered button-row service-action">
            <Link className="button" href="/start">Ask about eligibility</Link>
            <Link className="button button-outline" href="/refer-a-client">Refer Someone</Link>
          </div>
          <p className="centered note">Ready to share details now? Complete the secure <SecureFormLink program="community" />.</p>
          <p className="centered note">Community services work with {programs.community.coverage}. Looking for counseling instead? See <Link className="inline-link" href="/telehealth">online counseling</Link>.</p>
        </div>
      </section>
      <section className="section">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Community Services FAQs</p><h2>Questions About Community Services</h2><p>Have another question? <Link className="text-link" href="/contact">Contact our team</Link> or call <a className="text-link" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>.</p></div>
          <FaqList items={faqs} />
        </div>
      </section>
      <RelatedPosts posts={guides.slice(0, 6)} eyebrow="Community Services Guides" title="Learn More About Community Services" />
      <CTA />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
