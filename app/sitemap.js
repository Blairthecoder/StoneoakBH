import { insurances, services, site } from "@/lib/site";
import { posts } from "@/lib/blog";

export default function sitemap() {
  const now = new Date();
  const pages = ["", "/about", "/services", "/blog", "/start", "/refer-a-client", "/faq", "/contact", "/privacy", "/image-credits"].map(path => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly", priority: path === "" ? 1 : 0.7 }));
  const servicePages = services.flatMap(service => [
    { url: `${site.url}/services/${service.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/start/service/${service.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ]);
  const insurancePages = insurances.map(insurance => ({ url: `${site.url}/start/insurance/${insurance.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.6 }));
  const blogPages = posts.map(post => ({ url: `${site.url}/blog/${post.slug}`, lastModified: new Date(`${post.date}T00:00:00Z`), changeFrequency: "monthly", priority: 0.75 }));
  return [...pages, ...servicePages, ...insurancePages, ...blogPages];
}
