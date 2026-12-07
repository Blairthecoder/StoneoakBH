import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import { faqs, services, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Rooted in purpose. Growing in strength.</p>
            <h1>Behavioral health support that meets families where they are.</h1>
            <p className="lede">Stone Oak provides structured, compassionate services in homes, schools, and communities across Houston and the Texas Gulf Coast.</p>
            <div className="button-row">
              <a className="button" href={site.intakeUrl} target="_blank" rel="noreferrer">Start secure intake</a>
              <Link className="button button-ghost" href="/services">Explore services</Link>
            </div>
            <ul className="trust-list" aria-label="Care highlights">
              <li>Family-centered</li><li>Community-based</li><li>Medicaid support</li>
            </ul>
          </div>
          <div className="hero-visual">
            <div className="hero-shape" aria-hidden="true" />
            <Image src="/images/hero-family.jpg" alt="A Houston family sharing a joyful community moment" width={600} height={500} priority sizes="(max-width: 860px) 100vw, 48vw" />
            <div className="hero-card"><strong>Care with a clear next step</strong><span>Assessment • Planning • Ongoing support</span></div>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <div className="shell band-grid">
          <p className="eyebrow">Whole-person care</p>
          <h2>Stability today. Confidence for what comes next.</h2>
          <p>We partner with individuals, parents, caregivers, schools, and providers to make support practical, coordinated, and grounded in everyday life.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading split-heading">
            <div><p className="eyebrow">Our services</p><h2>Support for every stage</h2></div>
            <Link className="text-link" href="/services">View all services →</Link>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.slug}>
                <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                <p className="eyebrow small">{service.eyebrow}</p>
                <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.short}</p>
                <Link className="card-link" href={`/services/${service.slug}`} aria-label={`Learn about ${service.title}`}>Learn more →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell image-copy-grid">
          <div className="image-stack">
            <Image src="/images/about-care.jpg" alt="A young oak tree held carefully in two hands" width={1024} height={1200} sizes="(max-width: 860px) 100vw, 44vw" />
            <div className="image-note"><strong>Purpose-driven care</strong><span>Built around strengths, goals, and family life.</span></div>
          </div>
          <div>
            <p className="eyebrow">Why Stone Oak</p>
            <h2>Care that builds more than short-term relief.</h2>
            <p className="lede-small">Like an oak, lasting stability grows through strong roots: trustworthy relationships, practical skills, consistent support, and a plan families understand.</p>
            <div className="feature-list">
              <div><span>01</span><h3>Clinically guided</h3><p>Services are shaped by qualified professionals and an individualized plan.</p></div>
              <div><span>02</span><h3>Connected to real life</h3><p>We work across the settings where daily challenges and progress happen.</p></div>
              <div><span>03</span><h3>Clear and collaborative</h3><p>Families stay informed, involved, and connected to the next step.</p></div>
            </div>
            <Link className="button button-ghost dark" href="/about">Our story and approach</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell process-wrap">
          <div className="section-heading centered"><p className="eyebrow">Getting started</p><h2>A simple path into care</h2></div>
          <div className="process-grid">
            {[["Share what you need", "Complete the secure intake form or call our team."], ["Confirm the fit", "We review eligibility, benefits, needs, and service availability."], ["Build the plan", "An assessment guides individualized goals and recommendations."], ["Grow with support", "Care is coordinated, monitored, and adjusted as needs change."]].map(([title, text], index) => (
              <article key={title}><span>{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-preview">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Common questions</p><h2>Clarity before care begins.</h2><p>Starting behavioral-health services can feel like a lot. These answers cover the most common first steps.</p><Link className="text-link" href="/faq">Read all FAQs →</Link></div>
          <div className="accordion-list">
            {faqs.slice(0, 4).map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
