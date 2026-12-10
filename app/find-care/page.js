import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CarePath from "@/components/CarePath";

export const metadata = {
  title: "Find Your Care Path: Counseling or Community Services",
  description: "Three quick choices show which StoneOak service fits, whether your insurance is accepted, and what happens next. Adults, parents, and referring professionals.",
  alternates: { canonical: "/find-care" },
};

export default function FindCarePage() {
  return (
    <>
      <Breadcrumbs items={[["Find the Right Support", "/find-care"]]} />
      <PageHero eyebrow="Care path" title="Find the Right Support" intro="See your recommended service, insurance fit, and next steps in under a minute. No names or health details needed." />
      <section className="section"><div className="shell"><CarePath heading="h2" /></div></section>
    </>
  );
}
