import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceClose from "@/components/ServiceClose";
import ServicePath from "@/components/ServicePath";
import FamiliarList from "@/components/FamiliarList";
import JsonLd from "@/components/JsonLd";
import { faqSchema, orgId } from "@/lib/schema";
import { postsForService } from "@/lib/blog";
import { getService, insurances, programs, services, site } from "@/lib/site";

const plans = insurances.filter((i) => i.scope === "counseling" && i.logo);
// The mapped adult photo reads as a teen, so the page uses a clearly adult session photo (same as the homepage card).
// Branded band colors per page: [who-it's-for band, FAQ band]. Light and branded sections alternate.
const TONES = {
  "adult-counseling": ["forest", "clay"],
  "child-teen-counseling": ["clay", "forest"],
  "targeted-case-management": ["spruce", "clay"],
  "skills-training": ["clay", "forest"],
  "psychosocial-rehabilitation": ["forest", "spruce"],
};
const CARE_FOR = { "adult-counseling": "Myself", "child-teen-counseling": "My child or teen" };
const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const HERO_PHOTO = { "adult-counseling": "/images/assessment-session.jpg" };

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
  const index = services.findIndex((s) => s.slug === service.slug);
  const flip = index % 2 === 1;
  const [tone, faqTone] = TONES[service.slug] || ["forest", "clay"];
  const heroPhoto = HERO_PHOTO[service.slug] || service.image;
  const facts = isCounseling
    ? ["Secure video, anywhere in Texas", "No wait list", "Free consultation"]
    : ["Home, community, or telehealth", "Greater Houston", "Medicaid eligibility required"];
  return (
    <>
      <Breadcrumbs items={[["Services", "/services"], [service.title, `/services/${service.slug}`]]} />

      <section className={`sv-hero${flip ? " is-flipped" : ""}`}>
        <div className="shell sv-hero-grid">
          <div className="sv-hero-copy">
            <p className="sv-kicker">{service.eyebrow}</p>
            <h1>{isCounseling ? `Online ${service.title} in Texas` : `${service.title} in Houston`}</h1>
            <p className="lede">{service.intro}</p>
            <div className="sv-hero-actions">
              {isCounseling
                ? <><Link className="button" href="/telehealth#request">Ask about counseling</Link><Link className="button button-outline" href="/insurance#verify">Verify my insurance</Link></>
                : <><Link className="button" href={`/start/service/${service.slug}`}>Ask about eligibility</Link><Link className="button button-outline" href="/refer-a-client">Refer someone</Link></>}
            </div>
            <a className="sv-hero-call" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
            <ul className="sv-facts" aria-label="At a glance">{facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <figure className="sv-hero-media">
            <div className="sv-hero-photo"><Image src={heroPhoto} alt={service.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 520px" /></div>
            <figcaption className="sv-plate">
              {isCounseling ? (
                <>
                  <span className="sv-plate-label">In network for counseling</span>
                  <ul className="sv-plate-logos">{plans.map((p) => <li key={p.slug}><Link href={`/start/insurance/${p.slug}`} aria-label={`${p.name} coverage`}><img src={p.logo} alt={p.name} /></Link></li>)}</ul>
                  <span className="sv-plate-note">We verify your benefits before your first session.</span>
                </>
              ) : (
                <>
                  <span className="sv-plate-label">Works with Texas Medicaid</span>
                  <ul className="sv-plate-logos is-single"><li><Link href="/start/insurance/medicaid" aria-label="Texas Medicaid coverage"><img src="/images/insurance/tchp.png" alt="Texas Children’s Health Plan" /></Link></li></ul>
                  <span className="sv-plate-note">Managed care plans, including Texas Children’s Health Plan. Eligibility required.</span>
                </>
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={`sv-familiar tone-${tone}`} aria-labelledby="sv-familiar-title">
        <div className="shell sv-familiar-grid">
          <h2 id="sv-familiar-title">{isCounseling ? "Does this sound familiar?" : `Who ${service.title} Is For`}</h2>
          <FamiliarList
            items={service.whoFor}
            hint={isCounseling ? "Tap any that sound like you." : "Tap any that fit."}
            cta={isCounseling
              ? { note: "A free consultation is a good place to talk it through.", label: "Ask about counseling", href: `/telehealth?for=${encodeURIComponent(CARE_FOR[service.slug])}#request` }
              : { note: "Our team can tell you whether this service fits.", label: "Ask about eligibility", href: `/start/service/${service.slug}` }} />
          <div className="sv-topics">
            <h3>{isCounseling ? "What we help with" : "What it can include"}</h3>
            <ul>{service.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section sv-how" aria-labelledby="sv-how-title">
        <div className="shell sv-how-grid">
          <div className="sv-how-steps">
            <h2 id="sv-how-title">How {service.title} Works</h2>
            <p className="sv-how-sub">{service.telehealth} {isCounseling
              ? <Link className="inline-link" href="/telehealth">See how online counseling works</Link>
              : <>Available in <Link className="inline-link" href="/service-area">Greater Houston</Link>. <Link className="inline-link" href="/community-services">About community services</Link></>}</p>
            <ServicePath steps={service.howItWorks} />
          </div>
          <aside className="sv-expect" aria-labelledby="sv-expect-title">
            <h3 id="sv-expect-title">{isCounseling ? "Your first session" : "What a session is like"}</h3>
            {service.expect.map((p) => <p key={p}>{p}</p>)}
            <h3 className="sv-expect-sub">How it may help</h3>
            <ul>{service.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
            {isCounseling && <p className="sv-fine"><Link className="inline-link" href="/therapy-approaches">About our therapy approaches</Link></p>}
            <p className="sv-fine">Every person is different. Goals and progress are reviewed together and are not guaranteed.</p>
          </aside>
        </div>
      </section>

      <section className={`section sv-faq tone-${faqTone}`} aria-labelledby="sv-faq-title">
        <div className="shell">
          <div className="sv-faq-head">
            <h2 id="sv-faq-title">{service.title} FAQs</h2>
            <p>Have a question that is not answered here? <Link className="text-link" href="/contact">Contact our team</Link>.</p>
          </div>
          <dl className={`sv-qa count-${service.faqs.length}`}>
            {service.faqs.map(([q, a]) => <div key={q}><dt className="faq-q">{q}</dt><dd>{a}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section sv-next" aria-labelledby="sv-next-title">
        <div className="shell">
          <h2 id="sv-next-title">Services Often Paired With {service.title}</h2>
          <div className="sv-tiles">
            {related.map((r) => (
              <Link className="sv-tile" key={r.slug} href={`/services/${r.slug}`}>
                <span className="sv-tile-photo"><Image src={HERO_PHOTO[r.slug] || r.image} alt="" fill sizes="(max-width: 760px) 100vw, 380px" /></span>
                <span className="sv-tile-body"><small>{r.eyebrow}</small><strong>{r.title}</strong><em>{r.short}</em><span className="sv-tile-go">Explore {ARROW}</span></span>
              </Link>
            ))}
            <Link className="sv-tile sv-tile-guide" href="/find-care">
              <svg className="sv-tile-sprout" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28V13" /><path d="M16 18c-6 0-9-3-9-8 6 0 9 3 9 8z" /><path d="M16 14c0-5 3-8 9-8 0 5-3 8-9 8z" /></svg>
              <span className="sv-tile-body"><small>Not sure?</small><strong>Find the right support</strong><em>Answer a few questions and see where to start. About one minute.</em><span className="sv-tile-go">Start the guide {ARROW}</span></span>
            </Link>
          </div>
          {guides.length > 0 && (
            <div className="sv-reading">
              <div className="sv-reading-head">
                <h3>{service.title} guides</h3>
                <Link className="text-link" href="/blog">All resources</Link>
              </div>
              <ul>{guides.map((g) => <li key={g.slug}><Link href={`/blog/${g.slug}`}><span>{g.category}</span>{g.title}{ARROW}</Link></li>)}</ul>
            </div>
          )}
        </div>
      </section>

      <ServiceClose community={!isCounseling} primary={isCounseling ? undefined : ["Ask about eligibility", `/start/service/${service.slug}`]} />
      <JsonLd data={schema} />
      <JsonLd data={faqSchema(service.faqs)} />
    </>
  );
}
