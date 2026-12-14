import Link from "next/link";

// Editor output can include markdown escapes (e.g. "1\." or "\*"); show the plain character.
const unescape = (text) => text.replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1");

// Renders text with inline [text](/path) links. Blank lines start a new paragraph.
export default function RichText({ text }) {
  return unescape(text).split(/\n\s*\n/).filter((p) => p.trim()).map((para, n) => {
    const parts = [];
    const re = /\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
    let last = 0, m, i = 0;
    while ((m = re.exec(para))) {
      if (m.index > last) parts.push(para.slice(last, m.index));
      const external = /^https?:/.test(m[2]);
      parts.push(external
        ? <a key={i++} className="inline-link" href={m[2]} target="_blank" rel="noreferrer">{m[1]}</a>
        : <Link key={i++} className="inline-link" href={m[2]}>{m[1]}</Link>);
      last = re.lastIndex;
    }
    if (last < para.length) parts.push(para.slice(last));
    return <p key={n}>{parts}</p>;
  });
}

export const plainText = (text) => unescape(text).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s*\n\s*/g, " ");
