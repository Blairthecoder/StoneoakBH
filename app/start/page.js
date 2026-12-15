import Link from "next/link";
import PageHero from "@/components/PageHero";
import GuidedIntake from "@/components/GuidedIntake";
import { insurances, services, logoDims } from "@/lib/site";

export const metadata = {
  title: "Start Secure Intake",
  description: "Choose online counseling or a community service, or start with your plan, and continue to StoneOak's secure intake form.",
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  return (
    <>
      <PageHero eyebrow="Secure Intake" title="Choose Your Intake Path" intro="Start with the service you need or the insurance plan you want us to verify. You will enter personal and health information only in StoneOak’s secure intake form." />
      <section className="section intake-hub">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Prefer a Direct Path?</p><h2>Start With a Specific Service</h2><p>Each path includes information about the service before opening the secure intake form.</p></div>
          <div className="intake-link-grid">
            {services.map((service) => <Link className="intake-link-card" key={service.slug} href={`/start/service/${service.slug}`}><span>{service.program === "counseling" ? "Online counseling" : "Community services (Medicaid)"}</span><strong>{service.title}</strong><small>Open This Intake Path</small></Link>)}
          </div>
        </div>
      </section>
      <section className="section insurance-section">
        <div className="shell">
          <div className="section-heading centered"><p className="eyebrow">Accepted Insurance</p><h2>Begin With Your Health Plan</h2><p>Choose a plan to select a service and continue to secure intake.</p></div>
          <div className="insurance-grid">
            {insurances.map((insurance) => <Link className="insurance-card" key={insurance.slug} href={`/start/insurance/${insurance.slug}`}><span>{insurance.scope === "counseling" ? "Counseling" : "Community services"}</span>{insurance.logo ? <img className="insurance-logo" src={insurance.logo} {...logoDims(insurance.logo)} loading="lazy" decoding="async" alt={insurance.name} /> : <strong>{insurance.name}</strong>}<small>Start Insurance Intake</small></Link>)}
          </div>
          <p className="coverage-disclaimer">Benefits and network participation can change. StoneOak verifies coverage and eligibility before services begin. Not listed? Ask about additional payment options.</p>
        </div>
      </section>
    </>
  );
}
