import Image from "next/image";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import OwnerProfiles from "@/components/OwnerProfiles";
import LiteYouTube from "@/components/LiteYouTube";
import { ownersStory, site, values } from "@/lib/site";

export const metadata = {
  title: "About Us: Owners, Mission & Values",
  description: "Meet Darius and Tamar Batton, owners of Stone Oak Behavioral Health in Houston. Learn our mission, vision, and values for in-home and community care.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[["About", "/about"]]} />
      <PageHero eyebrow="About Stone Oak" title="Built on Purpose and Compassion" intro="In-home, school, and community behavioral health services for children and families, centered on long-term growth, stability, and meaningful transformation." />
      <section className="section">
        <div className="shell image-copy-grid reverse">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2>Planting the Seeds of Lasting Stability</h2>
            <p className="lede-small">Stone Oak Behavioral Health was founded with a clear vision: to create lasting change in the lives of children and families through support that goes beyond short-term solutions.</p>
            <p>We believe in nurturing growth over time, much like a seed developing into a strong and stable oak tree. Through guidance, structure, and compassionate care, we help individuals overcome challenges and build a foundation for a healthier future. Our story is rooted in service, driven by impact, and focused on strengthening generations to come.</p>
            <p>We believe every individual can grow stronger with the right support, guidance, and environment. From early intervention to ongoing support, we help each client build a strong foundation.</p>
          </div>
          <Image className="rounded-image" src="/images/about-care.jpg" alt="A Stone Oak professional supporting a family" width={1024} height={1200} sizes="(max-width: 860px) 100vw, 46vw" />
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell two-column">
          <div><p className="eyebrow">Watch</p><h2>Get to Know Stone Oak</h2><p>Hear how our team supports children and families across Houston.</p></div>
          <LiteYouTube id={site.videoId} title="About Stone Oak Behavioral Health" />
        </div>
      </section>
      <div id="owners"><OwnerProfiles /></div>
      <section className="section">
        <div className="shell narrow centered"><p className="eyebrow">Our Story &amp; Calling</p><h2>From Louisiana Roots to the Heart of Houston</h2><p className="lede-small">{ownersStory}</p></div>
      </section>
      <section className="section soft-section">
        <div className="shell values-grid">
          <article><p className="eyebrow small">Our Mission</p><h2>Support That Strengthens Daily Life</h2><p>To provide in-home, in-school, and community behavioral health services that support children and families in achieving emotional stability, personal growth, and independence through structured care, guidance, and meaningful long-term support.</p></article>
          <article><p className="eyebrow small">Our Vision</p><h2>Stronger Generations</h2><p>To build a trusted behavioral health foundation where individuals and families grow with confidence, develop resilience, and achieve lasting stability through consistent support, community impact, and purpose-driven care.</p></article>
        </div>
      </section>
      <section className="section" id="values">
        <div className="shell"><div className="section-heading centered"><p className="eyebrow">Our Values</p><h2>The Principles That Guide Us</h2><p>Our work is anchored in a commitment to excellence, integrity, and the long-term well-being of the families we serve.</p></div><div className="principles-grid five">{values.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>
      <section className="section soft-section">
        <div className="shell"><div className="section-heading centered"><p className="eyebrow">Built for Generations</p><h2>The Reason Behind Our Work</h2><p>We don’t just offer immediate care; we build lasting frameworks of support so families can stand tall and strong for generations to come.</p></div><div className="principles-grid three">{[["Resilience", "Equipping families with the tools to navigate life’s complexities with confidence and emotional strength."], ["Stability", "Creating consistent environments where long-term mental health and independence can flourish."], ["Growth", "Fostering personal development that strengthens individual foundations for years to come."]].map(([t, d]) => <article key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></div>
      </section>
      <section className="section">
        <div className="shell trust-contact">
          <div><p className="eyebrow">Contact Information</p><h2>A Local Houston Team</h2><p>Questions about services, Medicaid onboarding, insurance, or intake? We are here to help.</p></div>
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
