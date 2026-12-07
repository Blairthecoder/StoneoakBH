export const posts = [
  {
    slug: "how-telehealth-behavioral-health-works-in-texas",
    title: "How Telehealth Behavioral Health Care Works in Texas",
    description: "Learn what to expect from telehealth behavioral health services in Texas, including privacy, preparation, insurance verification, and the first appointment.",
    category: "Telehealth",
    date: "2026-12-07",
    readTime: "6 Minute Read",
    intro: "Telehealth can make behavioral health support easier to reach when travel, work, school, caregiving, or distance would otherwise create a barrier. A secure video visit lets an eligible Texas client meet with a professional from a private location with a reliable internet connection.",
    sections: [
      {
        heading: "What Happens Before the First Visit",
        paragraphs: [
          "The process begins with an intake and eligibility review. Stone Oak confirms the requested service, the client’s location, clinical fit, scheduling availability, and any health-plan requirements before care begins.",
          "Because insurance benefits and network status can change, coverage is verified for each client. An insurance card alone does not guarantee payment or authorization.",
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
          "Telehealth may be helpful for people who need flexible access to counseling, care coordination, follow-up support, or family participation. The appropriate format depends on the person’s needs, preferences, safety considerations, and service plan.",
          "Telehealth is not a substitute for emergency care. Call 911 for immediate danger or call or text 988 for crisis support in the United States.",
        ],
      },
    ],
  },
  {
    slug: "choosing-behavioral-health-services-houston",
    title: "Choosing Behavioral Health Services for Your Family in Houston",
    description: "A practical guide to behavioral health assessments, counseling, skills training, case management, and coordinated support in Houston.",
    category: "Getting Started",
    date: "2026-12-07",
    readTime: "7 Minute Read",
    intro: "Families often know that something needs to change before they know which service to request. The best starting point is a careful review of current concerns, strengths, daily functioning, safety, and the settings where challenges occur.",
    sections: [
      {
        heading: "Begin With the Need, Not the Program Name",
        paragraphs: [
          "Describe what is happening at home, school, work, or in relationships. Note how long the concern has been present, what has already been tried, and what improvement would look like in daily life.",
          "A behavioral health assessment can help organize this information and identify an appropriate next step. It does not automatically mean every available service is necessary.",
        ],
      },
      {
        heading: "Understand the Role of Each Service",
        paragraphs: [
          "Counseling provides a structured space to explore emotions, relationships, patterns, and goals. Skills training focuses on practicing tools for communication, emotional regulation, routines, or daily functioning. Targeted case management helps coordinate providers, schools, benefits, and community resources.",
          "Some people benefit from one service. Others may need coordinated services that address different parts of the care plan. Recommendations should be individualized and explained clearly.",
        ],
      },
      {
        heading: "Ask Practical Questions Before Enrollment",
        paragraphs: [
          "Ask where and how services are delivered, whether telehealth is appropriate, which insurance plans are accepted, what authorization is required, and how progress will be reviewed.",
          "Stone Oak serves Greater Houston and nearby Gulf Coast communities, with telehealth options available across Texas when clinically appropriate and permitted for the requested service.",
        ],
      },
    ],
  },
  {
    slug: "assessment-counseling-case-management-differences",
    title: "Assessment, Counseling, and Case Management: What Is the Difference?",
    description: "Compare behavioral health assessments, counseling, and targeted case management so you can understand which next step may fit your needs.",
    category: "Service Guide",
    date: "2026-12-07",
    readTime: "6 Minute Read",
    intro: "Behavioral health services can sound similar when you are new to care. Assessments, counseling, and case management serve different purposes, although they can work together within one coordinated plan.",
    sections: [
      {
        heading: "Behavioral Health Assessments Clarify the Starting Point",
        paragraphs: [
          "An assessment gathers information about strengths, concerns, history, functioning, risks, supports, and goals. Its purpose is to understand the current picture and recommend an appropriate level of care.",
          "An assessment is often the first step when the family is unsure what service is needed or when a health plan requires documentation before authorization.",
        ],
      },
      {
        heading: "Counseling Focuses on Therapeutic Goals",
        paragraphs: [
          "Individual or family counseling provides a confidential, goal-focused setting to work through emotional, behavioral, or relationship concerns. The exact approach depends on the client, the professional, and the agreed care plan.",
          "Counseling may be delivered in person or by telehealth when that format is appropriate for the client and service.",
        ],
      },
      {
        heading: "Case Management Connects the Larger Care System",
        paragraphs: [
          "Targeted case management focuses on coordination rather than psychotherapy. It can help families communicate with providers, navigate benefits, connect with community resources, and monitor whether referrals are moving forward.",
          "The right combination depends on eligibility, assessed need, coverage, authorization, and availability. Intake is the place to ask questions and understand the recommended path.",
        ],
      },
    ],
  },
  {
    slug: "using-insurance-for-behavioral-health-care",
    title: "Using Insurance for Behavioral Health Care: A Texas Family Guide",
    description: "Understand benefit verification, network status, authorization, and the questions to ask when using Texas Medicaid, Texas Children’s Health Plan, or private insurance for behavioral health care.",
    category: "Insurance",
    date: "2026-12-07",
    readTime: "6 Minute Read",
    intro: "Insurance terms can make the first step into care feel harder than it should. Knowing what to verify can help you understand possible costs and avoid assuming that an insurance logo guarantees coverage for every service.",
    sections: [
      {
        heading: "Accepted Insurance Is the Beginning of Verification",
        paragraphs: [
          "Stone Oak works with Texas Medicaid, Texas Children’s Health Plan, and other plans. Each plan has its own network, benefits, exclusions, authorization rules, and cost-sharing requirements. Those details are confirmed before enrollment.",
          "Provide the member name, plan information, and requested service through the secure intake process. Do not send policy numbers or protected health information through a general contact form or ordinary email.",
        ],
      },
      {
        heading: "Questions to Ask Your Health Plan",
        paragraphs: [
          "Ask whether the provider and requested service are in network, whether prior authorization is required, whether telehealth is covered, and what deductible, copay, or coinsurance may apply.",
          "It is also helpful to ask whether there are visit limits or different requirements for assessments, counseling, rehabilitation services, and case management.",
        ],
      },
      {
        heading: "What Stone Oak Verifies",
        paragraphs: [
          "The intake team reviews available benefit information, network status, authorization requirements, service fit, and availability. Final payment decisions are made by the health plan according to the member’s benefits and the claim.",
          "If you are unsure where to begin, request a free insurance verification on our Insurance page and the team will explain the next step.",
        ],
      },
    ],
  },
];

export function formatPostDate(value) {
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}
