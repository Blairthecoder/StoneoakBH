import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { formatPostDate, posts } from "@/lib/blog";

export const metadata = {
  title: "Behavioral Health Blog for Houston and Texas",
  description: "Practical guidance about telehealth, counseling, behavioral health services, insurance, and getting started with care in Houston and across Texas.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Stone Oak Resources" title="Behavioral Health Guidance for Texas Families" intro="Clear, practical information about telehealth, services, insurance, and the first steps into behavioral health care." />
      <section className="section">
        <div className="shell blog-grid">
          {posts.map((post) => (
            <article className="blog-card" key={post.slug}>
              <p className="eyebrow small">{post.category}</p>
              <h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2>
              <p>{post.description}</p>
              <div className="post-meta"><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>{post.readTime}</span></div>
              <Link className="text-link" href={`/blog/${post.slug}`}>Read Article</Link>
            </article>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
