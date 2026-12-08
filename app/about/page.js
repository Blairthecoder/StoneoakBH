import Image from "next/image";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import OwnerProfiles from "@/components/OwnerProfiles";
import PracticeCredentials from "@/components/PracticeCredentials";
import { site } from "@/lib/site";

export const metadata = {
  title: "About Our Behavioral Health Team",
  description: "Learn about Stone Oak Behavioral Health’s mission, Houston-based team, and telehealth care for individuals and families across Texas.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Stone Oak" title="Care Built on Purpose, Structure, and Compassion" intro="We help individuals and families build the skills, stability, and support systems that make progress sustainable." />
      <section className="section">
        <div className="shell image-copy-grid reverse">
          <div><p className="eyebrow">Our Story</p><h2>Planting the Seeds of Lasting Stability</h2><p className="lede-small">Stone Oak was founded on a simple belief: people grow stronger when clinical guidance is paired with consistency, dignity, and care that reaches into everyday life.</p><p>Our work extends beyond a single appointment. We collaborate with families, caregivers, schools, healthcare professionals, and community resources to build a practical foundation for growth.</p></div>
          <Image className="rounded-image" src="/images/counseling-session.jpg" alt="A Black woman speaking with a counselor during a therapy session" width={1024} height={1024} sizes="(max-width: 860px) 100vw, 46vw" />
        </div>
      </section>
      <PracticeCredentials detailed />
      <div id="owners"><OwnerProfiles /></div>
      <section className="section soft-section">
        <div className="shell values-grid">
          <article><p className="eyebrow small">Our Mission</p><h2>Support That Strengthens Daily Life</h2><p>To provide structured, compassionate behavioral-health services that help individuals and families pursue emotional stability, personal growth, and greater independence.</p></article>
          <article><p className="eyebrow small">Our Vision</p><h2>Stronger People. Stronger Communities.</h2><p>To build a trusted foundation of care where individuals and families grow with confidence, resilience, and lasting connection to support.</p></article>
        </div>
      </section>
      <section className="section">
        <div className="shell"><div className="section-heading centered"><p className="eyebrow">What Guides Us</p><h2>Values Families Can Feel</h2></div><div className="principles-grid">{[["Purpose", "Every recommendation and service should have a clear reason and meaningful goal."], ["Family Partnership", "Care works best when families are informed, heard, and involved."], ["Consistency", "Trust grows through reliable communication and steady follow-through."], ["Dignity", "Every person deserves support that recognizes strengths, culture, and choice."]].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>
      <section className="section soft-section">
        <div className="shell trust-contact">
          <div><p className="eyebrow">Contact Information</p><h2>Based in Houston. Serving Texas by Telehealth.</h2><p>Stone Oak provides services by secure telehealth only; in-person appointments are not available. Connect with us for questions about services, insurance, eligibility, or intake.</p></div>
          <address>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
            <span>Houston, Texas</span>
            <span>Monday–Friday, 9 AM–5 PM</span>
          </address>
        </div>
      </section>
      <CTA />
    </>
  );
}
