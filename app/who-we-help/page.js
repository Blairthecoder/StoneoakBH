import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { audiences } from "@/lib/audiences";

export const metadata = {
  title: "Who We Help",
  description: "Explore telehealth behavioral health support for children, teens, adults, and families located across Texas.",
  alternates: { canonical: "/who-we-help" },
};

export default function WhoWeHelpPage() {
  return (
    <>
      <PageHero eyebrow="Support Across Life Stages" title="Who Stone Oak Helps" intro="Begin with the person or family seeking support. Intake and assessment help determine the appropriate service, professional, and level of care." />
      <section className="section">
        <div className="shell resource-card-grid">
          {audiences.map((audience) => (
            <article className="resource-card" key={audience.slug}>
              <p className="eyebrow small">Texas Telehealth</p>
              <h2><Link href={`/who-we-help/${audience.slug}`}>{audience.navTitle}</Link></h2>
              <p>{audience.intro}</p>
              <Link className="text-link" href={`/who-we-help/${audience.slug}`}>Explore Support →</Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section soft-section">
        <div className="shell two-column"><div><p className="eyebrow">A Thoughtful Starting Point</p><h2>Needs Come Before Program Names</h2></div><div><p>Families do not need to choose a clinical program on their own. Describe the changes, concerns, strengths, and goals you have noticed. Stone Oak reviews telehealth fit, Texas location, service availability, insurance, and authorization before enrollment.</p><p className="note">Stone Oak does not provide in-person or emergency services.</p></div></div>
      </section>
      <CTA />
    </>
  );
}
