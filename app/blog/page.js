import { pages } from "@/lib/pages";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import { clusterLabels, posts, postsForService, postsForTopic } from "@/lib/blog";
import { services, site } from "@/lib/site";

export const metadata = {
  title: "Counseling & Mental Health Resources for Texas",
  description: "Answers to common questions: does online therapy work, how much therapy costs, finding the right therapist, anxiety, teens, and Medicaid community services.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const clusters = [
    { id: "telehealth", label: clusterLabels.telehealth, pillar: "/telehealth", pillarLabel: "Online Counseling", items: postsForTopic("telehealth") },
    ...services.map((s) => ({ id: s.slug, label: clusterLabels[s.slug], pillar: `/services/${s.slug}`, pillarLabel: s.title, items: postsForService(s.slug) })),
    { id: "insurance", label: clusterLabels.insurance, pillar: "/insurance", pillarLabel: "Insurance", items: postsForTopic("insurance") },
    // Catch-all so a new post without a service or topic still appears here.
    { id: "more", label: "More Resources", pillar: "/services", pillarLabel: "Our Services", items: posts.filter((p) => !p.service && !["telehealth", "insurance"].includes(p.topic)) },
  ].filter((c) => c.items.length);
  const listSchema = { "@context": "https://schema.org", "@type": "CollectionPage", name: "StoneOak Behavioral Health Resources", url: `${site.url}/blog`, hasPart: posts.map((p) => ({ "@type": "Article", headline: p.title, url: `${site.url}/blog/${p.slug}` })) };
  return (
    <>
      <Breadcrumbs items={[["Resources", "/blog"]]} />
      <PageHero eyebrow={pages.blog.eyebrow} title={pages.blog.title} intro={pages.blog.intro}  actions={[["Ask about counseling", "/telehealth#request"]]} phone />
      <nav className="shell cluster-nav" aria-label="Resource topics">
        {clusters.map((c) => <a key={c.id} href={`#${c.id}`}>{c.label}</a>)}
      </nav>
      {clusters.map((c, idx) => (
        <section className={`section cluster-section${idx % 2 ? " soft-section" : ""}`} id={c.id} key={c.id}>
          <div className="shell">
            <div className="section-heading split-heading">
              <div><p className="eyebrow">{c.label}</p><h2>{c.label} Guides</h2></div>
              <Link className="text-link" href={c.pillar}>Explore {c.pillarLabel}</Link>
            </div>
            <div className="related-grid">
              {c.items.map((post) => (
                <article className="blog-card compact" key={post.slug}>
                  <p className="eyebrow small">{post.readTime}</p>
                  <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p>{post.description}</p>
                  <Link className="text-link" href={`/blog/${post.slug}`} aria-label={`Read: ${post.title}`}>Read Article</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CTA />
      <JsonLd data={listSchema} />
    </>
  );
}
