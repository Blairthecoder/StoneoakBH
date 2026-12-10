import Link from "next/link";

// Renders a paragraph with inline [text](/path) internal links.
export default function RichText({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, m, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(<Link key={i++} className="inline-link" href={m[2]}>{m[1]}</Link>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <p>{parts}</p>;
}

export const plainText = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
