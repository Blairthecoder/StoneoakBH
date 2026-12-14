export const site = {
  name: "StoneOak Behavioral Health",
  legalName: "StoneOak Behavioral Health, LLC",
  npi: "1336096387",
  npiRegistryUrl: "https://npiregistry.cms.hhs.gov/provider-view/1336096387",
  taxonomy: "Community/Behavioral Health",
  taxonomyCode: "251S00000X",
  authorizedOfficial: "Tamar Batton, RN, Owner",
  shortName: "StoneOak",
  tagline: "Sow the seed. Cultivate hope.",
  url: "https://stoneoakbh.com",
  phone: "281-504-7187",
  phoneE164: "+1-281-504-7187",
  phoneHref: "tel:+12815047187",
  email: "info@stoneoakbh.com",
  intakeUrl: "https://form.jotform.com/261256533919059",
  city: "Houston",
  region: "TX",
  hours: "Monday–Friday, 9 am–5 pm",
  hoursNote: "Calls and inquiries are answered Monday through Friday, 9 am to 5 pm. Outside those hours, leave a voicemail and we will respond the next business day.",
  responseTime: "A member of our team will contact you during business hours.",
  ages: "children, teens, and adults",
  area: "Houston-based; online counseling for clients located anywhere in Texas",
  localAreas: ["Houston", "Humble", "Spring", "Katy"],
  areaServed: ["Houston", "Greater Houston", "Humble", "Spring", "Katy", "Harris County", "Texas"],
  languages: ["English", "Spanish"],
  videoId: "Zooxlfoz6nE",
  crisis: "StoneOak’s website forms and voicemail are for routine inquiries. If you or someone else is in immediate danger, call 911.",
};

// Payors from the practice intake form (Dec 10, 2026). Counseling: Aetna, Cigna, BCBS of Texas.
// Community services: Texas Medicaid and managed care plans (separate eligibility process).
export const insurances = [
  { slug: "aetna", name: "Aetna", scope: "counseling", logo: "/images/insurance/aetna.png" },
  { slug: "cigna", name: "Cigna", scope: "counseling", logo: "/images/insurance/cigna.png" },
  { slug: "blue-cross-blue-shield", name: "Blue Cross Blue Shield of Texas", scope: "counseling", logo: "/images/insurance/bcbstx.png" },
  { slug: "medicaid", name: "Texas Medicaid & Managed Care Plans, including Texas Children’s Health Plan", scope: "community" },
];

export const owners = [
  {
    name: "Tamar Batton, PMHNP",
    initials: "TB",
    photo: "/images/tamar-batton.jpg",
    role: "Founder & Owner",
    credentials: ["Psychiatric Mental Health Nurse Practitioner (PMHNP)", "Registered Nurse"],
    heading: "Why We Started",
    story: "We started StoneOak from a dream: to impact the lives of people who want quality care to help them reach their full potential. In nursing and community behavioral health, I have seen adults and families recognize that something needs to change and struggle to know where to start.",
  },
  {
    name: "Darius Batton, B.S.",
    initials: "DB",
    photo: "/images/darius-batton.jpg",
    role: "Co-Founder",
    credentials: ["Bachelor of Science"],
    heading: "Mentorship and Guidance",
    story: "My work in behavioral health began with a desire to mentor and guide. I saw a need for structured, compassionate support that treats the whole person, not just the symptoms.",
  },
];

export const mission = "Our mission is to make the first step easier by connecting people with counseling, coaching, and mentorship that fits their everyday lives.";

export const faithStatement = "Our values are informed by the Christian faith, and we welcome people of all beliefs and backgrounds. If you would like your faith considered in counseling, let us know so we can discuss a clinician match.";

export const ownersStory = "From our roots in Louisiana to the heart of Houston, we brought our values of hospitality and resilience to Texas. StoneOak Behavioral Health is more than a business; it is our calling.";

export const approach = ["Evidence-based therapy", "Trauma-informed care", "Person-centered", "Holistic"];

export const values = [
  ["Purpose-Driven Work", "Every action we take is intentional. We provide care that is effective and meaningful for every individual."],
  ["Long-Term Growth Mindset", "We focus on lasting skills and resilience, rather than temporary fixes."],
  ["Family-Centered Approach", "Parents and caregivers are partners, supported and involved throughout care."],
  ["Community Impact", "We are dedicated to helping Houston grow stronger and healthier, one person and family at a time."],
  ["Trust & Consistency", "We build trust through clear communication and by explaining who will follow up and what happens next."],
];

export const programs = {
  counseling: { label: "Online Counseling", status: "active", delivery: "Secure telehealth for clients located in Texas", coverage: "Aetna, Cigna, and Blue Cross Blue Shield of Texas" },
  community: { label: "Community Services", delivery: "Home, community, or telehealth, as applicable", coverage: "Texas Medicaid and managed care plans, including Texas Children’s Health Plan (eligibility required)" },
};

export const services = [
  {
    slug: "adult-counseling",
    program: "counseling",
    eyebrow: "Online therapy for adults",
    title: "Adult Counseling",
    metaTitle: "Online Therapy for Adults in Texas: Anxiety & Stress",
    metaDescription: "Online counseling for adults in Houston and across Texas for anxiety, stress, depression, grief, and life transitions. Aetna, Cigna & BCBS. Free consultation.",
    short: "Online individual therapy for anxiety, stress, depression, grief, life transitions, boundaries, and relationships.",
    intro: "Focused, evidence-based therapy by secure video to support emotional healing, nervous system regulation, and meaningful change, from the privacy of home.",
    image: "/images/counseling-session.jpg",
    imageAlt: "An adult client speaking with a counselor during a therapy session",
    telehealth: "All counseling happens by secure video for clients located in Texas, so sessions fit around work and home life without a commute.",
    bullets: ["Anxiety and overthinking", "Stress and burnout", "Depression and mood concerns", "Grief and loss", "Life transitions", "Boundaries and communication"],
    whoFor: ["You are struggling to sleep or cope after work", "You feel anxious even when things seem fine", "You are grieving a loss or facing a major change", "You want support with boundaries, relationships, or family strain"],
    howItWorks: [["Ask about counseling", "Send a short inquiry or call us. A member of our team will contact you during business hours."], ["Clinician matching", "We match you with a Texas-licensed clinician based on your needs and their availability and expertise."], ["Benefits & forms", "You enter your coverage information for verification and complete a few practice forms."], ["First session by video", "We confirm your appointment and send a secure link. Here’s what happens next: you and your clinician set goals together."]],
    expect: ["Your first session focuses on getting to know you, what brought you in, and what you want to change.", "Approaches may include CBT, DBT, trauma-informed, and person-centered therapy, depending on your clinician and goals."],
    benefits: ["A private, structured space to work through what you are carrying", "Practical tools for stress, anxiety, and overthinking", "Support for nervous system regulation and emotional healing", "Sessions that fit around work without a commute"],
    related: ["child-teen-counseling", "targeted-case-management"],
    faqs: [
      ["How do I get matched with a therapist?", "After your inquiry, our team reviews what you are looking for and matches you with a Texas-licensed clinician based on their availability and expertise. If you would like your faith considered in counseling, let us know."],
      ["How do I find out what I’ll owe?", "You enter your coverage information for verification before your first appointment. Our team explains your benefits and any cost, and you can ask about additional payment options."],
      ["Does online therapy actually work?", "Telehealth can be effective and convenient when clinically appropriate. Your clinician will check in about how sessions are going and adjust your plan as needed."],
      ["Is there a free consultation?", "Yes. Ask about a free consultation when you contact us by phone or through our inquiry form."],
      ["What insurance do you accept for counseling?", "Counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Ask about additional payment options."],
    ],
  },
  {
    slug: "child-teen-counseling",
    program: "counseling",
    eyebrow: "Online therapy for kids & teens",
    title: "Child & Teen Counseling",
    metaTitle: "Online Counseling for Children & Teens in Texas",
    metaDescription: "Online therapy for children and teens in Houston and across Texas: mood, anxiety, friendships, school adjustment, and family strain. Aetna, Cigna & BCBS.",
    short: "Online counseling for children and adolescents facing changes in mood, friendships, school adjustment, stress, or family strain.",
    intro: "Find support for your child. Our clinicians use age-appropriate, trauma-informed, person-centered approaches by secure video, with parents and caregivers involved along the way.",
    image: "/images/therapist-child.jpg",
    imageAlt: "A counselor working with a child",
    telehealth: "Children and teens meet their counselor by secure video from home, with a parent or caregiver nearby as appropriate.",
    bullets: ["Mood changes and anxiety", "Friendships and school adjustment", "Emotional regulation", "Family strain and communication", "Grief and life changes", "Stress and self-esteem"],
    whoFor: ["You have noticed changes in your child’s mood, sleep, or behavior", "School has shared similar concerns", "Your teen has stopped talking to you", "Your family is going through a big change"],
    howItWorks: [["Parent or caregiver inquiry", "Tell us what you are noticing. A member of our team will contact you during business hours."], ["Clinician matching", "We match your child with a clinician based on age, needs, and clinician availability and expertise."], ["Benefits & forms", "You enter coverage information for verification and complete the required forms."], ["First session by video", "Your child meets their counselor by video. Here’s what happens next: you’ll hear how you can support goals at home."]],
    expect: ["The first sessions focus on building trust and comfort. Younger children often use play and activities.", "Parents and caregivers receive guidance on how to support progress between sessions, while respecting your child’s privacy."],
    benefits: ["A safe, age-appropriate space to talk", "Tools for big emotions and stress", "Better communication at home", "Sessions from home that fit around school"],
    related: ["adult-counseling", "skills-training"],
    faqs: [
      ["How do I know if my child needs therapy?", "Changes in mood, sleep, friendships, or school performance that last several weeks, or that show up at both home and school, are worth discussing. Ask about counseling and we will help you decide on a starting point."],
      ["Why won’t my teenager talk to me anymore?", "Pulling back can be a normal part of growing up, but it can also signal stress, anxiety, or something harder to share. A counselor can give your teen a private space to talk and help your family reconnect."],
      ["Does online therapy work for kids?", "Telehealth can be effective and convenient when clinically appropriate. Sessions use age-appropriate activities, and a caregiver is nearby for younger children."],
      ["Will I know what my child says in counseling?", "Counselors explain confidentiality and its limits, including safety concerns, at the start. Parents and caregivers receive appropriate updates on progress."],
    ],
  },
  {
    slug: "targeted-case-management",
    program: "community",
    eyebrow: "Medicaid community services",
    title: "Targeted Case Management",
    metaTitle: "Targeted Case Management in Houston | Medicaid",
    metaDescription: "Targeted case management in Houston for Medicaid-eligible individuals and families: resource connection, referral coordination, and follow-up.",
    short: "Connects clients to resources and coordinates referrals, providers, and follow-up for eligible individuals and families.",
    intro: "If you have several referrals and are not sure whom to call, case management helps you connect the pieces: benefits, schools, providers, and community resources.",
    image: "/images/case-management-session.jpg",
    imageAlt: "A client speaking with a case manager",
    telehealth: "Delivered in the home, in the community, or by telehealth, as applicable. Eligibility and enrollment are confirmed through a separate process.",
    bullets: ["Resource connection", "Referral coordination", "Provider and school communication", "Benefits navigation", "Follow-up on referrals", "Medicaid enrollment support"],
    whoFor: ["Families navigating benefits, schools, or community services", "Individuals with several referrals and no clear next step", "Caregivers who need one point of contact", "Medicaid-eligible clients who need help following up"],
    howItWorks: [["Inquiry", "Start with our intake form or call us."], ["Eligibility", "Community services have a separate eligibility and Medicaid enrollment process."], ["Coordination plan", "Your case manager identifies resources and who to contact."], ["Follow-up", "We follow up on referrals and explain who will contact you next."]],
    expect: ["Your case manager helps you understand each referral and what happens next.", "With your written consent, your case manager may communicate with schools, providers, and agencies."],
    benefits: ["Fewer missed referrals and follow-ups", "Help navigating benefits and Medicaid enrollment", "One point of contact", "Clear next steps"],
    related: ["skills-training", "psychosocial-rehabilitation"],
    faqs: [
      ["I have several referrals. Can someone help me figure out whom to call?", "Yes. That is what case management is for. A case manager helps you sort referrals, contact the right providers, and follow up."],
      ["Who is eligible for targeted case management?", "Eligible individuals and families navigating benefits, schools, or community services. Community services have a separate eligibility and Medicaid enrollment process."],
      ["Is case management the same as therapy?", "No. Case management connects and coordinates resources. Therapy focuses on emotional healing and treatment goals. Each service serves a distinct purpose."],
    ],
  },
  {
    slug: "skills-training",
    program: "community",
    eyebrow: "Medicaid community services",
    title: "Skills Development Training",
    metaTitle: "Skills Development Training in Houston | Medicaid",
    metaDescription: "Skills development training in Houston for communication, emotional regulation, and everyday routines. Medicaid community services. Ask about eligibility.",
    short: "Builds communication, emotional regulation, and everyday routines through practice.",
    intro: "Skills development training helps eligible clients apply practical skills in daily life, with a mentor who practices alongside them.",
    image: "/images/family-support.jpg",
    imageAlt: "A family receiving support from a skills trainer",
    telehealth: "Delivered in the home, in the community, or by telehealth, as applicable. Eligibility and enrollment are confirmed through a separate process.",
    bullets: ["Communication skills", "Emotional regulation", "Everyday routines", "Social skills", "Problem solving", "Youth mentorship"],
    whoFor: ["Eligible clients who need support applying skills at home or in the community", "Youth who benefit from mentorship", "Families building consistent routines", "Adults working toward independence"],
    howItWorks: [["Inquiry", "Start with our intake form or call us."], ["Eligibility", "A separate eligibility and Medicaid enrollment process applies."], ["Goals", "Your skills trainer sets practical, everyday goals with you."], ["Practice", "Skills are practiced and reviewed until they become routine."]],
    expect: ["A skills session is active and practical: practicing a skill, trying it in a real situation, and reviewing what worked.", "Unlike counseling, skills training focuses on doing, not on exploring emotions in depth."],
    benefits: ["Practical tools for daily life", "Stronger communication and regulation", "Consistent routines", "Mentorship and encouragement"],
    related: ["psychosocial-rehabilitation", "targeted-case-management"],
    faqs: [
      ["What does a skills session look like?", "Sessions focus on practicing a specific skill, such as calming strategies, communication, or a daily routine, then applying it and reviewing what worked."],
      ["How is skills training different from counseling?", "Counseling focuses on emotional healing and treatment goals. Skills training focuses on practicing everyday skills. Each service serves a distinct purpose."],
      ["Is skills training covered by Medicaid?", "Skills development is a Medicaid community service with a separate eligibility process. Ask about eligibility and availability."],
    ],
  },
  {
    slug: "psychosocial-rehabilitation",
    program: "community",
    eyebrow: "Medicaid community services for adults",
    title: "Psychosocial Rehabilitation",
    metaTitle: "Psychosocial Rehabilitation for Adults in Houston",
    metaDescription: "Psychosocial rehabilitation for adults in Houston: mentorship, symptom self-management, social skills, and independence. Medicaid. Ask about eligibility.",
    short: "Mentorship-based support for adults building symptom self-management, social skills, and independence.",
    intro: "Psychosocial rehabilitation helps adults strengthen everyday skills and confidence through mentorship and targeted practice.",
    image: "/images/care-session.jpg",
    imageAlt: "A mentor supporting an adult client",
    telehealth: "Delivered in the home, in the community, or by telehealth, as applicable. Eligibility and enrollment are confirmed through a separate process.",
    bullets: ["Symptom self-management", "Social and interpersonal skills", "Daily living routines", "Independence goals", "Mentorship", "Community participation"],
    whoFor: ["Adults managing ongoing mental health symptoms", "Adults rebuilding routines and relationships", "Adults working toward school, work, or independence goals"],
    howItWorks: [["Inquiry", "Start with our intake form or call us."], ["Eligibility", "A separate eligibility and Medicaid enrollment process applies."], ["Goals", "Recovery goals are set with you."], ["Mentorship & practice", "A mentor helps you practice skills and review progress."]],
    expect: ["PSR is practical and goal-focused, built around mentorship.", "You lead your goals, with family involvement when you choose."],
    benefits: ["Practical skills for independence", "Tools for managing symptoms", "Stronger social skills", "Encouragement and accountability"],
    related: ["skills-training", "targeted-case-management"],
    faqs: [
      ["What is psychosocial rehabilitation?", "A recovery-oriented service that helps adults manage symptoms, build social and daily living skills, and work toward independence."],
      ["Who qualifies?", "Eligible adults through a separate eligibility and Medicaid enrollment process. Ask about eligibility and availability."],
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);

export const faqs = [
  ["How do I get started?", "Ask about counseling by calling 281-504-7187 or sending a short inquiry. Here’s what happens next: our team follows up, matches you with a clinician, verifies your benefits, sends required forms, and confirms your appointment."],
  ["Is there a free consultation?", "Yes. A free consultation is available. Call us or send an inquiry to ask."],
  ["Who do you serve?", "Adults, adolescents, and children. Clients are matched with a clinician based on clinician availability and expertise. If you need care outside our scope, we help you identify appropriate next steps."],
  ["Is counseling online or in person?", "Counseling is provided online by secure telehealth for clients located in Texas, so you can attend from home without a commute."],
  ["Does online therapy actually work?", "Telehealth can be effective and convenient when clinically appropriate. Your clinician will check in about how it is going and adjust your plan as needed."],
  ["What insurance do you accept?", "Counseling accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Community services work with Texas Medicaid and managed care plans through a separate eligibility process. Ask about additional payment options."],
  ["How much does therapy cost?", "Your cost depends on your plan and benefits. You enter your coverage information for verification before your first appointment, and we explain what you may owe. Ask about additional payment options."],
  ["Is there a wait list?", "There is currently no wait list for counseling. Appointment times depend on clinician availability."],
  ["How do I find the right therapist?", "Tell us what you are looking for. We match you with a clinician based on your needs and their availability and expertise, including faith considerations if you would like."],
  ["Do you offer faith-informed counseling?", "Our values are informed by the Christian faith, and we welcome people of all beliefs and backgrounds. If you would like your faith considered in counseling, let us know so we can discuss a clinician match."],
  ["What languages do you offer?", "Yes. StoneOak offers counseling in English and Spanish. Let us know your language preference when you reach out and we will match you with a clinician who can support you."],
  ["What happens during the first therapy session?", "Your clinician gets to know you, talks through what brought you in, explains privacy and confidentiality, and sets goals with you."],
  ["What are community services?", "Targeted case management, skills development training, and psychosocial rehabilitation for eligible individuals and families. Community services have a separate eligibility and Medicaid enrollment process. Ask about eligibility and availability."],
  ["Can a doctor, school, or agency refer someone?", "Yes. Use our Refer Someone page. Please make sure the person or their parent or guardian knows about the referral."],
  ["Is my information private?", "Yes. Client information is handled under HIPAA-compliant practices. Please do not send health details through the general contact form or email."],
  ["What should I do in an emergency?", "StoneOak’s website forms and voicemail are for routine inquiries. If you or someone else is in immediate danger, call 911. For a mental health crisis, you can also call or text 988."],
];

export const myths = [
  ["Myth: Therapy is only for people in crisis.", "Counseling can be proactive, preventative, and supportive."],
  ["Myth: Therapy is just paying someone to talk.", "Therapy involves evidence-based interventions, skill development, and individualized treatment goals."],
  ["Myth: Therapy, skills training, and case management are the same thing.", "Each service serves a distinct purpose in supporting mental health and daily functioning."],
  ["Myth: Virtual counseling is less effective than in-person counseling.", "Telehealth can be effective and convenient when clinically appropriate."],
];

export const navLinks = [
  ["Online Counseling", "/telehealth"],
  ["Therapy Approaches", "/therapy-approaches"],
  ["Insurance", "/insurance"],
  ["About", "/about"],
  ["Resources", "/blog"],
  ["Contact", "/contact"],
];
