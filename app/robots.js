import { site } from "@/lib/site";

export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/thank-you"] }, { userAgent: "OAI-SearchBot", allow: "/" }, { userAgent: "ChatGPT-User", allow: "/" }, { userAgent: "PerplexityBot", allow: "/" }], sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
