import Link from "next/link";

// "What your first session looks like" for online counseling. Every line comes from facts
// already published on the site (telehealth FAQs, service pages, first-session guide).
const STEPS = [
  ["Before you meet", "We verify your benefits, confirm your appointment, and send a secure video link with simple instructions."],
  ["Getting connected", "Join from a private, quiet space on a phone, tablet, or computer. Your clinician confirms your identity, that you are located in Texas, and a phone number in case the connection drops."],
  ["Getting to know you", "Your clinician asks what brought you in and how it affects sleep, work, school, or relationships. You decide how much to share. Confidentiality and its limits are explained at the start."],
  ["Setting goals together", "You and your clinician outline goals, talk through the approach that fits, and decide how often to meet."],
  ["After the session", "Goals are reviewed and adjusted over time, and your clinician checks in about how sessions are going."],
];

// embedded: render inside another section (no section wrapper or shell).
export default function FirstSession({ id = "first-session", tone = "paper", embedded = false }) {
  const body = (
    <>
      <div className="fs-intro">
        <p className="eyebrow">Online counseling</p>
        <h2 id={`${id}-title`}>What Your First Session Looks Like</h2>
        <p>A first session is mostly a conversation. Knowing what happens ahead of time makes it easier to show up as you are.</p>
        <p className="fs-note">For children and teens, a parent or caregiver is nearby as appropriate, and caregivers receive guidance on supporting progress at home.</p>
        <Link className="text-link" href="/blog/what-happens-in-your-first-therapy-session">Read the full first-session guide</Link>
      </div>
      <ol className="fs-steps">
        {STEPS.map(([title, text], i) => (
          <li key={title}>
            <span className="fs-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </li>
        ))}
      </ol>
    </>
  );
  if (embedded) return <div className="fs-grid fs-embedded" id={id} role="region" aria-labelledby={`${id}-title`}>{body}</div>;
  return (
    <section className={`section fs-section tone-${tone}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="shell fs-grid">{body}</div>
    </section>
  );
}
