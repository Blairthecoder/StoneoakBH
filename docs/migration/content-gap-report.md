# Stone Oak BH: Legacy Site Migration Report

Source crawled: https://stoneoakbh.com (WordPress 7 + Elementor), 14 pages + 1 post from wp-sitemap.xml, crawled 2026-12-07.

## Legacy site SEO baseline
| Issue | Legacy | New |
|---|---|---|
| Meta descriptions | None on any page | Unique on every indexable page |
| H1 | 3 H1s on home (slider), none on inner pages (H2 used) | One H1 per page |
| Schema | None | MedicalBusiness/LocalBusiness + WebSite graph, Service, FAQPage, BreadcrumbList, Article |
| Placeholder content | "Hello world!" post + comment indexed | Redirected to /blog |
| Author archive | Exposes developer username in sitemap | Redirected to /about |
| Email | Cloudflare-obfuscated | Plain mailto link |
| Map embed | Heavy Google Maps iframe on home + contact | Removed (CWV); service area page instead |

## Content gaps found and resolved
| Legacy content | Where it lived | Status in new site |
|---|---|---|
| Ages served: 4 to 74 | /faqs | Added: hero, trust strip, FAQs, schema audience, llms.txt |
| Texas Children's Health Plan | /faqs | Added as accepted plan + intake path |
| Medicaid onboarding help | /contact-us | Added to contact, case management, FAQs |
| In-home / in-school / community delivery | Home, About | Now primary H1 + messaging |
| Core services: care planning, referral & linkage, ongoing monitoring | Home, Services | Added to service bullets and /services |
| Medication adherence, independent living, emotional regulation support | Referral form | Added to service bullets |
| Clinical model (licensed clinicians, medical oversight, QMHPs) | Home | Added to home + /services |
| HIPAA-compliant practices | Home, Privacy | Added |
| 5 values (Purpose-Driven, Long-Term Growth, Family-Centered, Community Impact, Trust & Consistency) | /values | Replaced the 4 redesign values on /about#values |
| Owners' "Our Story & Calling" (Louisiana roots, faith-rooted compassion) | /owners | Added to /about |
| Mission, Vision, "Built for Generations" (Resilience/Stability/Growth) | /about-us | Restored legacy wording |
| About video (YouTube Zooxlfoz6nE) | /about-us | Added as click-to-load embed |
| 10 FAQs | /faqs | All merged into /faq (13 total) |
| Terms & Conditions, Cookies Policy, Disclaimer | Legal pages | /terms, /disclaimer added; cookies merged into /privacy |
| Referral form | /refer-a-client | Netlify partner form, no client PHI |
| "Proudly Serving the Gulf Coast Region" | Home | Home section + new /service-area page |
| Process: Inquiry → Review → Assessment & Planning → Ongoing Support | Home, Owners | Restored wording on home + each service page |

## Intentionally not migrated (needs client input)
- **Testimonials** (4 anonymous: "Grateful Parent", etc.): not verifiable; healthcare testimonials need written consent and should be real. Supply approved reviews to add.
- **"24/7 de-escalation"** claim: conflicts with M–F 9–5 hours; removed unless the practice confirms a 24/7 on-call line.
- **"Substance Abuse Services"**: listed on legacy intake/referral forms and FAQ but has no service page. Confirm licensure/offering before adding a page.
- **Elementor slider H1s** ("Growing stronger every day", etc.): reused as section copy.
