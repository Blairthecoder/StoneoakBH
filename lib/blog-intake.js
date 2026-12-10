// Posts built from the questions StoneOak's clients ask most (intake form, Q38).
// Educational only. Links use [text](/path) and render through RichText.

const D = "2026-12-10";
const CRISIS = "If you or someone else is in immediate danger, call 911. You can also call or text 988 for crisis support.";

export const intakePosts = [
  // ── Getting started ─────────────────────────────────────────
  {
    slug: "what-happens-in-your-first-therapy-session",
    service: "adult-counseling",
    keyword: "what happens in your first therapy session",
    title: "What Happens in Your First Therapy Session?",
    description: "What to expect in a first online therapy session, what your therapist may ask, and how to prepare so the appointment feels less uncertain.",
    category: "Adult Counseling",
    date: D,
    readTime: "5 Minute Read",
    intro: "Not knowing what to expect is one of the most common reasons people put off therapy. A first session is mostly a conversation. Your therapist wants to understand what brought you in and what you hope will change.",
    sections: [
      { heading: "Before the Session", paragraphs: [
        "After you [ask about counseling](/services/adult-counseling), our team explains next steps, verifies insurance when applicable, and shares a secure link for your online visit. Choose a private, quiet space and test your camera and microphone ahead of time.",
      ] },
      { heading: "What Your Therapist May Ask", paragraphs: [
        "Expect questions about what is going on now, how long it has been happening, how it affects sleep, work, school, or relationships, and what support you already have. You decide how much to share, and it is fine to say you are not ready to talk about something yet.",
        "Your therapist will also explain confidentiality and its limits, how sessions work online, and how often you may meet.",
      ] },
      { heading: "Setting Goals Together", paragraphs: [
        "Toward the end of the first session, you and your therapist start to outline goals. These can be simple, such as sleeping better, worrying less, or communicating more calmly at home. Goals are reviewed and adjusted over time.",
      ] },
      { heading: "Questions You Can Ask", paragraphs: [
        "It is okay to ask your therapist about their approach, what a typical session looks like, and how you will know if therapy is helping. Finding a good fit matters. Read [how to find the right therapist](/blog/how-to-find-the-right-therapist) for more.",
      ] },
    ],
    faqs: [
      ["How long is a first therapy session?", "First sessions are often a little longer than follow-up visits. Our team will tell you what to expect when you schedule."],
      ["Do I have to talk about everything in the first session?", "No. You choose what to share and when. Building trust takes time."],
      ["Can my first session be online?", "Yes. StoneOak counseling is provided online for clients located anywhere in Texas."],
    ],
  },
  {
    slug: "how-to-find-the-right-therapist",
    service: "adult-counseling",
    keyword: "how to find the right therapist",
    title: "How to Find the Right Therapist for You",
    description: "Practical questions to ask, what fit really means, and how StoneOak matches clients with a clinician based on needs, availability, and expertise.",
    category: "Adult Counseling",
    date: D,
    readTime: "5 Minute Read",
    intro: "The relationship between you and your therapist is one of the most important parts of counseling. You do not need to find the perfect person on the first try, but a few questions can point you in the right direction.",
    sections: [
      { heading: "Start With What You Want Help With", paragraphs: [
        "Write down what has been hardest lately, such as anxiety, stress, grief, relationships, or a child’s behavior. This helps match you with someone who has relevant experience.",
      ] },
      { heading: "Check the Practical Details", paragraphs: [
        "Ask whether the therapist accepts your insurance, whether sessions are online or in person, and what scheduling looks like. With [online counseling](/telehealth), you can meet with a Texas clinician from home without a commute.",
      ] },
      { heading: "Pay Attention to Fit", paragraphs: [
        "After a few sessions, ask yourself whether you feel heard, whether the therapist explains things clearly, and whether you are working toward goals you care about. If something does not feel right, it is okay to say so.",
      ] },
      { heading: "How StoneOak Matches Clients", paragraphs: [
        "At StoneOak, clients are matched with a clinician based on needs, clinician availability, and expertise. Tell us what matters to you when you [ask about counseling](/contact). New to therapy? Read [what happens in your first therapy session](/blog/what-happens-in-your-first-therapy-session).",
      ] },
    ],
    faqs: [
      ["Can I switch therapists if it is not a good fit?", "Yes. Let our team know, and we will talk with you about options."],
      ["Does StoneOak offer a free consultation?", "Yes. Contact us to ask about a free consultation and next steps."],
      ["Do you offer faith-integrated counseling?", "StoneOak is faith-based and welcomes clients of all backgrounds. Faith can be part of counseling when the client wants it."],
    ],
  },
  {
    slug: "is-it-therapy-or-just-a-rough-patch",
    service: "adult-counseling",
    keyword: "do I need therapy or is it a rough patch",
    title: "Do I Need Therapy, or Is It Just a Rough Patch?",
    description: "How to tell when stress, sadness, or worry is worth talking to a therapist about, and why you do not need to be in crisis to start counseling.",
    category: "Adult Counseling",
    date: D,
    readTime: "5 Minute Read",
    intro: "Everyone has hard seasons. Sometimes they pass on their own. Other times, they linger or start to affect daily life. You do not need a diagnosis or a crisis to talk with a therapist.",
    sections: [
      { heading: "Signs It May Be More Than a Rough Patch", paragraphs: [
        "Consider talking with someone if feelings last more than a couple of weeks, keep getting stronger, or make it harder to sleep, work, study, or connect with people you care about.",
        "Other signs include losing interest in things you usually enjoy, pulling away from friends or family, or relying more on alcohol or other ways to cope.",
      ] },
      { heading: "Therapy Can Help Before Things Get Worse", paragraphs: [
        "Many people start counseling to manage stress, work through a life change, or understand a pattern they keep repeating. Starting early can make it easier to build skills before problems grow.",
      ] },
      { heading: "A Low-Pressure Way to Start", paragraphs: [
        "[Online counseling](/services/adult-counseling) lets you meet with a therapist from home. If you are not sure, ask about a free consultation and talk it through with our team. You may also find [why am I anxious when everything is fine?](/blog/why-am-i-anxious-when-everything-is-fine) helpful.",
        CRISIS,
      ] },
    ],
    faqs: [
      ["Do I need a diagnosis to start therapy?", "No. Many people start counseling for stress, life changes, or relationship concerns."],
      ["How long do people usually stay in therapy?", "It varies. Some people meet for a short time to work on a specific goal, and others continue longer. Your plan is reviewed with you."],
      ["Is online therapy a good place to start?", "For many adults, yes. It removes the commute and can make it easier to keep appointments."],
    ],
  },
  {
    slug: "why-am-i-anxious-when-everything-is-fine",
    service: "adult-counseling",
    keyword: "why am I anxious when everything is fine",
    title: "Why Am I Anxious When Everything Is Fine?",
    description: "Why anxiety can show up when life looks calm, what may be behind it, and practical steps that help, including when to talk to a therapist.",
    category: "Adult Counseling",
    date: D,
    readTime: "5 Minute Read",
    intro: "It can be confusing to feel on edge when nothing seems wrong. Anxiety does not always need an obvious trigger, and feeling it does not mean something is wrong with you.",
    sections: [
      { heading: "Why It Happens", paragraphs: [
        "After a long stretch of stress, the body can stay on alert even when things settle down. Past experiences, ongoing worry about the future, poor sleep, caffeine, and changes in routine can all play a part.",
      ] },
      { heading: "What Can Help Right Now", paragraphs: [
        "Slow breathing, a short walk, limiting caffeine, and regular sleep can lower the physical feeling of anxiety. Writing down worries can make them feel more manageable. If racing thoughts are part of it, read [how to stop overthinking](/blog/how-to-stop-overthinking).",
      ] },
      { heading: "When to Talk to Someone", paragraphs: [
        "If anxiety is frequent, hard to shake, or getting in the way of work, sleep, or relationships, a therapist can help you understand the pattern and practice tools that fit your life. [Online adult counseling](/services/adult-counseling) is available anywhere in Texas.",
        CRISIS,
      ] },
    ],
    faqs: [
      ["Is it normal to feel anxious for no reason?", "Yes, many people experience this. A therapist can help you understand what may be contributing."],
      ["Can online therapy help with anxiety?", "Many people work on anxiety in online therapy. Your therapist will check in about how sessions are going."],
      ["Should I see a doctor about anxiety?", "If you have physical symptoms or health concerns, talk with your primary care doctor as well."],
    ],
  },
  {
    slug: "how-to-stop-overthinking",
    service: "adult-counseling",
    keyword: "how to stop overthinking",
    title: "How to Stop Overthinking: Practical Steps That Help",
    description: "Simple, practical ways to interrupt overthinking and rumination, and how counseling can help when racing thoughts keep coming back.",
    category: "Adult Counseling",
    date: D,
    readTime: "4 Minute Read",
    intro: "Overthinking often feels like problem-solving, but it usually keeps you stuck in the same loop. The goal is not to stop thinking. It is to notice the loop and step out of it.",
    sections: [
      { heading: "Notice the Loop", paragraphs: [
        "Ask yourself: am I solving a problem or replaying it? If you have gone over the same thought several times with no new answer, it is a loop.",
      ] },
      { heading: "Try a Few Simple Tools", paragraphs: [
        "Set a short daily worry time and save worries for it. Write thoughts down to get them out of your head. Shift attention to something hands-on, like cooking, a walk, or a call with a friend. Ask what you would tell a friend in the same situation.",
      ] },
      { heading: "When Overthinking Is Wearing You Down", paragraphs: [
        "If overthinking affects sleep, focus, or relationships, counseling can help you understand what drives it and practice new responses. Overthinking is often tied to anxiety; see [why am I anxious when everything is fine?](/blog/why-am-i-anxious-when-everything-is-fine) or [ask about adult counseling](/services/adult-counseling).",
      ] },
    ],
    faqs: [
      ["Is overthinking a sign of anxiety?", "It can be. A therapist can help you understand what is behind it."],
      ["Can therapy help with overthinking?", "Many people work on overthinking in counseling by learning to notice thought patterns and respond differently."],
      ["What if overthinking keeps me up at night?", "Try writing worries down before bed and keeping a consistent sleep routine. If it continues, talk with a therapist or your doctor."],
    ],
  },
  {
    slug: "why-am-i-mentally-exhausted",
    service: "adult-counseling",
    keyword: "why am I mentally exhausted",
    title: "Why Am I So Mentally Exhausted?",
    description: "Common reasons for mental exhaustion, how it differs from ordinary tiredness, and steps that help, including when to talk with a counselor.",
    category: "Adult Counseling",
    date: D,
    readTime: "5 Minute Read",
    intro: "Mental exhaustion can feel like being tired all the time, even after rest. It often builds slowly from carrying too much for too long.",
    sections: [
      { heading: "Common Causes", paragraphs: [
        "Long-term stress, caregiving, work pressure, grief, poor sleep, and constant decision-making can drain mental energy. Anxiety and low mood can also show up as exhaustion.",
      ] },
      { heading: "Signs to Watch For", paragraphs: [
        "Trouble focusing, irritability, feeling numb or detached, dreading simple tasks, and pulling away from people are common signs. If these last for weeks, it is worth paying attention.",
      ] },
      { heading: "What Helps", paragraphs: [
        "Small changes add up: protect sleep, take short breaks, say no where you can, and share the load with people you trust. Notice what drains you and what restores you.",
        "Counseling can help you sort through what is weighing on you and build a plan that fits real life. [Online adult counseling](/services/adult-counseling) means no commute on a day you are already running low. Not sure if you need it? Read [do I need therapy or is it a rough patch?](/blog/is-it-therapy-or-just-a-rough-patch)",
      ] },
    ],
    faqs: [
      ["Is mental exhaustion the same as burnout?", "They overlap. Burnout is often tied to work or caregiving. A counselor can help you understand what you are experiencing."],
      ["Should I see a doctor?", "If exhaustion is new, severe, or comes with physical symptoms, check in with your primary care doctor."],
      ["Can online therapy help if I am too tired to go anywhere?", "Yes. Online counseling lets you meet from home, which can make it easier to keep appointments."],
    ],
  },
  {
    slug: "how-childhood-trauma-affects-adults",
    service: "adult-counseling",
    keyword: "how childhood trauma affects adults",
    title: "How Can Childhood Trauma Affect You as an Adult?",
    description: "Ways painful childhood experiences can show up in adult life, and how counseling can support healing at your own pace.",
    category: "Adult Counseling",
    date: D,
    readTime: "6 Minute Read",
    intro: "Painful experiences in childhood can shape how adults think, feel, and relate to others. Understanding these patterns is often the first step toward changing them.",
    sections: [
      { heading: "How It Can Show Up", paragraphs: [
        "Some adults notice strong reactions to stress, trouble trusting others, difficulty setting boundaries, persistent worry, or feeling disconnected from their emotions. Others notice patterns repeating in relationships.",
        "Everyone’s experience is different. These patterns are understandable responses, not personal failures.",
      ] },
      { heading: "Healing Happens at Your Pace", paragraphs: [
        "In counseling, you do not have to share everything at once. A therapist helps you build safety and coping skills first, then explore past experiences when you are ready.",
      ] },
      { heading: "Getting Support", paragraphs: [
        "StoneOak offers [online adult counseling](/services/adult-counseling) for clients anywhere in Texas. Clients are matched with a clinician based on needs, availability, and expertise. Read [how to find the right therapist](/blog/how-to-find-the-right-therapist).",
        CRISIS,
      ] },
    ],
    faqs: [
      ["Is it too late to work through childhood experiences as an adult?", "No. Many adults begin counseling later in life and find it helpful."],
      ["Do I have to talk about my past in the first session?", "No. You decide what to share and when."],
      ["Can trauma-related concerns be addressed in online therapy?", "Many people work on these concerns online. Your therapist will talk with you about what fits your needs."],
    ],
  },
  {
    slug: "why-wont-my-teenager-talk-to-me",
    service: "child-teen-counseling",
    keyword: "my teenager won't talk to me",
    title: "Why Won’t My Teenager Talk to Me?",
    description: "Why teens pull back from parents, how to open the door to conversation without pressure, and when counseling may help.",
    category: "Child & Teen Counseling",
    date: D,
    readTime: "5 Minute Read",
    intro: "Many parents feel shut out as their child gets older. Some distance is a normal part of growing up, but it can still be painful and worrying.",
    sections: [
      { heading: "Why Teens Pull Back", paragraphs: [
        "Teens are building independence and often turn to friends first. They may also worry about being judged, lectured, or getting in trouble. Stress at school, social media, and changes in mood can add to it.",
      ] },
      { heading: "Ways to Open the Door", paragraphs: [
        "Talk side by side, such as in the car or while cooking, instead of face to face. Listen more than you advise. Ask open questions and accept short answers. Let them know you are available without pushing.",
      ] },
      { heading: "When to Get Support", paragraphs: [
        "If your teen seems withdrawn for weeks, stops doing things they used to enjoy, or their grades, sleep, or eating change, it may help to talk with a counselor. A neutral adult can sometimes reach a teen in ways a parent cannot. Read [how do I know if my child needs therapy?](/blog/signs-your-child-may-need-behavioral-health-support)",
        "[Online child and teen counseling](/services/child-teen-counseling) lets your teen meet from a private space at home. " + CRISIS,
      ] },
    ],
    faqs: [
      ["Is it normal for teens to stop talking to parents?", "Some distance is normal. Sudden or long-lasting changes are worth paying attention to."],
      ["Will a counselor tell me what my teen says?", "Counselors explain confidentiality and its limits, including safety concerns, at the start. Parents receive appropriate updates."],
      ["What if my teen does not want counseling?", "Hesitation is common. Online sessions from home can feel less intimidating. Ask our team about next steps."],
    ],
  },

  // ── Online therapy ─────────────────────────────────────────
  {
    slug: "does-online-therapy-work",
    service: null,
    topic: "telehealth",
    keyword: "does online therapy work",
    title: "Does Online Therapy Work?",
    description: "What research and experience say about online therapy, who it tends to fit, and how to get the most from video counseling in Texas.",
    category: "Online Therapy",
    date: D,
    readTime: "5 Minute Read",
    intro: "Online therapy has become a common way to get counseling. For many people, meeting by secure video can work well, and it removes barriers like traffic, travel time, and waiting rooms.",
    sections: [
      { heading: "What the Research Says", paragraphs: [
        "Studies have found that video counseling can be helpful for many common concerns, such as anxiety, stress, and low mood. What matters most is often the same as in person: a good fit with your therapist and consistent sessions.",
      ] },
      { heading: "Who Online Therapy Often Fits", paragraphs: [
        "Busy adults, parents, teens who feel more comfortable at home, and people without easy transportation often find online therapy easier to keep up with. See the [benefits of telehealth](/blog/benefits-of-telehealth-behavioral-health).",
      ] },
      { heading: "When Another Option May Be Better", paragraphs: [
        "Online therapy is not emergency care. " + CRISIS + " If online sessions are not a good fit, our team can talk with you about next steps.",
      ] },
      { heading: "Getting Started With StoneOak", paragraphs: [
        "StoneOak offers [online counseling](/telehealth) for children, teens, and adults located anywhere in Texas. Learn [how telehealth works in Texas](/blog/how-telehealth-behavioral-health-works-in-texas) or read [does insurance cover online therapy?](/blog/does-insurance-cover-online-therapy)",
      ] },
    ],
    faqs: [
      ["Is online therapy as private as in-person therapy?", "Sessions use secure video. Choose a private spot and use headphones if others are home."],
      ["What do I need for online therapy?", "A phone, tablet, or computer with a camera, a reliable internet connection, and a private space."],
      ["Can I do online therapy if I live outside Houston?", "Yes. StoneOak counseling is available to clients located anywhere in Texas."],
    ],
  },

  // ── Insurance & cost ────────────────────────────────────────
  {
    slug: "does-insurance-cover-online-therapy",
    service: null,
    topic: "insurance",
    keyword: "does insurance cover online therapy",
    title: "Does Insurance Cover Online Therapy?",
    description: "How insurance coverage for online counseling works, what to ask your plan, and which plans StoneOak accepts for counseling in Texas.",
    category: "Insurance",
    date: D,
    readTime: "5 Minute Read",
    intro: "Many health plans cover counseling by video, but benefits vary by plan. A few questions can help you understand what to expect before your first session.",
    sections: [
      { heading: "Plans StoneOak Accepts for Counseling", paragraphs: [
        "For online counseling, StoneOak accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Ask about additional payment options. Medicaid community services have a separate eligibility process; see [community services](/community-services).",
      ] },
      { heading: "Questions to Ask Your Plan", paragraphs: [
        "Ask whether telehealth counseling is covered, whether the provider is in network, whether you have a deductible or copay, and whether there are visit limits.",
      ] },
      { heading: "Let Us Check for You", paragraphs: [
        "Request a free [insurance verification](/insurance) and our team will review your benefits before you start. Coverage is confirmed for each client and is not guaranteed by the plan name alone. For a broader look, read [how much does therapy cost?](/blog/how-much-does-therapy-cost)",
      ] },
    ],
    faqs: [
      ["Does Aetna cover online therapy?", "Many Aetna plans include telehealth counseling, but benefits vary. We verify your specific plan."],
      ["Does Medicaid cover StoneOak counseling?", "StoneOak counseling currently accepts Aetna, Cigna, and BCBS of Texas. Medicaid applies to community services, which have a separate eligibility process."],
      ["Is insurance verification free?", "Yes. Request a free verification on our Insurance page."],
    ],
  },
  {
    slug: "how-much-does-therapy-cost",
    service: null,
    topic: "insurance",
    keyword: "how much does therapy cost",
    title: "How Much Does Therapy Cost? What Texas Clients Should Know",
    description: "What affects the cost of therapy, how insurance changes what you pay, and how to get a clear answer before your first online session.",
    category: "Insurance",
    date: D,
    readTime: "5 Minute Read",
    intro: "Cost is one of the most common questions people ask before starting therapy. The honest answer is that it depends on your coverage and the type of service, but you can get a clear estimate before you begin.",
    sections: [
      { heading: "What Affects the Cost", paragraphs: [
        "Your insurance plan, deductible, copay or coinsurance, whether the provider is in network, and how often you meet all affect what you pay.",
      ] },
      { heading: "Using Insurance", paragraphs: [
        "For online counseling, StoneOak accepts Aetna, Cigna, and Blue Cross Blue Shield of Texas. Your out-of-pocket cost depends on your specific benefits. Read [does insurance cover online therapy?](/blog/does-insurance-cover-online-therapy)",
      ] },
      { heading: "Other Payment Options", paragraphs: [
        "If you do not have one of these plans, ask about additional payment options. Our team will explain what is available before you schedule.",
      ] },
      { heading: "Get a Clear Answer First", paragraphs: [
        "Request a free [insurance verification](/insurance) or [contact us](/contact) to ask about a free consultation. Knowing the cost up front makes it easier to commit to care.",
      ] },
    ],
    faqs: [
      ["Will I know what I owe before my first session?", "Our team verifies benefits and explains what we find before you start. Final payment is determined by your plan."],
      ["Do you offer a free consultation?", "Yes. Contact us to ask about a free consultation."],
      ["Is online therapy cheaper than in-person therapy?", "Costs depend on your plan. Online therapy can also save on travel time and transportation."],
    ],
  },
];
