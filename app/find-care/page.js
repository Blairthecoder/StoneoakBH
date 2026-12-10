import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CareQuiz from "@/components/CareQuiz";

export const metadata = {
  title: "Find the Right Support: Counseling or Community Services",
  description: "Answer four quick questions to find a starting point: online adult or child & teen counseling, Medicaid community services, or a professional referral.",
  alternates: { canonical: "/find-care" },
};

export default function FindCarePage() {
  return (
    <>
      <Breadcrumbs items={[["Find the Right Support", "/find-care"]]} />
      <PageHero eyebrow="1-Minute Guide" title="Find the Right Support" intro="Answer four quick questions to see a suggested starting point. No names or health details needed. Your answers are not saved." />
      <section className="section"><div className="shell narrow"><CareQuiz /></div></section>
    </>
  );
}
