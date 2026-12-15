"use client";

import { useEffect, useState } from "react";

// Sticky index for the therapy approaches page. Highlights the approach in view.
export default function ApproachIndex({ items }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => !e.isIntersecting).forEach((e) => setActive((cur) => (cur === e.target.id ? null : cur)));
      entries.filter((e) => e.isIntersecting).forEach((e) => setActive(e.target.id));
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="ta-index" aria-label="Therapy approaches on this page">
      <ul className="shell">
        {items.map(([id, label]) => (
          <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
