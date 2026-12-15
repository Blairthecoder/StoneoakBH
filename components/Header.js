"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { navLinks, services, site } from "@/lib/site";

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

  // Close the open menus on navigation, on Escape, and on a tap outside them (touch users have no hover-out).
  const pathname = usePathname();
  useEffect(() => {
    closeMobileNavigation();
    closeDesktopServices();
  }, [pathname]);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      const open = [mobileMenu.current, desktopServicesMenu.current].find((d) => d?.open);
      if (!open) return;
      open.open = false;
      open.querySelector("summary")?.focus();
    };
    const onPointer = (e) => {
      if (mobileMenu.current?.open && !mobileMenu.current.contains(e.target)) closeMobileNavigation();
      if (desktopServicesMenu.current?.open && !desktopServicesMenu.current.contains(e.target)) closeDesktopServices();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <>
      <div className="crisis-bar">
        <div className="shell crisis-inner">
          <span className="crisis-short">Emergency? Call <a href="tel:911">911</a> · Crisis: call or text <a href="tel:988">988</a></span>
          <span className="crisis-long">In immediate danger? Call <a href="tel:911">911</a>. For crisis support, <a href="tel:988">call or text 988</a>.</span>
          <span className="crisis-long crisis-phone">Questions? <a href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a> · Mon–Fri, 9 am–5 pm</span>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-wrap">
          <Link href="/" className="brand" aria-label="StoneOak Behavioral Health home">
            <Image src="/images/stoneoak-behavioral-health-logo.png" alt="StoneOak Behavioral Health logo" width={1170} height={248} priority />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <details className="nav-dropdown" ref={desktopServicesMenu}>
              <summary>Services</summary>
              <div className="nav-dropdown-panel">
                <Link className="nav-dropdown-all" href="/services" onClick={closeDesktopServices}>View All Services</Link>
                <Link className="nav-dropdown-label" href="/telehealth" onClick={closeDesktopServices}>Online Counseling</Link>
                {services.filter((s) => s.program === "counseling").map((service) => <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeDesktopServices}>{service.title}</Link>)}
                <Link className="nav-dropdown-label" href="/community-services" onClick={closeDesktopServices}>Community Services</Link>
                {services.filter((s) => s.program === "community").map((service) => <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeDesktopServices}>{service.title}</Link>)}
                <Link className="nav-dropdown-label" href="/therapy-approaches" onClick={closeDesktopServices}>Therapy Approaches</Link>
                <Link className="nav-dropdown-all nav-dropdown-tool" href="/find-care" onClick={closeDesktopServices}>Not sure? Find the right support</Link>
              </div>
            </details>
            {navLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <Link className="button button-small desktop-cta" href="/telehealth#request">Ask about counseling</Link>
          <details className="mobile-menu" ref={mobileMenu}>
            <summary aria-label="Site menu">Menu</summary>
            <nav aria-label="Mobile navigation">
              <details className="mobile-services-menu" ref={mobileServicesMenu}>
                <summary>Services</summary>
                <Link href="/services" onClick={closeMobileNavigation}>View All Services</Link>
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} onClick={closeMobileNavigation}>{service.navTitle || service.title}</Link>)}
              </details>
              <Link href="/community-services" onClick={closeMobileNavigation}>Community Services</Link>
              <Link href="/find-care" onClick={closeMobileNavigation}>Find the Right Support</Link>
              {navLinks.map(([label, href]) => <Link key={href} href={href} onClick={closeMobileNavigation}>{label}</Link>)}
              <Link href="/refer-a-client" onClick={closeMobileNavigation}>Refer Someone</Link>
              <Link href="/faq" onClick={closeMobileNavigation}>FAQs</Link>
              <a className="mobile-nav-phone" href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
              <Link className="mobile-nav-cta" href="/telehealth#request" onClick={closeMobileNavigation}>Ask about counseling</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
