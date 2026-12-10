import Link from "next/link";

export default function RelatedPosts({ posts, eyebrow = "Related Resources", title, intro }) {
  if (!posts?.length) return null;
  // Full rows only: avoid a single orphan card on the last row.
  const shown = posts.length > 3 ? posts.slice(0, Math.floor(posts.length / 3) * 3) : posts;
  return (
    <section className="section related-posts">
      <div className="shell">
        <div className="section-heading split-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{intro && <p>{intro}</p>}</div><Link className="text-link" href="/blog">All Resources</Link></div>
        <div className="related-grid">
          {shown.map((post) => (
            <article className="blog-card compact" key={post.slug}>
              <p className="eyebrow small">{post.category}</p>
              <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.description}</p>
              <Link className="text-link" href={`/blog/${post.slug}`} aria-label={`Read: ${post.title}`}>Read Article</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
