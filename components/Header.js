import Image from "next/image";
import Link from "next/link";
import { navLinks, services, site } from "@/lib/site";

export default function Header() {
  return (
    <>
      <div className="crisis-bar">
        <div className="shell crisis-inner">
          <span>If you or someone else is in immediate danger, call <a href="tel:911">911</a>.</span>
          <span>You can also <a href="tel:988">call or text 988</a>. Our forms and voicemail are for routine inquiries.</span>
        </div>
      </div>
      <header className="site-header">
        <div className="shell nav-wrap">
          <Link href="/" className="brand" aria-label="StoneOak Behavioral Health home">
            <Image src="/images/stone-oak-logo.png" alt="StoneOak Behavioral Health logo" width={476} height={150} priority />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <details className="nav-dropdown">
              <summary>Services</summary>
              <div className="nav-dropdown-panel">
                <Link className="nav-dropdown-all" href="/services">View All Services</Link>
                <Link className="nav-dropdown-label" href="/telehealth">Online Counseling</Link>
                {services.filter((s) => s.program === "counseling").map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
                <Link className="nav-dropdown-label" href="/community-services">Community Services</Link>
                {services.filter((s) => s.program === "community").map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
                <Link className="nav-dropdown-all nav-dropdown-tool" href="/find-care">Not sure? Find the right support →</Link>
              </div>
            </details>
            {navLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <a className="header-phone" href={site.phoneHref} data-track="click-to-call">{site.phone}</a>
          <Link className="button button-small desktop-cta" href="/telehealth#request">Ask About Counseling</Link>
          <details className="mobile-menu">
            <summary aria-label="Open navigation">Menu</summary>
            <nav aria-label="Mobile navigation">
              <details className="mobile-services-menu">
                <summary>Services</summary>
                <Link href="/services">View All Services</Link>
                {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
              </details>
              <Link href="/community-services">Community Services</Link>
              <Link href="/find-care">Find the Right Support</Link>
              {navLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
              <Link href="/refer-a-client">Refer Someone</Link>
              <Link href="/faq">FAQs</Link>
              <Link href="/telehealth#request">Ask About Counseling</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
