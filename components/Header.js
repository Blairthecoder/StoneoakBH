import Image from "next/image";
import Link from "next/link";
import { navLinks, services, site } from "@/lib/site";

export default function Header() {
  return (
    <>
      <div className="crisis-bar">
        <div className="shell crisis-inner">
          <span>In immediate danger? Call <a href="tel:911">911</a>.</span>
          <span>Mental health crisis? <a href="tel:988">Call or text 988</a> (24/7). Stone Oak is not an emergency service.</span>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-wrap">
          <Link href="/" className="brand" aria-label="Stone Oak Behavioral Health home">
            <Image src="/images/stone-oak-logo.png" alt="Stone Oak Behavioral Health logo" width={476} height={150} priority />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <details className="nav-dropdown">
              <summary>Services</summary>
              <div className="nav-dropdown-panel">
                <Link className="nav-dropdown-all" href="/services">View All Services</Link>
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
                <Link className="nav-dropdown-all nav-dropdown-tool" href="/find-care">Not sure? Find the right support →</Link>
              </div>
            </details>
            {navLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <a className="header-phone" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>
          <Link className="button button-small desktop-cta" href="/start">Start Intake</Link>
          <details className="mobile-menu">
            <summary aria-label="Open navigation">Menu</summary>
            <nav aria-label="Mobile navigation">
              <details className="mobile-services-menu">
                <summary>Services</summary>
                <Link href="/services">View All Services</Link>
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
              </details>
              <Link href="/find-care">Find the Right Support</Link>
              {navLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
              <Link href="/refer-a-client">Refer a Client</Link>
              <Link href="/faq">FAQs</Link>
              <Link href="/start">Start Intake</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
