import { site } from "@/lib/site";

// Direct link to one of StoneOak's secure JotForm forms ("counseling" or "community").
// Opens in a new tab so the visitor keeps their place on the site.
export default function SecureFormLink({ program, className = "text-link", children }) {
  const form = site.intakeForms[program];
  return (
    <a className={className} href={form.url} target="_blank" rel="noopener noreferrer" data-track={`jotform-${program}`}>
      {children || form.label}
      <span className="visually-hidden"> (secure form, opens in a new tab)</span>
    </a>
  );
}
