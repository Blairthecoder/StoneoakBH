import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { insuranceDetails } from "@/lib/insuranceDetails";

export const metadata = {
  title: "Accepted Insurance",
  description: "Learn how Stone Oak verifies Aetna, Cigna, and Blue Cross Blue Shield behavioral health benefits for secure telehealth services in Texas.",
  alternates: { canonical: "/insurance" },
};

export default function InsurancePage() {
  return (
    <>
      <PageHero eyebrow="Coverage and Benefits" title="Accepted Insurance for Texas Telehealth" intro="Stone Oak accepts Aetna, Cigna, and Blue Cross Blue Shield. Coverage is verified for the specific member, plan, service, and telehealth benefit before enrollment." />
      <section className="section"><div className="shell insurance-content-grid">{insuranceDetails.map((insurance) => <article className="insurance-content-card" key={insurance.slug}><p className="eyebrow small">Accepted Plan</p><h2><Link href={`/insurance/${insurance.slug}`}>{insurance.name}</Link></h2><p>{insurance.intro}</p><Link className="text-link" href={`/insurance/${insurance.slug}`}>Review Verification Steps →</Link></article>)}</div></section>
      <section className="section soft-section"><div className="shell two-column"><div><p className="eyebrow">Important Coverage Information</p><h2>Accepted Does Not Mean Automatically Covered</h2></div><div><p>Benefits, network participation, prior authorization, deductibles, copays, coinsurance, and visit limits vary. Final claim decisions are made by the health plan under the member’s benefits.</p><p>Stone Oak confirms available information before services begin and explains what the member may still need to verify directly with the plan.</p></div></div></section>
      <CTA />
    </>
  );
}
