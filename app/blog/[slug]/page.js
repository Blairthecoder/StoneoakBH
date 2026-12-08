import { notFound } from "next/navigation";
import Link from "next/link";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import { formatPostDate, posts } from "@/lib/blog";
import { site } from "@/lib/site";

export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return {};
  return { title: post.seoTitle, description: post.description, alternates: { canonical: `/blog/${slug}` }, openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, modifiedTime: post.updated } };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    author: { "@type": "Organization", name: site.name, url: site.url },
    reviewedBy: { "@type": "Person", name: post.reviewer, url: `${site.url}/about/tamar-batton` },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    citation: post.sources.map((source) => source.url),
  };

  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }]} />
      <article>
        <header className="article-hero">
          <div className="shell article-shell">
            <p className="eyebrow">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="lede">{post.description}</p>
            <div className="post-meta"><time dateTime={post.updated}>Updated {formatPostDate(post.updated)}</time><span>{post.readTime}</span><span>Reviewed by <Link href="/about/tamar-batton">{post.reviewer}, PMHNP</Link></span></div>
          </div>
        </header>
        <div className="shell article-layout">
          <div className="article-body">
            <p className="article-intro">{post.intro}</p>
            <div className="article-answer"><strong>Direct Answer</strong><p>{post.directAnswer}</p></div>
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            <section className="article-sources" aria-labelledby="article-sources-title">
              <h2 id="article-sources-title">Authoritative Sources</h2>
              <ul>{post.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.label}</a></li>)}</ul>
            </section>
            <div className="medical-note"><strong>General Information Only</strong><p>This article is educational and is not medical advice, diagnosis, treatment, or a substitute for emergency care.</p></div>
          </div>
          <aside className="article-sidebar">
            <p className="eyebrow small">Take the Next Step</p>
            <h2>Talk With Stone Oak</h2>
            <p>Tell us what support you are looking for. We will review service fit, location, insurance, and availability.</p>
            <Link className="button" href="/start">Start Secure Intake</Link>
            <Link className="text-link" href="/services">Explore Services</Link>
          </aside>
        </div>
      </article>
      <CTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  );
}
