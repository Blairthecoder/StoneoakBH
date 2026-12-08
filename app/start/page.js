import Link from "next/link";
import PageHero from "@/components/PageHero";
import GuidedIntake from "@/components/GuidedIntake";
import { insurances, services } from "@/lib/site";

export const metadata = {
  title: "Start Secure Behavioral Health Intake",
  description: "Choose a behavioral health service or insurance plan and continue to Stone Oak's secure intake form.",
  alternates: { canonical: "/start" },
  robots: { index: false, follow: true },
};

export default function StartPage() {
  return (
    <>
      <PageHero eyebrow="Secure Intake" title="Find the Right Starting Point" intro="Answer a few nonclinical routing questions, review your selections, and continue to Stone Oak’s secure intake form. Nothing entered in this guide is saved." />
      <section className="section guided-intake-section"><div className="shell"><GuidedIntake /></div></section>
      <section className="section intake-hub">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Prefer a Direct Path?</p><h2>Start With a Specific Service</h2><p>Each path includes information about the service before opening the secure intake form.</p></div>
          <div className="intake-link-grid">
            {services.map((service) => <Link className="intake-link-card" key={service.slug} href={`/start/service/${service.slug}`}><span>{service.title}</span><strong>{service.plainTitle}</strong><small>Open This Intake Path →</small></Link>)}
          </div>
        </div>
      </section>
      <section className="section insurance-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Accepted Insurance</p><h2>Begin With Your Health Plan</h2><p>Choose a plan to select a service and continue to secure intake.</p></div>
          <div className="insurance-grid">
            {insurances.map((insurance) => <Link className="insurance-card" key={insurance.slug} href={`/start/insurance/${insurance.slug}`}><span>Accepted Plan</span><strong>{insurance.name}</strong><small>Start Insurance Intake →</small></Link>)}
          </div>
          <p className="coverage-disclaimer">Benefits and network participation can change. Stone Oak verifies coverage, authorization requirements, and eligibility before services begin.</p>
        </div>
      </section>
    </>
  );
}
