import Image from "next/image";
import Link from "next/link";

// Topic chips repeat the wording already in each service's description.
const TOPICS = {
  "adult-counseling": ["Anxiety", "Stress", "Depression", "Grief", "Life transitions", "Boundaries", "Relationships"],
  "child-teen-counseling": ["Mood", "Friendships", "School adjustment", "Stress", "Family strain"],
};
// The mapped adult photo (counseling-session.jpg) reads as a teen on a couch, so the card uses a clearly adult session photo from the same shoot set.
const PHOTO = { "adult-counseling": "/images/assessment-session.jpg" };
const WHO = { "adult-counseling": "Adults", "child-teen-counseling": "Children and teens" };

export default function CounselingCards({ services }) {
  return (
    <div className="cc">
      {services.map((s) => (
        <article className="cc-card" key={s.slug}>
          <Link className="cc-photo" href={`/services/${s.slug}`} tabIndex={-1} aria-hidden="true">
            <Image src={PHOTO[s.slug] || s.image} alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
            <span className="cc-who">{WHO[s.slug]}</span>
          </Link>
          <div className="cc-body">
            <h3><Link href={`/services/${s.slug}`}>{s.title}</Link></h3>
            <p>{s.short}</p>
            <ul className="cc-chips" aria-label="Common concerns">
              {(TOPICS[s.slug] || []).map((t) => <li key={t}>{t}</li>)}
            </ul>
            <Link className="cc-link" href={`/services/${s.slug}`}>Explore {s.title}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
