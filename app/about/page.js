import PracticeCredentials from "@/components/PracticeCredentials";
import Image from "next/image";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import OwnerProfiles from "@/components/OwnerProfiles";
import LiteYouTube from "@/components/LiteYouTube";
import { approach, faithStatement, mission, ownersStory, site, values } from "@/lib/site";

export const metadata = {
  title: "About Us: Owners, Mission & Values",
  description: "Meet Tamar Batton, PMHNP, and Darius Batton, founders of StoneOak Behavioral Health in Houston. Our mission, faith-informed values, and approach to care.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[["About", "/about"]]} />
      <PageHero eyebrow="About StoneOak" title="Sow the Seed. Cultivate Hope." intro="A Houston-based practice offering online counseling for children, teens, and adults across Texas, and community services for eligible individuals in Greater Houston."  actions={[["Ask about counseling", "/telehealth#request"], ["Meet our founders", "#owners"]]} phone />
      <section className="section">
        <div className="shell image-copy-grid reverse">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2>Planting the Seeds of Lasting Stability</h2>
            <p className="lede-small">{mission}</p>
            <p>StoneOak was founded to make the first step easier for people who know something needs to change but are not sure where to start. We believe in nurturing growth over time, much like a seed developing into a strong and stable oak tree. Through guidance, structure, and compassionate care, we help individuals overcome challenges and build a foundation for a healthier future. Our story is rooted in service, driven by impact, and focused on strengthening generations to come.</p>
            <p>We believe every individual can grow stronger with the right support, guidance, and environment. From early intervention to ongoing support, we help each client build a strong foundation.</p>
          </div>
          <Image className="rounded-image" src="/images/about-care.jpg" alt="A StoneOak professional supporting a family" width={1024} height={1200} sizes="(max-width: 860px) 100vw, 46vw" />
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell two-column">
          <div><p className="eyebrow">Watch</p><h2>Get to Know StoneOak</h2><p>Hear how our team supports people across Houston and Texas.</p></div>
          <LiteYouTube id={site.videoId} title="About StoneOak Behavioral Health" />
        </div>
      </section>
      <PracticeCredentials detailed />
      <div id="owners"><OwnerProfiles /></div>
      <section className="section">
        <div className="shell narrow centered"><p className="eyebrow">Our Story &amp; Calling</p><h2>From Louisiana Roots to the Heart of Houston</h2><p className="lede-small">{ownersStory}</p></div>
      </section>
      <section className="section soft-section">
        <div className="shell values-grid">
          <article><p className="eyebrow small">Our Mission</p><h2>Making the First Step Easier</h2><p>{mission}</p></article>
          <article><p className="eyebrow small">Faith &amp; Values</p><h2>Faith-Informed, Open to All</h2><p>{faithStatement}</p></article>
        </div>
      </section>
      <section className="section" id="values">
        <div className="shell"><div className="section-heading centered"><p className="eyebrow">Our Values</p><h2>The Principles That Guide Us</h2><p>Our work is anchored in a commitment to excellence, integrity, and the long-term well-being of the families we serve.</p></div><div className="principles-grid five">{values.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>
      <section className="section soft-section">
        <div className="shell"><div className="section-heading centered"><p className="eyebrow">Our Approach</p><h2>How We Care for Clients</h2><p>Each client is matched with a clinician based on needs, clinician availability, and expertise.</p></div><div className="principles-grid">{approach.map((t) => <article key={t}><h3>{t}</h3></article>)}</div></div>
      </section>
      <section className="section">
        <div className="shell trust-contact">
          <div><p className="eyebrow">Contact Information</p><h2>A Houston-Based Team</h2><p>Questions about counseling, community services, insurance, or referrals? {site.responseTime}</p></div>
          <address>
            <a href={site.phoneHref} data-track="click-to-call">{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>Houston, Texas</span>
            <span>{site.hours}</span>
          </address>
        </div>
      </section>
      <CTA />
    </>
  );
}
