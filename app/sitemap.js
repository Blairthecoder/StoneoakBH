import { services, site } from "@/lib/site";

export default function sitemap() {
  const now = new Date();
  const pages = ["", "/about", "/services", "/refer-a-client", "/faq", "/contact", "/privacy"].map(path => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: path === "" ? "weekly" : "monthly", priority: path === "" ? 1 : 0.7 }));
  return [...pages, ...services.map(service => ({ url: `${site.url}/services/${service.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 }))];
}
