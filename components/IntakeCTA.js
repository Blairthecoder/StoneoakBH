import { ctas } from "@/lib/site";

// Primary call to action: opens the counseling or community services JotForm in a new tab.
export default function IntakeCTA({ program = "counseling", className = "button", href, children, onClick }) {
  const cta = ctas[program];
  return (
    <a className={className || undefined} href={href || cta.href} target="_blank" rel="noopener noreferrer" data-track={`jotform-${program}`} onClick={onClick}>
      {children || cta.label}
      <span className="visually-hidden"> (secure form, opens in a new tab)</span>
    </a>
  );
}

export function CtaNote({ program = "counseling", className = "" }) {
  return <p className={`cta-note ${className}`.trim()}>{ctas[program].note}</p>;
}
