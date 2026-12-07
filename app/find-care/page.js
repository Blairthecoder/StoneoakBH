import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CareQuiz from "@/components/CareQuiz";

export const metadata = {
  title: "Find the Right Behavioral Health Support",
  description: "Answer six quick questions to find a suggested starting point for behavioral health services in Houston: assessments, counseling, skills training, and more.",
  alternates: { canonical: "/find-care" },
};

export default function FindCarePage() {
  return (
    <>
      <Breadcrumbs items={[["Find the Right Support", "/find-care"]]} />
      <PageHero eyebrow="1-Minute Guide" title="Find the Right Support" intro="Answer six quick questions to see a suggested starting point. No names or health details needed. Your answers are not saved." />
      <section className="section"><div className="shell narrow"><CareQuiz /></div></section>
    </>
  );
}
