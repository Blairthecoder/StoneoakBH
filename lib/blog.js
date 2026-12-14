import { clusterPosts } from "@/lib/blog-cluster";
import { intakePosts } from "@/lib/blog-intake";
import { evidencePosts } from "@/lib/blog-evidence";

const basePosts = [
  {
    slug: "how-telehealth-behavioral-health-works-in-texas",
    service: null,
    topic: "telehealth",
    keyword: "telehealth behavioral health Texas",
    faqs: [["Is telehealth counseling private?", "Telehealth sessions use secure video, and clients join from a private location. Your provider will explain privacy practices before the first visit."], ["Does insurance cover telehealth behavioral health?", "Many plans cover telehealth, but benefits vary. StoneOak verifies coverage before services begin."], ["Can children use telehealth?", "Yes, when appropriate. A parent or caregiver may be asked to help set up and join part of the session."]],
    title: "How Telehealth Behavioral Health Care Works in Texas",
    description: "Learn what to expect from telehealth behavioral health services in Texas, including privacy, preparation, insurance verification, and the first appointment.",
    category: "Online Therapy",
    date: "2026-12-07",
    readTime: "6 Minute Read",
    intro: "Telehealth can make behavioral health support easier to reach when travel, work, school, caregiving, or distance would otherwise create a barrier. A secure video visit lets an eligible Texas client meet with a professional from a private location with a reliable internet connection. See [StoneOak telehealth services](/telehealth).",
    sections: [
      {
        heading: "What Happens Before the First Visit",
        paragraphs: [
          "The process begins with an intake and eligibility review. StoneOak confirms the requested service, the client’s location, clinical fit, scheduling availability, and any health-plan requirements before care begins.",
          "Because insurance benefits and network status can change, coverage is verified for each client. Read [does insurance cover online therapy?](/blog/does-insurance-cover-online-therapy) An insurance card alone does not guarantee payment or authorization.",
        ],
      },
      {
        heading: "How to Prepare for a Telehealth Appointment",
        paragraphs: [
          "Choose a quiet, private place where you can speak comfortably. Charge your device, test the camera and microphone, and keep a phone nearby in case the video connection is interrupted.",
          "At the beginning of a visit, the professional may confirm your identity, your physical location in Texas, and a safe way to reconnect. Parents or caregivers may receive additional guidance when a child or adolescent is participating.",
        ],
      },
      {
        heading: "When Telehealth May Be a Good Fit",
        paragraphs: [
          "Telehealth may be helpful for people who need flexible access to [adult counseling](/services/adult-counseling) or [child and teen counseling](/services/child-teen-counseling). StoneOak counseling is provided online for clients located in Texas. Medicaid community services such as [targeted case management](/services/targeted-case-management) may be offered at home, in the community, or by telehealth, as applicable. See the [benefits of telehealth](/blog/benefits-of-telehealth-behavioral-health).",
          "Telehealth is not a substitute for emergency care; see our guide on [helping a child in a behavioral health crisis](/blog/how-to-help-a-child-in-a-behavioral-health-crisis). If you or someone else is in immediate danger, call 911. You can also call or text 988 for crisis support in the United States.",
        ],
      },
    ],
  },
  {
    slug: "choosing-behavioral-health-services-houston",
    service: "adult-counseling",
    keyword: "behavioral health services Houston",
    faqs: [["Which service should we start with?", "Many people start with counseling. If you need help with resources or everyday skills, community services may fit. Ask and we will help you choose a starting point."], ["Can we receive more than one service?", "Yes, when eligible. Counseling, skills training, and case management each serve a distinct purpose and can work together."], ["Is StoneOak counseling only for Houston?", "No. StoneOak is based in Houston, and online counseling is available for clients located anywhere in Texas."]],
    title: "Choosing Behavioral Health Services for Your Family in Houston",
    description: "A practical guide to choosing between counseling, skills training, and case management for yourself or your child in Houston.",
    category: "Getting Started",
    date: "2026-12-07",
    readTime: "7 Minute Read",
    intro: "Families often know that something needs to change before they know which service to request. The best starting point is a careful review of current concerns, strengths, daily functioning, safety, and the settings where challenges occur.",
    sections: [
      {
        heading: "Begin With the Need, Not the Program Name",
        paragraphs: [
          "Describe what is happening at home, school, work, or in relationships. Note how long the concern has been present, what has already been tried, and what improvement would look like in daily life.",
          "Our team helps people choose a starting point. When you ask about counseling, we explain who will follow up and what happens next. Read [what happens in your first therapy session](/blog/what-happens-in-your-first-therapy-session).",
        ],
      },
      {
        heading: "Understand the Role of Each Service",
        paragraphs: [
          "[Counseling](/services/adult-counseling) provides a structured space to explore emotions, relationships, patterns, and goals. [Skills training](/services/skills-training) focuses on practicing tools for communication, emotional regulation, routines, or daily functioning. [Targeted case management](/services/targeted-case-management) helps coordinate providers, schools, benefits, and community resources.",
          "Some people benefit from one service. Others may need coordinated services that address different parts of the care plan. Recommendations should be individualized and explained clearly.",
        ],
      },
      {
        heading: "Ask Practical Questions Before Enrollment",
        paragraphs: [
          "Ask how services are delivered, what technology you need, which insurance plans are accepted, what authorization is required, and how progress will be reviewed.",
          "StoneOak is a Houston-based, telehealth-only practice serving [Houston and clients across Texas](/service-area) by secure video.",
        ],
      },
    ],
  },
  {
    slug: "assessment-counseling-case-management-differences",
    service: "targeted-case-management",
    keyword: "therapy vs skills training vs case management",
    faqs: [["Are therapy, skills training, and case management the same thing?", "No. Each service serves a distinct purpose in supporting mental health and daily functioning."], ["Can I receive more than one?", "Yes, when eligible. They often work together."], ["Which one should I start with?", "Ask us. We help people choose a starting point and explain what happens next."]],
    title: "Therapy, Skills Training, and Case Management: What Is the Difference?",
    description: "Therapy, skills training, and case management are not the same thing. Learn what each service does and which may fit you or your family.",
    category: "Getting Started",
    date: "2026-12-07",
    readTime: "5 Minute Read",
    intro: "A common myth is that therapy, skills training, and case management are the same thing. Each service serves a distinct purpose in supporting mental health and daily functioning, and they can work together.",
    sections: [
      {
        heading: "Therapy Focuses on Emotional Healing and Change",
        paragraphs: [
          "Therapy involves evidence-based interventions, skill development, and individualized treatment goals. At StoneOak, [adult counseling](/services/adult-counseling) and [child and teen counseling](/services/child-teen-counseling) happen online by secure video for clients located in Texas.",
        ],
      },
      {
        heading: "Skills Training Focuses on Practice",
        paragraphs: [
          "[Skills development training](/services/skills-training) builds communication, emotional regulation, and everyday routines through practice. It is about doing, not exploring emotions in depth.",
        ],
      },
      {
        heading: "Case Management Connects the Pieces",
        paragraphs: [
          "[Targeted case management](/services/targeted-case-management) connects clients to resources and coordinates referrals, providers, and follow-up. It can help families navigate benefits, schools, or community services.",
          "Skills training and case management are Medicaid community services with a separate eligibility process. [Learn about community services](/community-services).",
        ],
      },
    ],
  },
  {
    slug: "using-insurance-for-behavioral-health-care",
    service: null, topic: "insurance",
    keyword: "insurance for behavioral health Texas",
    faqs: [["What insurance does StoneOak accept?", "Counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Community services work with Texas Medicaid and managed care plans. Coverage is verified for each client."], ["Does having insurance guarantee coverage?", "No. Benefits, network status, and authorization rules vary, so coverage is confirmed before services begin."], ["Is insurance verification free?", "Yes. Request a free verification on our Insurance page or call 281-504-7187."]],
    title: "Using Insurance for Behavioral Health Care: A Texas Family Guide",
    description: "Understand benefit verification, network status, authorization, and the questions to ask when using Aetna, Cigna, BCBS of Texas, or Medicaid for behavioral health care.",
    category: "Insurance",
    date: "2026-12-07",
    readTime: "6 Minute Read",
    intro: "Insurance terms can make the first step into care feel harder than it should. Knowing what to verify can help you understand possible costs and avoid assuming that an insurance logo guarantees coverage for every service.",
    sections: [
      {
        heading: "Accepted Insurance Is the Beginning of Verification",
        paragraphs: [
          "For counseling, StoneOak accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Community services work with Texas Medicaid and managed care plans. Each plan has its own network, benefits, exclusions, authorization rules, and cost-sharing requirements. Those details are confirmed before enrollment.",
          "Provide the member name, plan information, and requested service through the [secure intake process](/start). Wondering about cost? Read [how much does therapy cost](/blog/how-much-does-therapy-cost). Do not send policy numbers or protected health information through a general contact form or ordinary email.",
        ],
      },
      {
        heading: "Questions to Ask Your Health Plan",
        paragraphs: [
          "Ask whether the provider and requested service are in network, whether prior authorization is required, whether telehealth is covered, and what deductible, copay, or coinsurance may apply.",
          "It is also helpful to ask whether there are visit limits or different requirements for counseling, skills training, rehabilitation services, and case management.",
        ],
      },
      {
        heading: "What StoneOak Verifies",
        paragraphs: [
          "The intake team reviews available benefit information, network status, authorization requirements, service fit, and availability. Final payment decisions are made by the health plan according to the member’s benefits and the claim.",
          "If you are unsure where to begin, request a free [insurance verification](/insurance) and the team will explain the next step.",
        ],
      },
    ],
  },
];

export const posts = [...basePosts, ...clusterPosts, ...intakePosts, ...evidencePosts];

export const getPost = (slug) => posts.find((p) => p.slug === slug);

// Posts that support a pillar service page (or the insurance hub when topic === "insurance").
export const postsForService = (slug) => posts.filter((p) => p.service === slug);
export const postsForTopic = (topic) => posts.filter((p) => p.topic === topic);

// Related: same cluster first, then posts linked from this post's body, then recent.
export function relatedPosts(post, limit = 3) {
  const linked = new Set([...JSON.stringify(post.sections).matchAll(/\(\/blog\/([a-z0-9-]+)\)/g)].map((m) => m[1]));
  const sameTopic = posts.filter((p) => p.slug !== post.slug && post.topic && p.topic === post.topic);
  const same = posts.filter((p) => p.slug !== post.slug && ((post.service && p.service === post.service) || (post.topic && p.topic === post.topic)));
  const linkedPosts = posts.filter((p) => linked.has(p.slug) && p.slug !== post.slug);
  const rest = posts.filter((p) => p.slug !== post.slug);
  return [...new Map([...sameTopic, ...same, ...linkedPosts, ...rest].map((p) => [p.slug, p])).values()].slice(0, limit);
}

export const clusterLabels = {
  "adult-counseling": "Adult Counseling",
  "child-teen-counseling": "Child & Teen Counseling",
  "targeted-case-management": "Case Management",
  "skills-training": "Skills Development",
  "psychosocial-rehabilitation": "Psychosocial Rehabilitation",
  insurance: "Insurance & Cost",
  telehealth: "Online Therapy",
};

export function formatPostDate(value) {
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
