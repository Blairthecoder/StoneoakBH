import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SecureIntakeForm from "@/components/SecureIntakeForm";
import { insurances } from "@/lib/site";

export function generateStaticParams() { return insurances.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const insurance = insurances.find((item) => item.slug === slug);
  return insurance ? { title: `${insurance.name} Intake`, description: `Choose a StoneOak ${insurance.scope === "counseling" ? "counseling" : "community"} service and continue to secure intake using ${insurance.name}.`, alternates: { canonical: `/start/insurance/${slug}` } } : {};
}

export default async function InsuranceIntakePage({ params }) {
  const { slug } = await params;
  const insurance = insurances.find((item) => item.slug === slug);
  if (!insurance) notFound();
  return <><PageHero eyebrow="Insurance Intake" title={`${insurance.name} Intake`} intro={`Choose the StoneOak service you are interested in, then continue to the secure intake form. Our team will verify ${insurance.name} benefits and eligibility.`} /><section className="section"><div className="shell intake-form-layout"><div><p className="eyebrow">Your Selected Plan</p><h2>{insurance.name}</h2><p>{insurance.scope === "counseling" ? "StoneOak accepts this plan for online counseling, subject to benefit verification and availability." : "Community services work with Texas Medicaid and managed care plans through a separate eligibility process."}</p><p className="note">Do not enter a member ID, date of birth, diagnosis, medication, or other health information on this page.</p></div><SecureIntakeForm fixedInsurance={insurance} /></div></section></>;
}
