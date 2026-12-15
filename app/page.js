import { pages } from "@/lib/pages";
import { therapyApproaches } from "@/lib/approaches";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import OwnerProfiles from "@/components/OwnerProfiles";
import CarePath from "@/components/CarePath";
import ProofStrip from "@/components/ProofStrip";
import FactsStrip from "@/components/FactsStrip";
import FaqList from "@/components/FaqList";
import { faqs, faithStatement, insurances, myths, photos, programs, services, site } from "@/lib/site";
import { posts } from "@/lib/blog";

export const metadata = { alternates: { canonical: "/" } };

const counseling = services.filter((s) => s.program === "counseling");
const community = services.filter((s) => s.program === "community");
const counselingPlans = insurances.filter((i) => i.scope === "counseling");


export default function Home() {
  return (
    <>
      <section className="editorial-hero">
        <Image className="editorial-hero-image" src={photos.homeHero.image} alt={photos.homeHero.alt} fill priority sizes="100vw" />
        <div className="editorial-hero-overlay" />
        <div className="shell editorial-hero-inner">
          <div className="editorial-hero-copy">
            <p className="eyebrow">{pages.home.eyebrow}</p>
            <span className="eyebrow-rule" aria-hidden="true" />
            <h1>{pages.home.title}</h1>
            <p className="lede">{pages.home.intro}</p>
            <div className="button-row">
              <Link className="button button-square" href="/telehealth#request">Ask about counseling</Link>
              <Link className="button button-square button-ghost-light" href="#care-path">Find your care path</Link>
            </div>
            <p className="hero-tool-link">Prefer to talk? <a href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a></p>
          </div>
        </div>
      </section>

      <FactsStrip facts={[
        { icon: "video", title: "Online Counseling", text: "Secure video from anywhere in Texas" },
        { icon: "clock", title: "No Wait List", text: "Free consultation to get started" },
        { icon: "shield", title: "Aetna, Cigna, BCBS", text: "Benefits verified for you", logos: counselingPlans.filter((i) => i.logo).map((i) => ({ name: i.name, src: i.logo })) },
        { icon: "sprout", title: "All Ages", text: "Children, teens, and adults" },
      ]} />

      <section className="section care-path-section" id="care-path">
        <div className="shell"><CarePath /></div>
      </section>

      <ProofStrip />

      <section className="intro-band" aria-labelledby="first-step">
        <div className="shell">
          <div className="band-top">
            <h2 id="first-step">Making the First Step Easier</h2>
            <p>Houston-based online counseling for children, teens, and adults anywhere in Texas. Every client is matched with a clinician based on needs, availability, and expertise.</p>
          </div>
          <ul className="band-points">
            <li>
              <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle cx="16" cy="10" r="5" /><path d="M6 28c0-6 4.5-10 10-10s10 4 10 10" /></svg>
              <h3>Support for adults</h3>
              <p>Anxiety, stress, life changes, and relationships.</p>
            </li>
            <li>
              <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle cx="12" cy="9" r="4.5" /><path d="M3 28c0-5.5 4-9 9-9s9 3.5 9 9" /><circle cx="24" cy="15" r="3.2" /><path d="M19 28c0-3.6 2.2-6 5-6s5 2.4 5 6" /></svg>
              <h3>Care for children and teens</h3>
              <p>Parents stay involved.</p>
            </li>
            <li>
              <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M4 7h15v10H10l-4 4v-4H4z" /><path d="M22 12h6v10h-2v4l-4-4h-8v-3" /></svg>
              <h3>Clear next steps</h3>
              <p>You know who will follow up and what happens next.</p>
            </li>
          </ul>
          <p className="band-tag">{site.tagline}</p>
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
                                <p className="eyebrow small">{service.eyebrow}</p>
                <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.short}</p>
                <Link className="card-link" href={`/services/${service.slug}`}>Explore {service.title}</Link>
              </article>
            ))}
          </div>
          <div className="section-heading centered editorial-heading program-sub">
            <p className="eyebrow">Community services</p>
            <h2>Medicaid Community Services in Greater Houston</h2>
            <p>{programs.community.delivery}, for eligible individuals. Community services have a separate eligibility process. Ask about eligibility and availability.</p>
          </div>
          <div className="service-grid three">
            {community.map((service) => (
              <article className="service-card" key={service.slug}>
                <p className="eyebrow small">{service.eyebrow}</p>
                <h3><Link href={`/services/${service.slug}`}>{service.title}</Link></h3>
                <p>{service.short}</p>
                <Link className="card-link" href={`/services/${service.slug}`}>Learn more<span className="visually-hidden"> about {service.title}</span></Link>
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

      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Therapy approaches</p><h2>Methods Matched to Your Goals</h2><p>Our clinicians use established, research-supported approaches. Counseling is available in English and Spanish.</p></div>
          <div className="principles-grid five">
            {therapyApproaches.map((a) => <article key={a.slug}><h3>{a.short}</h3><p>{a.summary}</p></article>)}
          </div>
          <div className="centered service-action"><Link className="button button-outline" href="/therapy-approaches">Explore Therapy Approaches</Link></div>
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
          <Image src={photos.homeStory.image} alt={photos.homeStory.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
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
            {counselingPlans.map((insurance) => <Link className="insurance-card" key={insurance.slug} href={`/start/insurance/${insurance.slug}`}><span>Counseling</span>{insurance.logo ? <img className="insurance-logo" src={insurance.logo} alt={insurance.name} /> : <strong>{insurance.name}</strong>}<small>Start With This Plan</small></Link>)}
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
            <p>StoneOak is based in Houston and serves Greater Houston, including Humble, Spring, Katy, and surrounding areas. Online counseling is available to clients located anywhere in Texas.</p>
            <Link className="button button-outline" href="/service-area">See Our Service Area</Link>
          </div>
        </div>
      </section>

      <section className="section faq-preview">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Common Questions</p><h2>Clarity Before Care Begins</h2><p>Starting counseling can bring questions. These answers cover the most common first steps.</p><Link className="text-link" href="/faq">Read All FAQs</Link></div>
          <FaqList items={faqs.slice(0, 5)} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading split-heading"><div><p className="eyebrow">Helpful Resources</p><h2>Guidance for the Next Step</h2></div><Link className="text-link" href="/blog">View All Resources</Link></div>
          <div className="blog-grid home-blog-grid">
            {["does-online-therapy-work", "how-much-does-therapy-cost", "how-to-find-the-right-therapist"].map((slug) => posts.find((p) => p.slug === slug)).filter(Boolean).map((post) => <article className="blog-card" key={post.slug}><p className="eyebrow small">{post.category}</p><h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3><p>{post.description}</p><Link className="text-link" href={`/blog/${post.slug}`}>Read article<span className="visually-hidden">: {post.title}</span></Link></article>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
