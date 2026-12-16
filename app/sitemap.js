import { clinicians, services, site } from "@/lib/site";
import { posts } from "@/lib/blog";

export default function sitemap() {
  const now = new Date();
  const core = [["", 1, "weekly"], ["/services", 0.9, "monthly"], ["/telehealth", 0.9, "monthly"], ["/community-services", 0.85, "monthly"], ["/therapy-approaches", 0.85, "monthly"], ["/insurance", 0.85, "monthly"], ["/find-care", 0.8, "monthly"], ["/service-area", 0.8, "monthly"], ["/about", 0.7, "monthly"], ["/faq", 0.7, "monthly"], ["/contact", 0.7, "monthly"], ["/start", 0.7, "monthly"], ["/refer-a-client", 0.6, "monthly"], ["/blog", 0.6, "weekly"], ["/privacy", 0.2, "yearly"], ["/terms", 0.2, "yearly"], ["/disclaimer", 0.2, "yearly"], ["/image-credits", 0.1, "yearly"]];
  // /clinicians joins the sitemap once real profiles exist (it is noindexed while empty).
  if (clinicians.length) core.push(["/clinicians", 0.7, "monthly"]);
  const pages = core.map(([path, priority, changeFrequency]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority }));
  const servicePages = services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.9 }));
  const blogPages = posts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: new Date(`${post.date}T00:00:00Z`), changeFrequency: "monthly", priority: 0.6 }));
  // /start/service/* and /start/insurance/* are thin intake funnels: canonical but not listed, to keep crawl focus on service pages.
  return [...pages, ...servicePages, ...blogPages];
}
