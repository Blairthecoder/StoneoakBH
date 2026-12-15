import Image from "next/image";
import Link from "next/link";

export default function CommunityArea({ services, delivery }) {
  return (
    <div className="ca">
      <div className="ca-photos">
        <div className="ca-photo-main"><Image src="/images/family-support.jpg" alt="A skills trainer reading with a group of children" fill sizes="(max-width: 900px) 100vw, 560px" /></div>
        <div className="ca-photo-inset"><Image src="/images/case-management-session.jpg" alt="A client speaking with a case manager" fill sizes="260px" /></div>
      </div>
      <div className="ca-body">
        <h2>Medicaid Community Services in Greater Houston</h2>
        <p>{delivery}, for eligible individuals. Eligibility is confirmed through a separate Medicaid process, so ask about availability for your area.</p>
        <ul className="ca-list">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}>
                <span><strong>{s.title}</strong><em>{s.short}</em></span>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="button button-outline" href="/community-services">Explore Community Services</Link>
      </div>
    </div>
  );
}
