import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { concerns } from "@/lib/concerns";

export const metadata = {
  title: "Concerns We Help You Explore",
  description: "Start with the behavioral health concern affecting daily life, including emotional regulation, family conflict, behavior changes, grief, or care coordination.",
  alternates: { canonical: "/support" },
};

export default function SupportHubPage() {
  return (
    <>
      <PageHero eyebrow="Start With What Is Happening" title="Concerns We Help You Explore" intro="You do not need to translate daily-life concerns into a clinical program. Begin with the situation that feels familiar." />
      <section className="section"><div className="shell resource-card-grid">{concerns.map((concern) => <article className="resource-card" key={concern.slug}><p className="eyebrow small">Plain-Language Guidance</p><h2><Link href={`/support/${concern.slug}`}>{concern.title}</Link></h2><p>{concern.summary}</p><Link className="text-link" href={`/support/${concern.slug}`}>Understand the Options →</Link></article>)}</div></section>
      <CTA />
    </>
  );
}
