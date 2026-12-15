import { pages } from "@/lib/pages";
import { therapyApproaches } from "@/lib/approaches";
import Image from "next/image";
import Link from "next/link";
import CTA from "@/components/CTA";
import OwnerProfiles from "@/components/OwnerProfiles";
import CarePath from "@/components/CarePath";
import ProofStrip from "@/components/ProofStrip";
import FactsStrip from "@/components/FactsStrip";
import CounselingCards from "@/components/CounselingCards";
import CommunityArea from "@/components/CommunityArea";
import { BenefitsRow } from "@/components/OnlineBenefits";
import ApproachExplorer from "@/components/ApproachExplorer";
import FaqList from "@/components/FaqList";
import { faqs, faithStatement, photos, programs, services, site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const counseling = services.filter((s) => s.program === "counseling");
const community = services.filter((s) => s.program === "community");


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
        { icon: "shield", title: "Aetna, Cigna, BCBS", text: "Benefits verified for you" },
        { icon: "sprout", title: "All Ages", text: "Children, teens, and adults" },
      ]} />

      <section className="section care-path-section" id="care-path">
        <div className="shell">
          <CarePath />
          <div className="cp-flow">
            <h3>Simple Steps to Get Started</h3>
            <ol>
              {[["Reach out", "Ask about counseling online or call our team. Ask about a free consultation."], ["Insurance check", "We verify your benefits before your first session, or talk through other payment options."], ["Clinician match", "You are matched with a clinician based on needs, availability, and expertise."], ["Start online", "Meet by secure video from home and set goals together."]].map(([title, text]) => (
                <li key={title}><strong>{title}</strong><span>{text}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ProofStrip />

      <section className="section services-editorial">
        <div className="shell">
          <div className="section-heading centered editorial-heading">
            <p className="eyebrow">Online counseling</p>
            <span className="eyebrow-rule centered-rule" aria-hidden="true" />
            <h2>Counseling by Secure Video, Anywhere in Texas</h2>
            <p>{programs.counseling.delivery}.</p>
          </div>
          <CounselingCards services={counseling} />
          <BenefitsRow />
          <div className="centered service-action"><Link className="button button-outline" href="/telehealth">How Online Counseling Works</Link></div>
        </div>
      </section>

      <section className="section ca-section">
        <div className="shell">
          <CommunityArea services={community} delivery={programs.community.delivery} />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Therapy approaches</p><h2>Methods Matched to Your Goals</h2><p>Our clinicians use established, research-supported approaches. Counseling is available in English and Spanish.</p></div>
          <ApproachExplorer approaches={therapyApproaches} />
          <div className="centered service-action"><Link className="button button-outline" href="/therapy-approaches">Explore Therapy Approaches</Link></div>
        </div>
      </section>

      <section className="values-leaders">
      <div className="approach-split">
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
      </div>

      <OwnerProfiles compact embedded />
      </section>

      <section className="section faq-preview">
        <div className="shell faq-grid">
          <div><p className="eyebrow">Common Questions</p><h2>Clarity Before Care Begins</h2><p>Starting counseling can bring questions. These answers cover the most common first steps.</p><Link className="text-link" href="/faq">Read All FAQs</Link>
            <div className="faq-area">
              <h3>Rooted in Houston, Counseling Across Texas</h3>
              <p>StoneOak is based in Houston and serves Greater Houston, including Humble, Spring, Katy, and surrounding areas. Online counseling is available to clients located anywhere in Texas.</p>
              <Link className="text-link" href="/service-area">See our service area</Link>
            </div>
            <ul className="faq-links">
              <li><Link className="inline-link" href="/faq#myths">Common myths about counseling</Link></li>
              <li><Link className="inline-link" href="/blog/does-online-therapy-work">Does online therapy work?</Link></li>
              <li><Link className="inline-link" href="/blog/how-much-does-therapy-cost">How much does therapy cost?</Link></li>
              <li><Link className="inline-link" href="/blog/how-to-find-the-right-therapist">How to find the right therapist</Link></li>
              <li><Link className="inline-link" href="/blog">All resources</Link></li>
            </ul></div>
          <FaqList items={faqs.slice(0, 5)} />
        </div>
      </section>

      <CTA />
    </>
  );
}
