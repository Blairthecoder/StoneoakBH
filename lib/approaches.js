// Therapy approaches requested by the practice owner (Dec 2026).
// Which approaches a client receives depends on the matched clinician's training.
export const therapyApproaches = [
  {
    slug: "cbt",
    post: "cbt-for-anxiety-and-depression",
    short: "CBT",
    title: "Cognitive Behavioral Therapy (CBT)",
    summary: "Practical, skills-based therapy that connects thoughts, feelings, and behavior.",
    detail: "CBT helps clients notice unhelpful thought patterns, test them against real life, and build habits that change how they feel and act. Sessions are structured, goal-focused, and often include between-session practice.",
    helpsWith: ["Anxiety and worry", "Depression and low mood", "Panic and avoidance", "Stress", "Rumination and overthinking"],
  },
  {
    slug: "ti-cbt",
    post: "trauma-informed-cbt-for-children-and-teens",
    short: "TI-CBT",
    title: "Trauma-Informed CBT (TI-CBT)",
    summary: "Cognitive behavioral therapy delivered with an understanding of how trauma affects thoughts, emotions, and behavior.",
    detail: "TI-CBT builds safety and coping skills first, then helps clients gradually process difficult experiences at a pace set together. For children and teens, caregivers are involved so they can support progress at home.",
    helpsWith: ["Childhood and teen trauma", "Grief and loss", "Traumatic stress reactions", "Behavior changes after a difficult event", "Caregiver support"],
  },
  {
    slug: "dbt",
    post: "dbt-skills-for-emotion-regulation",
    short: "DBT",
    title: "Dialectical Behavior Therapy (DBT)",
    summary: "Skills for managing intense emotions, stress, and relationships.",
    detail: "DBT teaches concrete skills in mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness. It balances acceptance with change, which makes it useful when emotions feel too big to manage.",
    helpsWith: ["Emotional regulation", "Intense mood shifts", "Relationship conflict", "Self-harm urges", "Impulsive behavior"],
  },
  {
    slug: "act",
    post: "act-for-stress-and-overwhelm",
    short: "ACT",
    title: "Acceptance and Commitment Therapy (ACT)",
    summary: "Build psychological flexibility and act on what matters to you.",
    detail: "ACT helps clients make room for difficult thoughts and feelings instead of fighting them, then take steps guided by their values. It pairs mindfulness skills with clear, personal goals.",
    helpsWith: ["Chronic stress and overwhelm", "Perfectionism", "Life transitions", "Chronic pain and health-related stress", "Feeling stuck or unmotivated"],
  },
  {
    slug: "neurodivergent-affirming",
    post: "neurodivergent-affirming-therapy",
    short: "Neurodivergent-affirming",
    title: "Neurodivergent-Affirming Care",
    summary: "Support that respects how autistic, ADHD, and other neurodivergent minds work.",
    detail: "Neurodivergent-affirming care does not try to make clients seem neurotypical. Goals focus on understanding your wiring, reducing burnout and sensory overload, building supports that fit, and strengthening self-advocacy at home, school, and work. Parents and caregivers are included when helpful.",
    helpsWith: ["Autism and ADHD support", "Late diagnosis and identity", "Masking and burnout", "Sensory and executive-function challenges", "School and workplace self-advocacy"],
  },
];

export const approachFaqs = [
  ["Which therapy approach will I receive?", "Your clinician will recommend an approach based on your goals, age, and needs, and will explain it before you begin. Many clients benefit from a blend of approaches."],
  ["Is neurodivergent-affirming therapy only for people with a diagnosis?", "No. A formal diagnosis is not required. Self-identified and questioning clients, and parents who are noticing signs in their child, are welcome to ask."],
  ["Is TI-CBT only for children?", "No. Trauma-informed CBT is available for children, teens, and adults. For younger clients, caregivers are part of treatment."],
  ["Do you offer therapy in Spanish?", "Yes. StoneOak offers counseling in English and Spanish. Tell us your language preference when you reach out and we will match you accordingly."],
  ["Can I request a specific approach?", "Yes. Tell us which approach you are interested in when you ask about counseling, and we will confirm clinician availability and fit."],
];
