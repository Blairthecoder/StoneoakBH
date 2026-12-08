# Stone Oak Behavioral Health

An SEO-first Next.js redesign for Stone Oak Behavioral Health, adapted from the Healingy visual template and configured for continuous deployment on Netlify.

## Local development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run build
```

Netlify builds with `npm run build` and publishes the Next.js output through the current Netlify Next.js runtime. The `.netlify` directory is intentionally gitignored.

## Search and analytics configuration

Set these values in Netlify under Project configuration, Environment variables, then trigger a new deploy:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: GA4 measurement ID such as `G-XXXXXXXXXX`. When present, the site loads GA4 and records clicks to phone, email, secure intake, and internal intake paths.
- `GOOGLE_SITE_VERIFICATION`: Google Search Console HTML verification token only, without the surrounding meta tag.
- `BING_SITE_VERIFICATION`: Bing Webmaster Tools verification token only, without the surrounding meta tag.

Submit `https://stoneoakbh.com/sitemap.xml` after the custom domain points to this Netlify project. The secure intake form is hosted by Jotform, so completed-intake measurement requires a Jotform thank-you redirect or a Jotform analytics integration in addition to the website click event.

Before the domain cutover, confirm the legacy redirects in `netlify.toml`, add both `stoneoakbh.com` and `www.stoneoakbh.com` to Netlify, and configure one hostname as the primary domain. Cloudflare bot protection must allow verified Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, and PerplexityBot traffic without a browser challenge.
