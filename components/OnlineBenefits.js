import { onlineBenefits } from "@/lib/telehealth";

const ICONS = {
  home: <path d="M4 11.5 12 5l8 6.5M6.5 10v9h11v-9M10 19v-5h4v5" />,
  calendar: <><rect x="4" y="6" width="16" height="14" rx="2" /><path d="M4 10.5h16M8.5 4v4M15.5 4v4M9 15l2 2 4-4" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.5v2" /></>,
  loop: <path d="M19 12a7 7 0 0 1-12 4.9M5 12a7 7 0 0 1 12-4.9M17.5 4v3.5H14M6.5 20v-3.5H10" />,
};

export default function OnlineBenefits({ title, lede, children }) {
  return (
    <section className="section soft-section ob">
      <div className="shell ob-grid">
        <div className="ob-intro">
          <h2>{title}</h2>
          {lede && <p>{lede}</p>}
          {children}
        </div>
        <ul className="ob-list">
          {onlineBenefits.map((b) => (
            <li key={b.title}>
              <span className="ob-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{ICONS[b.icon]}</svg></span>
              <div><strong>{b.title}</strong><span>{b.text}</span></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BenefitsRow() {
  return (
    <ul className="br" aria-label="Why online counseling">
      {onlineBenefits.map((b) => (
        <li key={b.title}>
          <span className="ob-icon" aria-hidden="true"><svg viewBox="0 0 24 24">{ICONS[b.icon]}</svg></span>
          <div><strong>{b.title}</strong><span>{b.text}</span></div>
        </li>
      ))}
    </ul>
  );
}
