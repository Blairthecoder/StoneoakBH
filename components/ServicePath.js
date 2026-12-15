"use client";

import { useEffect, useRef, useState } from "react";

// The steps of a service as a vertical path. The root line grows down the steps once,
// when the list scrolls into view. Static when motion is reduced (see CSS).
export default function ServicePath({ steps }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ol ref={ref} className={seen ? "sv-path is-seen" : "sv-path"}>
      {steps.map(([title, text], i) => (
        <li key={title} style={{ "--i": i }}>
          <span className="sv-path-node" aria-hidden="true">{i + 1}</span>
          <div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
