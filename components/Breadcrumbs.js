import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export default function Breadcrumbs({ items }) {
  return (
    <>
      <div className="breadcrumb-bar"><nav className="breadcrumbs shell" aria-label="Breadcrumb">
        <ol>
          <li><Link href="/">Home</Link></li>
          {items.map(([name, path], i) => (
            <li key={path}>{i === items.length - 1 ? <span aria-current="page">{name}</span> : <Link href={path}>{name}</Link>}</li>
          ))}
        </ol>
      </nav></div>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}
