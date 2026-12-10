import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import OwnerProfiles from "@/components/OwnerProfiles";
import FaqList from "@/components/FaqList";
import { faqs, faithStatement, insurances, myths, programs, services, site } from "@/lib/site";
import { posts } from "@/lib/blog";

export const metadata = { alternates: { canonical: "/" } };

const counseling = services.filter((s) => s.program === "counseling");
const community = services.filter((s) => s.program === "community");
const counselingPlans = insurances.filter((i) => i.scope === "counseling");

const whoWeServe = [
  ["Adults", "Adults working through anxiety, stress, life changes, relationships, or past experiences, meeting online from home."],
  ["Children & Teens", "Children and teens facing emotional or behavioral challenges, with parents and caregivers involved as appropriate."],
  ["Parents & Caregivers", "Families looking for guidance, structure, and a clear next step for a child or teen."],
  ["Medicaid-Eligible Individuals", "Adults and families who may qualify for community services such as case management and skills development."],
];

export default function Home() {
  return (
    <>
      <section className="editorial-hero">
        <Image className="editorial-hero-image" src="/images/hero-counseling.jpg" alt="" fill priority sizes="100vw" />
        <div className="editorial-hero-overlay" />
        <div className="shell editorial-hero-inner">
          <div className="editorial-hero-copy">
            <p className="eyebrow">Houston-Based · Online Counseling Anywhere in Texas</p>
            <span className="eyebrow-rule" aria-hidden="true" />
            <h1>Online Counseling for Children, Teens &amp; Adults in Houston and Across Texas</h1>
            <p className="lede">Meet a StoneOak clinician by secure video from home. No commute, no waiting room, and no wait list. Aetna, Cigna, and Blue Cross Blue Shield of Texas accepted, with a free consultation to help you get started.</p>
            <div className="button-row">
              <Link className="button button-square" href="/contact">Ask About Counseling</Link>
              <Link className="button button-square button-ghost-light" href="/community-services">Explore Community Services</Link>
            </div>
            <p className="hero-tool-link"><Link href="/find-care">Not sure where to start? Find the right support in 1 minute →</Link> <a href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a></p>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Highlights">
        <div className="shell trust-strip-grid">
          <p><strong>Online Counseling</strong><span>Secure video from anywhere in Texas</span></p>
          <p><strong>No Wait List</strong><span>Free consultation to get started</span></p>
          <p><strong>Aetna · Cigna · BCBS</strong><span>Benefits verified for you</span></p>
          <p><strong>All Ages</strong><span>Children, teens, and adults</span></p>
        </div>
      </section>

      <section className="intro-band">
        <div className="shell band-grid">
          <p className="eyebrow">{site.tagline}</p>
          <h2>Making the First Step Easier</h2>
          <div>
            <p>StoneOak Behavioral Health is a Houston-based practice offering online counseling for children, teens, and adults located anywhere in Texas. Our care is evidence-based, trauma-informed, person-centered, and holistic, and every client is matched with a clinician based on needs, availability, and expertise.</p>
            <ul className="check-list">
              <li>Support for anxiety, stress, life changes, and relationships</li>
              <li>Counseling for children and teens with parents involved</li>
              <li>Clear communication about who will follow up and what happens next</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section services-editorial">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Online counseling</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Counseling by Secure Video, Anywhere in Texas</h2>
            <p>{programs.counseling.delivery}. Accepting {programs.counseling.coverage}.</p>
          </div>
          <div className="service-grid two">
            {counseling.map((service, index) => (
              <article className="service-card" key={service.slug}>
                <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                <p className="eyebrow small">{service.eyebrow}</p>
                <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.short}</p>
                <Link className="card-link" href={`/services/${service.slug}`}>Explore {service.title} →</Link>
              </article>
            ))}
          </div>
          <div className="section-heading centered editorial-heading program-sub">
            <p className="eyebrow">Community services · Opening soon</p>
            <h2>Medicaid Community Services in Greater Houston</h2>
            <p>{programs.community.delivery}, for eligible individuals. Community services have a separate eligibility process. Ask about eligibility and availability.</p>
          </div>
          <div className="service-grid three">
            {community.map((service) => (
              <article className="service-card" key={service.slug}>
                <p className="eyebrow small">{service.eyebrow}</p>
                <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.short}</p>
                <Link className="card-link" href={`/services/${service.slug}`}>Learn More →</Link>
              </article>
            ))}
          </div>
          <div className="centered service-action"><Link className="button button-outline" href="/community-services">Explore Community Services</Link></div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Why online counseling</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Care That Comes to You</h2>
            <p>StoneOak counseling happens by secure video, so getting support fits into real life.</p>
          </div>
          <div className="benefit-grid">
            {[["No Commute or Waiting Room", "Join from home, so there is no traffic, parking, or time lost getting to an office."],
              ["Scheduling That Fits", "Easier to fit sessions around school, work, and caregiving without taking a full day off."],
              ["Comfort and Privacy", "Meet from a familiar, private space where children and adults often feel more at ease."],
              ["Parents Stay Involved", "Parents and caregivers can join check-ins from home, or from different locations, so everyone stays informed."],
              ["No Wait List", "We currently have no wait list. Ask about a free consultation to get started."],
              ["Statewide Access", "Houston-based team offering online counseling to clients located anywhere in Texas."]].map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}
          </div>
          <div className="centered service-action"><Link className="button" href="/telehealth">How Online Counseling Works</Link></div>
        </div>
      </section>

      <section className="section quiz-promo">
        <div className="shell quiz-promo-card">
          <div>
            <p className="eyebrow light">Interactive guide</p>
            <h2>Not Sure Where to Start?</h2>
            <p>Answer a few quick questions and get a suggested starting point, with no names or health details required.</p>
          </div>
          <Link className="button button-light" href="/find-care">Find the Right Support</Link>
        </div>
      </section>

      <section className="approach-split">
        <div className="approach-copy">
          <div className="approach-copy-inner">
            <p className="eyebrow">The StoneOak Difference</p>
            <span className="eyebrow-rule" aria-hidden="true" />
            <h2>Care Rooted in Values</h2>
            <p className="lede-small">Like an oak, lasting growth starts with strong roots: trusted relationships, practical skills, and consistent support. {faithStatement}</p>
            <div className="approach-points">
              <p><strong>Evidence-based and trauma-informed</strong><span>Person-centered, holistic care, with clients matched to a clinician based on needs, availability, and expertise.</span></p>
              <p><strong>Privacy &amp; professional standards</strong><span>We follow HIPAA-compliant practices to protect the privacy and security of client information.</span></p>
              <p><strong>Connected to real life</strong><span>Online sessions from home keep counseling practical and connected to the routines where challenges and progress happen.</span></p>
            </div>
            <Link className="button button-square button-outline" href="/about">Our Story</Link>
          </div>
        </div>
        <div className="approach-image">
          <Image src="/images/case-management-session.jpg" alt="A client and StoneOak counselor having a supportive conversation" fill sizes="(max-width: 760px) 100vw, 50vw" />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Who we serve</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Who We Serve</h2>
            <p>StoneOak serves children, teens, and adults. Counseling is available online anywhere in Texas, and community services are for eligible individuals in Greater Houston.</p>
          </div>
          <div className="principles-grid">{whoWeServe.map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Myths vs. facts</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Common Myths About Counseling</h2>
          </div>
          <div className="benefit-grid myth-grid">{myths.map(([m, f]) => <article key={m}><h3>{m}</h3><p><strong>Fact:</strong> {f}</p></article>)}</div>
        </div>
      </section>

      <OwnerProfiles compact />

      <section className="section home-insurance">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Insurance</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Insurance for Online Counseling</h2>
            <p>Counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Ask about additional payment options. Medicaid applies to community services through a separate eligibility process.</p>
          </div>
          <div className="insurance-grid">
            {counselingPlans.map((insurance) => <Link className="insurance-card" key={insurance.slug} href={`/start/insurance/${insurance.slug}`}><span>Counseling</span><strong>{insurance.name}</strong><small>Start With This Plan →</small></Link>)}
          </div>
          <div className="centered insurance-action"><Link className="button button-square" href="/insurance#verify">Verify My Insurance</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="shell process-wrap">
          <div className="section-heading centered"><p className="eyebrow">Getting Started</p><h2>Simple Steps to Get Started</h2></div>
          <div className="process-grid">
            {[["Reach Out", "Ask about counseling online or call our team. Ask about a free consultation."], ["Insurance Check", "We verify your benefits for Aetna, Cigna, or BCBS of Texas, or discuss other payment options."], ["Clinician Match", "You are matched with a clinician based on needs, availability, and expertise."], ["Start Online", "Meet by secure video from home and set goals together."]].map(([title, text], index) => (
              <article key={title}><span>{index + 1}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft-section">
        <div className="shell two-column">
          <div><p className="eyebrow">Service Area</p><h2>Rooted in Houston, Counseling Across Texas</h2></div>
          <div>
            <p>StoneOak is based in Houston and serves Greater Houston, including Humble, Spring, Katy, and Manvel. Online counseling is available to clients located anywhere in Texas.</p>
            <Link className="button button-outline" href="/service-area">See Our Service Area</Link>
          </div>
        </div>
      </section>

      <section className="section faq-preview">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Common Questions</p><h2>Clarity Before Care Begins</h2><p>Starting counseling can bring questions. These answers cover the most common first steps.</p><Link className="text-link" href="/faq">Read All FAQs →</Link></div>
          <FaqList items={faqs.slice(0, 5)} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading split-heading"><div><p className="eyebrow">Helpful Resources</p><h2>Guidance for the Next Step</h2></div><Link className="text-link" href="/blog">View All Resources</Link></div>
          <div className="blog-grid home-blog-grid">
            {["does-online-therapy-work", "how-much-does-therapy-cost", "how-to-find-the-right-therapist"].map((slug) => posts.find((p) => p.slug === slug)).filter(Boolean).map((post) => <article className="blog-card" key={post.slug}><p className="eyebrow small">{post.category}</p><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.description}</p><Link className="text-link" href={`/blog/${post.slug}`}>Read Article</Link></article>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
