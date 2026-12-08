import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/site";

const links = [
  ["About", "/about"],
  ["Blog", "/blog"],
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
            <Image src="/images/stone-oak-logo-behavioral-health.png" alt="Stone Oak Behavioral Health" width={2164} height={727} priority />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/about">About</Link>
            <details className="nav-dropdown">
              <summary>Services</summary>
              <div className="nav-dropdown-panel">
                <Link className="nav-dropdown-all" href="/services">View All Services</Link>
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.navTitle}</Link>)}
              </div>
            </details>
            {links.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <Link className="button button-small desktop-cta" href="/start">Start Intake</Link>
          <details className="mobile-menu">
            <summary aria-label="Open navigation">Menu</summary>
            <nav aria-label="Mobile navigation">
              <Link href="/about">About</Link>
              <details className="mobile-services-menu">
                <summary>Services</summary>
                <Link href="/services">View All Services</Link>
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.navTitle}</Link>)}
              </details>
              {links.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
              <Link href="/start">Start Intake</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
