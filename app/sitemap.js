import { owners, services, site } from "@/lib/site";
import { posts } from "@/lib/blog";
import { audiences } from "@/lib/audiences";
import { concerns } from "@/lib/concerns";
import { insuranceDetails } from "@/lib/insuranceDetails";

const reviewed = new Date(`${site.lastReviewed}T00:00:00Z`);
const entry = (path, lastModified = reviewed) => ({ url: `${site.url}${path}`, lastModified });

export default function sitemap() {
  const corePages = ["", "/about", "/services", "/who-we-help", "/support", "/insurance", "/blog", "/refer-a-client", "/faq", "/contact", "/privacy"].map((path) => entry(path));
  const servicePages = services.map((service) => entry(`/services/${service.slug}`));
  const ownerPages = owners.map((owner) => entry(`/about/${owner.slug}`));
  const audiencePages = audiences.map((audience) => entry(`/who-we-help/${audience.slug}`));
  const concernPages = concerns.map((concern) => entry(`/support/${concern.slug}`));
  const insurancePages = insuranceDetails.map((insurance) => entry(`/insurance/${insurance.slug}`));
  const blogPages = posts.map((post) => entry(`/blog/${post.slug}`, new Date(`${post.updated}T00:00:00Z`)));
  return [...corePages, ...servicePages, ...ownerPages, ...audiencePages, ...concernPages, ...insurancePages, ...blogPages];
}
