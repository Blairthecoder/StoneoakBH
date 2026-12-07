import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import SecureIntakeForm from "@/components/SecureIntakeForm";
import { services } from "@/lib/site";

export function generateStaticParams() { return services.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return service ? { title: `${service.title} Intake`, description: `Begin secure intake for ${service.title} with Stone Oak Behavioral Health.`, alternates: { canonical: `/start/service/${slug}` } } : {};
}

export default async function ServiceIntakePage({ params }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return <><PageHero eyebrow="Service Intake" title={`${service.title} Intake`} intro={service.short} /><section className="section"><div className="shell intake-form-layout"><div><p className="eyebrow">Your Selected Service</p><h2>{service.title}</h2><p>{service.intro}</p><ul className="check-list">{service.bullets.map((item) => <li key={item}>{item}</li>)}</ul></div><SecureIntakeForm fixedService={service} /></div></section></>;
}
