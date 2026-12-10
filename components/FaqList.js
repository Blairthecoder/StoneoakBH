export default function FaqList({ items, large = false, headingLevel = "h3" }) {
  const H = headingLevel;
  return (
    <div className={`accordion-list${large ? " large" : ""}`}>
      {items.map(([q, a]) => (
        <details key={q}>
          <summary><H className="faq-q">{q}</H></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
