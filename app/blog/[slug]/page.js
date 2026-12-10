import { notFound } from "next/navigation";
import Link from "next/link";
import CTA from "@/components/CTA";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import RelatedPosts from "@/components/RelatedPosts";
import RichText, { plainText } from "@/components/RichText";
import { formatPostDate, getPost, posts, relatedPosts } from "@/lib/blog";
import { faqSchema, orgId } from "@/lib/schema";
import { getService, site } from "@/lib/site";

export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date, url: `${site.url}/blog/${slug}` },
  };
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const service = post.service ? getService(post.service) : null;
  const related = relatedPosts(post, 3);
  const url = `${site.url}/blog/${post.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": orgId },
    mainEntityOfPage: url,
    url,
    keywords: post.keyword,
    articleSection: post.category,
    inLanguage: "en-US",
    ...(service ? { about: { "@type": "Service", name: service.title, url: `${site.url}/services/${service.slug}`, provider: { "@id": orgId } } } : {}),
    articleBody: [post.intro, ...post.sections.flatMap((s) => s.paragraphs.map(plainText))].join(" "),
  };

  return (
    <>
      <Breadcrumbs items={[["Resources", "/blog"], [post.title, `/blog/${post.slug}`]]} />
      <article>
        <header className="article-hero">
          <div className="shell article-shell">
            <p className="eyebrow">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="lede">{post.description}</p>
            <div className="post-meta"><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>{post.readTime}</span><span>By the {site.name} team</span></div>
          </div>
        </header>
        <div className="shell article-layout">
          <div className="article-body">
            <p className="article-intro">{post.intro}</p>
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <RichText key={paragraph} text={paragraph} />)}
              </section>
            ))}
            {service && (
              <aside className="service-callout">
                <p className="eyebrow small">Related Service</p>
                <h2><Link href={`/services/${service.slug}`}>{service.program === "counseling" ? `Online ${service.title} in Texas` : `${service.title} in Houston`}</Link></h2>
                <p>{service.short}</p>
                <div className="button-row"><Link className="button" href={`/services/${service.slug}`}>Learn About {service.title}</Link><Link className="text-link" href={service.program === "counseling" ? "/telehealth#request" : "/community-services"}>{service.program === "counseling" ? "Ask About Counseling →" : "Ask About Eligibility →"}</Link></div>
              </aside>
            )}
            {post.topic === "insurance" && (
              <aside className="service-callout">
                <p className="eyebrow small">Check Your Coverage</p>
                <h2><Link href="/insurance">Free Insurance Verification</Link></h2>
                <p>StoneOak counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Ask about additional payment options. Medicaid applies to community services.</p>
                <div className="button-row"><Link className="button" href="/insurance#verify">Verify My Insurance</Link></div>
              </aside>
            )}
            {post.topic === "telehealth" && (
              <aside className="service-callout">
                <p className="eyebrow small">Online Counseling Across Texas</p>
                <h2><Link href="/telehealth">StoneOak Online Counseling</Link></h2>
                <p>Secure video counseling for children, teens, and adults located anywhere in Texas. No wait list, free consultation.</p>
                <div className="button-row"><Link className="button" href="/telehealth#request">Ask About Counseling</Link></div>
              </aside>
            )}
            {post.faqs?.length > 0 && (
              <section className="article-faqs">
                <h2>Frequently Asked Questions</h2>
                <FaqList items={post.faqs} />
              </section>
            )}
            <div className="medical-note"><strong>General Information Only</strong><p>This article is educational and is not medical advice, diagnosis, or treatment. If you or someone else is in immediate danger, call 911. You can also call or text 988.</p></div>
          </div>
          <aside className="article-sidebar">
            <p className="eyebrow small">Take the Next Step</p>
            <h2>Talk With StoneOak</h2>
            <p>Tell us what support you are looking for. Ask about a free consultation. We currently have no wait list for counseling.</p>
            <Link className="button" href="/telehealth#request">Ask About Counseling</Link>
            <Link className="text-link" href="/community-services">Explore Community Services →</Link>
            <a className="text-link" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
            <Link className="text-link" href="/find-care">Find the Right Support →</Link>
          </aside>
        </div>
      </article>
      <RelatedPosts posts={related} title="Keep Reading" />
      <CTA />
      <JsonLd data={schema} />
      {post.faqs?.length > 0 && <JsonLd data={faqSchema(post.faqs)} />}
    </>
  );
}
