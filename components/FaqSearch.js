"use client";

import { useMemo, useState } from "react";

export default function FaqSearch({ items }) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return term ? items.filter(([a, b]) => `${a} ${b}`.toLowerCase().includes(term)) : items;
  }, [q, items]);
  return (
    <>
      <label className="faq-search">
        <span className="visually-hidden">Search frequently asked questions</span>
        <input type="search" placeholder="Search questions, e.g. insurance, cost, online" value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <div className="accordion-list large">
        {shown.map(([question, answer]) => (
          <details key={question}><summary><h3 className="faq-q">{question}</h3></summary><p>{answer}</p></details>
        ))}
        {!shown.length && <p>No matching questions. Call 281-504-7187 and our team will help.</p>}
      </div>
    </>
  );
}
