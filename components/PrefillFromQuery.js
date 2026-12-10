"use client";

import { useEffect } from "react";

// Prefills a form from the care path link, e.g. /telehealth?for=Myself&plan=Aetna#request.
// Values are matched against existing <option> text; nothing outside the list is accepted.
export default function PrefillFromQuery({ formName, map }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const form = document.querySelector(`form[name="${formName}"]`);
    if (!form) return;
    let filled = false;
    for (const [param, field] of Object.entries(map)) {
      const value = params.get(param);
      const el = form.elements.namedItem(field);
      if (!value || !el) continue;
      if (el.tagName === "SELECT") {
        const match = [...el.options].find((o) => o.text === value);
        if (match) { el.value = match.value || match.text; filled = true; }
      } else if (el.type === "hidden") { el.value = value; filled = true; }
    }
    if (filled) form.querySelector("input[name='first-name']")?.focus({ preventScroll: true });
  }, [formName, map]);
  return null;
}
