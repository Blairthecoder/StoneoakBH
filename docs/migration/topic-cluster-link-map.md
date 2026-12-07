# Stone Oak BH: Service Topic Clusters & Internal Link Map

Model: each service page is the **pillar**; 2–4 supporting articles target informational / pre-intake intent and link up to the pillar, across to sibling articles, and down to intake/insurance conversion pages.

## Link rules implemented
| From | To | How |
|---|---|---|
| Service page (pillar) | Its cluster articles | "Learn More About {Service}" related-posts module (auto from cluster) |
| Service page | Sibling services | "Services Often Paired With" module + /find-care |
| Article | Pillar service | Contextual in-body link + "Related Service" callout + sidebar intake CTA to that service |
| Article | Sibling/cross-cluster articles | Contextual in-body links + "Keep Reading" (same cluster first) |
| Article | Conversion pages | /start/service/{slug}, /insurance, /find-care, click-to-call |
| /insurance | Insurance cluster | Related-posts module |
| /blog | All clusters | Hub grouped by service with jump nav; each group links to its pillar |

Every article now has at least 1 inbound contextual link from another article (min 1, max 3), plus module links.

## Cluster map
| Cluster (pillar) | Supporting post | Target keyword / intent | Links to pillar | Links to other posts | Inbound post links |
|---|---|---|---|---|---|
| behavioral-health-assessments | [Choosing Behavioral Health Services for Your Family in Houston](/blog/choosing-behavioral-health-services-houston) | behavioral health services Houston | Yes | 1 | 1 |
| behavioral-health-assessments | [Assessment, Counseling, and Case Management: What Is the Difference?](/blog/assessment-counseling-case-management-differences) | assessment vs counseling vs case management | Yes | 1 | 1 |
| behavioral-health-assessments | [What to Expect at a Child Behavioral Health Assessment](/blog/what-to-expect-child-behavioral-health-assessment) | child behavioral health assessment Houston | Yes | 2 | 2 |
| behavioral-health-assessments | [Signs Your Child May Need Behavioral Health Support](/blog/signs-your-child-may-need-behavioral-health-support) | signs child needs behavioral health help | Yes | 2 | 1 |
| counseling-services | [How Telehealth Behavioral Health Care Works in Texas](/blog/how-telehealth-behavioral-health-works-in-texas) | telehealth behavioral health Texas | Yes | 1 | 2 |
| counseling-services | [Individual vs. Family Counseling: Which Is Right for You?](/blog/individual-vs-family-counseling) | individual vs family counseling | Yes | 2 | 1 |
| counseling-services | [Preparing Your Child or Teen for Their First Counseling Session](/blog/preparing-for-your-first-counseling-session) | first counseling session what to expect | Yes | 2 | 1 |
| crisis-support | [How to Help a Child in a Behavioral Health Crisis: A Parent’s Guide](/blog/how-to-help-a-child-in-a-behavioral-health-crisis) | child mental health crisis what to do | Yes | 1 | 3 |
| crisis-support | [After the ER: Follow-Up Care After a Mental Health Crisis](/blog/follow-up-care-after-a-mental-health-crisis) | follow up care after psychiatric ER visit | Yes | 1 | 1 |
| insurance | [Using Insurance for Behavioral Health Care: A Texas Family Guide](/blog/using-insurance-for-behavioral-health-care) | insurance for behavioral health Texas | Yes | 1 | 1 |
| insurance | [Texas Medicaid Behavioral Health Services: How to Get Started](/blog/texas-medicaid-behavioral-health-services) | Medicaid behavioral health services Houston | Yes | 1 | 1 |
| psychosocial-rehabilitation | [What Is Psychosocial Rehabilitation? Goals, Services, and Who Qualifies](/blog/what-is-psychosocial-rehabilitation) | what is psychosocial rehabilitation | Yes | 1 | 1 |
| psychosocial-rehabilitation | [Building Daily Living and Social Skills With Community-Based Support](/blog/building-daily-living-and-social-skills) | daily living skills mental health support | Yes | 1 | 1 |
| skills-training | [Emotional Regulation Skills for Kids: How Skills Training Helps](/blog/emotional-regulation-skills-for-kids) | emotional regulation skills for kids | Yes | 1 | 1 |
| skills-training | [In-Home Behavioral Support: How It Works for Houston Families](/blog/in-home-behavioral-support-how-it-works) | in-home behavioral health services Houston | Yes | 1 | 1 |
| targeted-case-management | [What Is Targeted Case Management? A Guide for Texas Families](/blog/what-is-targeted-case-management) | what is targeted case management Texas | Yes | 1 | 1 |
| targeted-case-management | [How to Coordinate Your Child’s Care With School and Providers](/blog/coordinating-child-care-with-school-and-providers) | coordinate child mental health care with school | Yes | 1 | 1 |


## Schema
- Article on every post (keywords, articleSection, `about` → Service with provider @id, articleBody)
- FAQPage on every post (3 FAQs each) and every service page
- BreadcrumbList on posts, /blog, service pages; CollectionPage on /blog

## Service page expansion (all 6)
- How It Works (4 service-specific steps), What Families Can Expect, Potential Benefits (with "not guaranteed" note), Who It May Help, Where Services Happen, FAQs, related guides

## Compliance notes
- No outcome guarantees, statistics, or diagnosis claims; "may" language throughout
- Crisis articles lead with 911/988 and state Stone Oak is not an emergency service
- Every article carries a "General Information Only" note with 911/988

## Recommended next (needs client)
- Clinical reviewer byline (e.g., Tamar Batton, PMHNP) with "Medically reviewed by" + Person schema for E-E-A-T. Not added without approval.
- 1 more post per cluster in 60–90 days based on Search Console queries
