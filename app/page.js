import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import OwnerProfiles from "@/components/OwnerProfiles";
import FaqList from "@/components/FaqList";
import { faqs, insurances, services, site } from "@/lib/site";
import { posts } from "@/lib/blog";

export const metadata = { alternates: { canonical: "/" } };

const whoWeServe = [
  ["Children & Adolescents", "Children and teens experiencing emotional or behavioral challenges at home or school."],
  ["Families", "Parents and caregivers looking for guidance, structure, and support."],
  ["Medicaid-Eligible Individuals", "Clients with Texas Medicaid or Texas Children’s Health Plan coverage."],
  ["Adults Building Life Skills", "Individuals who need support with daily functioning, symptoms, and independence."],
];

export default function Home() {
  return (
    <>
      <section className="editorial-hero">
        <Image className="editorial-hero-image" src="/images/hero-counseling.jpg" alt="" fill priority sizes="100vw" />
        <div className="editorial-hero-overlay" />
        <div className="shell editorial-hero-inner">
          <div className="editorial-hero-copy">
            <p className="eyebrow">Telehealth Across Texas · In Person in Houston &amp; Galveston</p>
            <span className="eyebrow-rule" aria-hidden="true" />
            <h1>Telehealth &amp; In-Home Behavioral Health in Houston</h1>
            <p className="lede">Support for children, teens, adults, and families by secure video from anywhere in Texas, or in person at home, at school, and in the community. Medicaid and Texas Children’s Health Plan accepted.</p>
            <div className="button-row">
              <Link className="button button-square" href="/start">Start Secure Intake</Link>
              <a className="button button-square button-ghost-light" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
            </div>
            <p className="hero-tool-link"><Link href="/find-care">Not sure what you need? Find the right support in 1 minute →</Link></p>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Highlights">
        <div className="shell trust-strip-grid">
          <p><strong>Telehealth Across Texas</strong><span>Secure video visits from home</span></p>
          <p><strong>Home, School &amp; Community</strong><span>In person in Houston &amp; Galveston</span></p>
          <p><strong>Medicaid &amp; TCHP</strong><span>Accepted, with benefits verified for you</span></p>
          <p><strong>Ages 4–74</strong><span>Children, teens, adults, and families</span></p>
        </div>
      </section>

      <section className="intro-band">
        <div className="shell band-grid">
          <p className="eyebrow">Growing stronger every day</p>
          <h2>Where Care Meets Real Growth</h2>
          <div>
            <p>Stone Oak Behavioral Health provides in-home, in-school, and community behavioral health services for children and families. Our approach focuses on long-term growth, emotional stability, and building strong foundations for the future.</p>
            <ul className="check-list">
              <li>Improved behavior in school and at home</li>
              <li>Helping children manage emotions with confidence</li>
              <li>Supporting families with structure and stability</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section services-editorial">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">What we offer</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Behavioral Health Services for Every Stage</h2>
            <p>Structured services that support children and families in achieving stability, growth, and long-term emotional well-being.</p>
          </div>
          <div className="service-grid wide">
            {services.map((service, index) => (
              <article className="service-card" key={service.slug}>
                <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                <p className="eyebrow small">{service.eyebrow}</p>
                <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.short}</p>
                <Link className="card-link" href={`/services/${service.slug}`}>Explore {service.title} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Two ways to get care</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Online or In Person, Your Family Chooses</h2>
            <p>Many families use both: telehealth for counseling and check-ins, and in-person support where skills need to be practiced.</p>
          </div>
          <div className="values-grid">
            <article>
              <p className="eyebrow small">Telehealth · Across Texas</p>
              <h3 className="card-h">Secure Video Visits From Home</h3>
              <ul className="check-list"><li>Individual and family counseling</li><li>Select assessment and intake appointments</li><li>Case management check-ins and follow-up care</li><li>No commute, easier to fit around school and work</li></ul>
              <Link className="button" href="/telehealth">How Telehealth Works</Link>
            </article>
            <article>
              <p className="eyebrow small">In Person · Houston &amp; Galveston</p>
              <h3 className="card-h">At Home, at School, in the Community</h3>
              <ul className="check-list"><li>Skills training where challenges happen</li><li>Psychosocial rehabilitation in the community</li><li>School coordination and in-home support</li><li>Crisis stabilization support for clients in care</li></ul>
              <Link className="button button-outline" href="/service-area">See Our Service Area</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section quiz-promo">
        <div className="shell quiz-promo-card">
          <div>
            <p className="eyebrow light">Interactive guide</p>
            <h2>Not Sure Which Service Fits?</h2>
            <p>Answer six quick questions and get a suggested starting point, with no names or health details required.</p>
          </div>
          <Link className="button button-light" href="/find-care">Find the Right Support</Link>
        </div>
      </section>

      <section className="approach-split">
        <div className="approach-copy">
          <div className="approach-copy-inner">
            <p className="eyebrow">The Stone Oak Difference</p>
            <span className="eyebrow-rule" aria-hidden="true" />
            <h2>Setting New Standards in Clinical Care</h2>
            <p className="lede-small">Like an oak, lasting stability grows from strong roots: trusted relationships, practical skills, consistent support, and a plan families understand.</p>
            <div className="approach-points">
              <p><strong>Clinically guided</strong><span>Services are guided by licensed clinicians, overseen by medical providers, and provided by qualified mental health professionals.</span></p>
              <p><strong>Privacy &amp; professional standards</strong><span>We follow HIPAA-compliant practices to protect the privacy and security of client information.</span></p>
              <p><strong>Connected to real life</strong><span>Support happens at home, at school, and in the community, where challenges and progress occur.</span></p>
            </div>
            <Link className="button button-square button-outline" href="/about">Our Story</Link>
          </div>
        </div>
        <div className="approach-image">
          <Image src="/images/case-management-session.jpg" alt="A client and Stone Oak counselor having a supportive conversation" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Who we serve</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Supporting Diverse Families and Communities</h2>
            <p>We serve individuals ages 4 to 74 and are committed to working with diverse communities across Houston and the Gulf Coast.</p>
          </div>
          <div className="principles-grid">{whoWeServe.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        </div>
      </section>

      <OwnerProfiles compact />

      <section className="section home-insurance">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Insurance</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Coverage That Helps Open the Door to Care</h2>
            <p>We work with Texas Medicaid, Texas Children’s Health Plan, and other plans. We verify benefits, authorization, and eligibility before services begin.</p>
          </div>
          <div className="insurance-grid">
            {insurances.map((insurance) => <Link className="insurance-card" key={insurance.slug} href={`/start/insurance/${insurance.slug}`}><span>Accepted Plan</span><strong>{insurance.name}</strong><small>Start With This Plan →</small></Link>)}
          </div>
          <div className="centered insurance-action"><Link className="button button-square" href="/insurance#verify">Verify My Insurance</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="shell process-wrap">
          <div className="section-heading centered"><p className="eyebrow">Getting Started</p><h2>Simple Steps to Get Started</h2></div>
          <div className="process-grid">
            {[["Submit Your Inquiry", "Complete our secure intake form or call our team to share your needs."], ["Initial Review", "We review your information, insurance, and the most appropriate next steps."], ["Assessment & Planning", "A detailed assessment shapes a personalized plan for your child and family."], ["Ongoing Support", "Continuous guidance and monitoring support progress and long-term stability."]].map(([title, text], index) => (
              <article key={title}><span>{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell two-column">
          <div><p className="eyebrow">Service Area</p><h2>Proudly Serving the Gulf Coast Region of Texas</h2></div>
          <div>
            <p>Stone Oak provides behavioral health services to children and families in Houston, Galveston, and surrounding communities, with telehealth available across Texas when appropriate. We are committed to accessible, reliable, and compassionate local care.</p>
            <Link className="button button-outline" href="/service-area">See Our Service Area</Link>
          </div>
        </div>
      </section>

      <section className="section faq-preview">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Common Questions</p><h2>Clarity Before Care Begins</h2><p>Starting behavioral health services can bring questions. These answers cover the most common first steps.</p><Link className="text-link" href="/faq">Read All FAQs →</Link></div>
          <FaqList items={faqs.slice(0, 5)} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading split-heading"><div><p className="eyebrow">Helpful Resources</p><h2>Guidance for the Next Step</h2></div><Link className="text-link" href="/blog">View All Resources</Link></div>
          <div className="blog-grid home-blog-grid">
            {posts.slice(0, 2).map((post) => <article className="blog-card" key={post.slug}><p className="eyebrow small">{post.category}</p><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.description}</p><Link className="text-link" href={`/blog/${post.slug}`}>Read Article</Link></article>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
