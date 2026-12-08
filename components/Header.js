"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { services } from "@/lib/site";

const links = [
  ["About", "/about"],
  ["Blog", "/blog"],
  ["For Referrers", "/refer-a-client"],
  ["FAQs", "/faq"],
  ["Contact", "/contact"],
];

export default function Header() {
  const desktopServicesMenu = useRef(null);
  const mobileMenu = useRef(null);
  const mobileServicesMenu = useRef(null);

  const closeDesktopServices = () => {
    if (desktopServicesMenu.current) desktopServicesMenu.current.open = false;
  };

  const closeMobileNavigation = () => {
    if (mobileServicesMenu.current) mobileServicesMenu.current.open = false;
    if (mobileMenu.current) mobileMenu.current.open = false;
  };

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
            <details className="nav-dropdown" ref={desktopServicesMenu}>
              <summary>Services</summary>
              <div className="nav-dropdown-panel">
                <Link className="nav-dropdown-all" href="/services" onClick={closeDesktopServices}>View All Services</Link>
                <div className="nav-dropdown-guides">
                  <Link href="/who-we-help" onClick={closeDesktopServices}>Who We Help</Link>
                  <Link href="/support" onClick={closeDesktopServices}>Concerns We Address</Link>
                </div>
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeDesktopServices}>{service.navTitle}</Link>)}
              </div>
            </details>
            <Link href="/insurance">Insurance</Link>
            {links.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <Link className="button button-small desktop-cta" href="/start">Start Intake</Link>
          <details className="mobile-menu" ref={mobileMenu}>
            <summary aria-label="Open navigation">Menu</summary>
            <nav aria-label="Mobile navigation">
              <Link href="/about" onClick={closeMobileNavigation}>About</Link>
              <details className="mobile-services-menu" ref={mobileServicesMenu}>
                <summary>Services</summary>
                <Link href="/services" onClick={closeMobileNavigation}>View All Services</Link>
                <Link href="/who-we-help" onClick={closeMobileNavigation}>Who We Help</Link>
                <Link href="/support" onClick={closeMobileNavigation}>Concerns We Address</Link>
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeMobileNavigation}>{service.navTitle}</Link>)}
              </details>
              <Link href="/insurance" onClick={closeMobileNavigation}>Insurance</Link>
              {links.slice(1).map(([label, href]) => <Link key={href} href={href} onClick={closeMobileNavigation}>{label}</Link>)}
              <Link href="/start" onClick={closeMobileNavigation}>Start Intake</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
