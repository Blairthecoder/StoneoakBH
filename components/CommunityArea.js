import Link from "next/link";

const PLACES = [
  { name: "Humble", x: 292, y: 108, anchor: "start" },
  { name: "Spring", x: 214, y: 62, anchor: "start" },
  { name: "Katy", x: 92, y: 212, anchor: "end" },
];

export default function CommunityArea({ services, delivery }) {
  return (
    <div className="ca">
      <figure className="ca-map">
        <svg viewBox="0 0 400 340" role="img" aria-label="Schematic of the Greater Houston service area: Houston at the center with Humble, Spring, and Katy nearby">
          <g fill="none" stroke="#9caf88" strokeOpacity=".55">
            <circle cx="200" cy="180" r="52" />
            <circle cx="200" cy="180" r="102" strokeDasharray="3 7" />
            <circle cx="200" cy="180" r="152" strokeDasharray="3 7" strokeOpacity=".35" />
            <path d="M40 250C120 232 150 190 200 180S300 120 372 96" strokeOpacity=".3" strokeWidth="2" />
            <path d="M200 20C206 90 192 130 200 180S214 270 206 330" strokeOpacity=".3" strokeWidth="2" />
          </g>
          {PLACES.map((p) => (
            <g key={p.name}>
              <circle cx={p.x} cy={p.y} r="6" fill="#f1c9b2" />
              <text x={p.x + (p.anchor === "end" ? -14 : 14)} y={p.y + 5} textAnchor={p.anchor} fill="white" fontSize="17">{p.name}</text>
            </g>
          ))}
          <circle cx="200" cy="180" r="13" fill="#d97b4f" fillOpacity=".28" />
          <circle cx="200" cy="180" r="8" fill="#f1c9b2" />
          <text x="200" y="250" textAnchor="middle" fill="white" fontSize="24" fontFamily="var(--font-serif), Georgia, serif">Houston</text>
        </svg>
        <figcaption>Greater Houston and surrounding areas. Schematic, not to scale.</figcaption>
      </figure>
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
