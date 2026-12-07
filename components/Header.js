import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  ["About", "/about"],
  ["Services", "/services"],
  ["For Referrers", "/refer-a-client"],
  ["FAQs", "/faq"],
  ["Contact", "/contact"],
];

export default function Header() {
  return (
    <>
      <div className="crisis-bar">
        <div className="shell crisis-inner">
          <span>In immediate danger? Call 911.</span>
          <a href="https://988lifeline.org/" target="_blank" rel="noreferrer">Call or text 988 for crisis support</a>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-wrap">
          <Link href="/" className="brand" aria-label="Stone Oak Behavioral Health home">
            <Image src="/images/stone-oak-logo.png" alt="Stone Oak Health and Wellness" width={476} height={150} priority />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <a className="button button-small desktop-cta" href={site.intakeUrl} target="_blank" rel="noreferrer">Start intake</a>
          <details className="mobile-menu">
            <summary aria-label="Open navigation">Menu</summary>
            <nav aria-label="Mobile navigation">
              {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
              <a href={site.intakeUrl} target="_blank" rel="noreferrer">Start intake</a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
