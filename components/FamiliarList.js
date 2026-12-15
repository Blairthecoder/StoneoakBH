"use client";

import { useState } from "react";
import Link from "next/link";

// "Does this sound familiar?" statements as toggles. Picking any shows one next step.
// Nothing is stored or sent: the link only carries who the care is for, never the picks.
export default function FamiliarList({ items, cta, hint = "Tap any that sound like you." }) {
  const [picked, setPicked] = useState([]);
  const toggle = (item) => setPicked((p) => (p.includes(item) ? p.filter((x) => x !== item) : [...p, item]));
  const n = picked.length;
  return (
    <div className="sv-fam">
      <p className="sv-fam-hint">{hint}</p>
      <ul className="sv-statements">
        {items.map((item) => (
          <li key={item}>
            <button type="button" aria-pressed={picked.includes(item)} onClick={() => toggle(item)}>
              <span className="sv-fam-mark" aria-hidden="true" />
              <span>{item}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={n ? "sv-fam-reply is-on" : "sv-fam-reply"} aria-live="polite">
        {n > 0 && (
          <>
            <span>{n === 1 ? "One of these fits." : `${n} of these fit.`} {cta.note}</span>
            <Link href={cta.href}>{cta.label}</Link>
          </>
        )}
      </p>
    </div>
  );
}
