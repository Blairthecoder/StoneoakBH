"use client";

import { useEffect, useRef, useState } from "react";
import { logoDims } from "@/lib/site";

// The four facts under the hero. Each gets a line icon; the roots-style connector
// draws between them once, when the strip scrolls into view. Static if motion is reduced.

const icons = {
  video: <><rect x="3" y="8" width="18" height="16" rx="3" /><path d="M21 14l8-4.5v13L21 18" /></>,
  clock: <><circle cx="16" cy="16" r="11" /><path d="M16 9v7l5 3" /></>,
  shield: <><path d="M16 4l10 4v8c0 6-4.5 10-10 12C10.5 26 6 22 6 16V8z" /><path d="M11.5 16l3 3 6-6" /></>,
  sprout: <><path d="M16 28V13" /><path d="M16 18c-6 0-9-3-9-8 6 0 9 3 9 8z" /><path d="M16 14c0-5 3-8 9-8 0 5-3 8-9 8z" /></>,
};

export default function FactsStrip({ facts }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="trust-strip facts" aria-label="Highlights">
      <ul ref={ref} className={seen ? "shell facts-list is-seen" : "shell facts-list"}>
        {facts.map((f, i) => (
          <li key={f.title} style={{ "--i": i }}>
            <span className="facts-badge" aria-hidden="true">
              <svg viewBox="0 0 32 32" focusable="false">{icons[f.icon]}</svg>
            </span>
            <div>
              <strong>{f.title}</strong>
              <span>{f.text}</span>
              {f.logos && (
                <span className="facts-logos">
                  {f.logos.map((l) => <img key={l.name} src={l.src} {...logoDims(l.src)} loading="lazy" decoding="async" alt={l.name} />)}
                </span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
