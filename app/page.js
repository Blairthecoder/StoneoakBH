import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import OwnerProfiles from "@/components/OwnerProfiles";
import PracticeCredentials from "@/components/PracticeCredentials";
import { faqs, insurances, services, site } from "@/lib/site";
import { posts } from "@/lib/blog";

export default function Home() {
  const featuredServices = [
    { ...services[0], image: "/images/assessment-session.jpg", alt: "A behavioral health professional listening during an assessment session" },
    { ...services[3], image: "/images/case-management-session.jpg", alt: "A Black client speaking with a behavioral health professional" },
    { ...services[2], image: "/images/counseling-session.jpg", alt: "A Black woman speaking with a counselor during a therapy session" },
  ];

  return (
    <>
      <section className="editorial-hero">
        <Image className="editorial-hero-image" src="/images/hero-counseling.jpg" alt="" fill priority sizes="100vw" />
        <div className="editorial-hero-overlay" />
        <div className="shell editorial-hero-inner">
          <div className="editorial-hero-copy">
            <p className="eyebrow">Houston-Based &amp; Texas-Wide Telehealth</p>
            <h1>Behavioral Health Care Built Around Real Life</h1>
            <p className="lede">Compassionate behavioral health support delivered by secure telehealth across Texas. Stone Oak is based in Houston and does not provide in-person services.</p>
            <div className="button-row">
              <Link className="button" href="/start">Start Secure Intake</Link>
              <Link className="button button-ghost-light" href="/contact">Contact Our Team</Link>
            </div>
            <ul className="hero-proof" aria-label="Practice highlights">
              <li><strong>Accepts</strong> {insurances.map((i) => i.name).join(", ")}</li>
              <li><strong>NPI-registered</strong> Texas practice</li>
              <li className="hero-proof-phone"><strong>Call</strong> <a href={site.phoneHref}>{site.phone}</a></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <div className="shell band-grid">
          <p className="eyebrow">Whole-person care</p>
          <h2>Stability Today. Confidence for What Comes Next.</h2>
          <p>We partner with individuals, parents, caregivers, schools, and providers to make support practical, coordinated, and grounded in everyday life.</p>
        </div>
      </section>

      <PracticeCredentials />

      <section className="section services-editorial">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">What we offer</p>
            <h2>Support for Every Stage</h2>
            <p>Care begins with understanding what is happening now and building a practical path forward together.</p>
          </div>
          <div className="editorial-service-grid">
            {featuredServices.map((service) => (
              <article className="editorial-service-card" key={service.slug}>
                <Link className="editorial-service-image" href={`/services/${service.slug}`} aria-label={`Learn about ${service.title}`}>
                  <Image src={service.image} alt={service.alt} width={720} height={470} sizes="(max-width: 760px) 100vw, 33vw" />
                </Link>
                <div className="editorial-service-copy">
                  <p className="eyebrow small">{service.title}</p>
                  <h3><Link href={`/services/${service.slug}`}>{service.plainTitle}</Link></h3>
                  <p>{service.plainDescription}</p>
                  <Link className="card-link-inline" href={`/services/${service.slug}`}>Learn more →</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="centered service-action"><Link className="button button-outline" href="/services">View all services</Link></div>
        </div>
      </section>

      <section className="approach-split">
        <div className="approach-copy">
          <div className="approach-copy-inner">
            <p className="eyebrow">Why Stone Oak</p>
            <h2>Care With Strong Roots and a Clear Direction</h2>
            <p className="lede-small">Like an oak, lasting stability grows through strong roots: trustworthy relationships, practical skills, consistent support, and a plan families understand.</p>
            <div className="approach-points">
              <p><strong>Clinically guided</strong><span>Services follow an individualized plan shaped by qualified professionals.</span></p>
              <p><strong>Designed for real life</strong><span>Secure telehealth makes it easier to connect care with the challenges and progress of everyday life.</span></p>
              <p><strong>Clear and collaborative</strong><span>Families stay informed, involved, and connected to the next step.</span></p>
            </div>
            <Link className="button button-outline" href="/about">Our Approach</Link>
          </div>
        </div>
        <div className="approach-image">
          <Image src="/images/case-management-session.jpg" alt="A Black client and counselor having a supportive conversation" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
      </section>

      <OwnerProfiles compact />

      <section className="section home-insurance">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Accepted Insurance</p>
            <h2>Coverage That Helps Open the Door to Care</h2>
            <p>Stone Oak accepts the plans below. Benefits, authorization, network status, and eligibility are verified before enrollment.</p>
          </div>
          <div className="insurance-grid">
            {insurances.map((insurance) => <Link className="insurance-card" key={insurance.slug} href={`/start/insurance/${insurance.slug}`}><strong>{insurance.name}</strong><small>Start intake with this plan →</small></Link>)}
          </div>
          <div className="centered insurance-action"><Link className="button button-outline" href="/start">View All Intake Options</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="shell process-wrap">
          <div className="section-heading centered"><p className="eyebrow">Getting Started</p><h2>A Simple Path Into Care</h2></div>
          <div className="process-grid">
            {[["Share what you need", "Complete the secure intake form or call our team."], ["Confirm the fit", "We review eligibility, benefits, needs, and service availability."], ["Build the plan", "An assessment guides individualized goals and recommendations."], ["Grow with support", "Care is coordinated, monitored, and adjusted as needs change."]].map(([title, text], index) => (
              <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-preview">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Common Questions</p><h2>Clarity Before Care Begins</h2><p>Starting behavioral-health services can feel like a lot. These answers cover the most common first steps.</p><Link className="text-link" href="/faq">Read All FAQs →</Link></div>
          <div className="accordion-list">
            {faqs.slice(0, 4).map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-heading split-heading"><div><p className="eyebrow">Helpful Resources</p><h2>Guidance for the Next Step</h2></div><Link className="text-link" href="/blog">View the Behavioral Health Blog</Link></div>
          <div className="blog-grid home-blog-grid">
            {posts.slice(0, 2).map((post) => <article className="blog-card" key={post.slug}><p className="eyebrow small">{post.category}</p><h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2><p>{post.description}</p><Link className="text-link" href={`/blog/${post.slug}`}>Read Article</Link></article>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
