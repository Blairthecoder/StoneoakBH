import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";
import { owners, site } from "@/lib/site";

export function generateStaticParams() { return owners.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const owner = owners.find((item) => item.slug === slug);
  if (!owner) return {};
  return { title: `${owner.name}, Stone Oak Owner`, description: owner.metaDescription, alternates: { canonical: `/about/${slug}` } };
}

export default async function OwnerPage({ params }) {
  const { slug } = await params;
  const owner = owners.find((item) => item.slug === slug);
  if (!owner) notFound();
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: { "@type": "Person", "@id": `${site.url}/about/${owner.slug}#person`, name: owner.name, jobTitle: owner.role, worksFor: { "@id": `${site.url}/#organization` }, knowsAbout: owner.knowsAbout, description: owner.bio[0] },
  };

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: owner.name, href: `/about/${owner.slug}` }]} />
      <PageHero eyebrow={owner.role} title={owner.name} intro={owner.story} />
      <section className="section"><div className="shell profile-layout"><div><p className="eyebrow">Professional Background</p><h2>Leadership Grounded in Service</h2>{owner.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<h2 className="profile-subheading">Experience and Credentials</h2><ul className="large-check-list">{owner.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul></div><aside className="info-card"><h2>Practice Verification</h2><p><strong>{site.legalName}</strong></p><p>Organization NPI: {site.npi}</p><p>Registered taxonomy: {site.taxonomy}</p><a className="button" href={site.npiRegistryUrl} target="_blank" rel="noreferrer">Verify Organization Record</a><Link className="text-link" href="/contact">Contact the Practice →</Link></aside></div></section>
      <section className="section soft-section"><div className="shell answer-panel"><p className="eyebrow small">Important Credential Context</p><h2>Organization and Professional Verification</h2><p>The federal NPI record verifies Stone Oak as an organization. It does not, by itself, verify an individual professional license. Clients may ask the intake team which professional will deliver a service and how to verify that professional’s credentials before enrollment.</p></div></section>
      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
    </>
  );
}
