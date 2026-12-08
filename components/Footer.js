import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Image className="footer-logo" src="/images/stone-oak-logo-behavioral-health.png" alt="Stone Oak Behavioral Health" width={2164} height={727} />
          <p>Houston-based behavioral health support delivered through secure telehealth across Texas. No in-person services.</p>
          <p className="footer-note">Stone Oak is not an emergency department. For immediate danger, call 911. Call or text 988 for crisis support.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/about">About Us</Link>
          <Link href="/services">Services</Link>
          <Link href="/who-we-help">Who We Help</Link>
          <Link href="/support">Concerns We Address</Link>
          <Link href="/insurance">Insurance</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/refer-a-client">Refer a Client</Link>
          <Link href="/faq">FAQs</Link>
        </div>
        <div>
          <h2>Services</h2>
          {services.slice(0, 4).map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.navTitle}</Link>)}
        </div>
        <div>
          <h2>Connect</h2>
          <Link href="/start">Start Secure Intake</Link>
          <a href={site.phoneHref}>{site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>Houston, Texas</span>
          <span>Monday–Friday, 9 AM–5 PM</span>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Stone Oak Behavioral Health</span>
        <div>
          <Link href="/image-credits">Image Credits</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
    </footer>
  );
}
