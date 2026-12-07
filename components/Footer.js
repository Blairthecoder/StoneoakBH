import Image from "next/image";
import Link from "next/link";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Image className="footer-logo" src="/images/stone-oak-logo.png" alt="Stone Oak Behavioral Health" width={476} height={150} />
          <p>{site.tagline} In-home, in-school, and community behavioral health services for children and families in Houston, Galveston, and the Texas Gulf Coast.</p>
          <p className="footer-note">Stone Oak is not an emergency service. For immediate danger, call 911. For a mental health crisis, call or text 988.</p>
        </div>
        <div>
          <h2>Services</h2>
          {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
        </div>
        <div>
          <h2>Get Started</h2>
          <Link href="/start">Start Secure Intake</Link>
          <Link href="/telehealth">Telehealth Across Texas</Link>
          <Link href="/insurance">Verify Insurance</Link>
          <Link href="/find-care">Find the Right Support</Link>
          <Link href="/refer-a-client">Refer a Client</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/blog">Resources</Link>
        </div>
        <div>
          <h2>Contact</h2>
          <address className="footer-nap">
            <strong>{site.name}</strong>
            <span>{site.city}, Texas</span>
            <a href={site.phoneHref} data-track="click-to-call">{site.phone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.hours}</span>
          </address>
          <Link href="/service-area">Service Area</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <div>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/image-credits">Image Credits</Link>
        </div>
      </div>
    </footer>
  );
}
