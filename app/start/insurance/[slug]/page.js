import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SecureIntakeForm from "@/components/SecureIntakeForm";
import { insurances } from "@/lib/site";

export function generateStaticParams() { return insurances.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const insurance = insurances.find((item) => item.slug === slug);
  return insurance ? { title: `${insurance.name} Behavioral Health Intake`, description: `Choose a Stone Oak behavioral health service and continue to secure intake using ${insurance.name}.`, alternates: { canonical: `/start/insurance/${slug}` }, robots: { index: false, follow: true } } : {};
}

export default async function InsuranceIntakePage({ params }) {
  const { slug } = await params;
  const insurance = insurances.find((item) => item.slug === slug);
  if (!insurance) notFound();
  return <><PageHero eyebrow="Insurance Intake" title={`${insurance.name} Intake`} intro={`Choose the Stone Oak service you are interested in, then continue to the secure intake form. Our team will verify ${insurance.name} benefits and authorization requirements.`} /><section className="section"><div className="shell intake-form-layout"><div><p className="eyebrow">Your Selected Plan</p><h2>{insurance.name}</h2><p>Stone Oak accepts this plan, subject to benefit verification, network status, authorization, clinical fit, and service availability.</p><p className="note">Do not enter a member ID, date of birth, diagnosis, medication, or other health information on this page.</p></div><SecureIntakeForm fixedInsurance={insurance} /></div></section></>;
}
