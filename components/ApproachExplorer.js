"use client";
import { useState } from "react";
import Link from "next/link";

export default function ApproachExplorer({ approaches }) {
  const [active, setActive] = useState(0);

  function onKey(e) {
    const n = approaches.length;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (active + 1) % n;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    document.getElementById(`ax-tab-${approaches[next].slug}`)?.focus();
  }

  return (
    <div className="ax">
      <div className="ax-tabs" role="tablist" aria-label="Therapy approaches" onKeyDown={onKey}>
        {approaches.map((a, i) => (
          <button
            key={a.slug}
            id={`ax-tab-${a.slug}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`ax-panel-${a.slug}`}
            tabIndex={i === active ? 0 : -1}
            className="ax-tab"
            onClick={() => setActive(i)}
          >
            <strong>{a.short}</strong>
            <span>{a.summary}</span>
          </button>
        ))}
      </div>
      <div className="ax-stage">
        {approaches.map((a, i) => (
          <div
            key={a.slug}
            id={`ax-panel-${a.slug}`}
            role="tabpanel"
            aria-labelledby={`ax-tab-${a.slug}`}
            hidden={i !== active}
            className="ax-panel"
          >
            <h3>{a.title}</h3>
            <p className="ax-detail">{a.detail}</p>
            <h4>Often used for</h4>
            <ul className="ax-chips">
              {a.helpsWith.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <Link className="text-link" href={`/therapy-approaches#${a.slug}`}>More about {a.short}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
