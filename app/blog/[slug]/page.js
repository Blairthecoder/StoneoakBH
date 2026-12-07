import { notFound } from "next/navigation";
import Link from "next/link";
import CTA from "@/components/CTA";
import { formatPostDate, posts } from "@/lib/blog";
import { site } from "@/lib/site";

export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.description, alternates: { canonical: `/blog/${slug}` }, openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date } };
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
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <article>
        <header className="article-hero">
          <div className="shell article-shell">
            <p className="eyebrow">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="lede">{post.description}</p>
            <div className="post-meta"><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>{post.readTime}</span></div>
          </div>
        </header>
        <div className="shell article-layout">
          <div className="article-body">
            <p className="article-intro">{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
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
