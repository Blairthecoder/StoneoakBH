import Image from "next/image";
import Link from "next/link";
import SecureFormLink from "@/components/SecureFormLink";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Image className="footer-logo" src="/images/stoneoak-behavioral-health-logo-white.png" alt="StoneOak Behavioral Health" width={878} height={186} />
          <p>{site.tagline} Online counseling for children, teens, and adults anywhere in Texas, and Medicaid community services in Greater Houston.</p>
          <p className="footer-note">{site.crisis} You can also call or text 988.</p>
        </div>
        <div>
          <h2>Services</h2>
          {services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}
        </div>
        <div>
          <h2>Get Started</h2>
          <Link href="/telehealth#request">Ask about counseling</Link>
          <SecureFormLink program="counseling" className="" />
          <SecureFormLink program="community" className="" />
          <Link href="/telehealth">Online Counseling in Texas</Link>
          <Link href="/community-services">Community Services</Link>
          <Link href="/therapy-approaches">Therapy Approaches</Link>
          <Link href="/insurance">Verify Insurance</Link>
          <Link href="/find-care">Find the Right Support</Link>
          <Link href="/refer-a-client">Refer Someone</Link>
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
            <span>Serving Houston and surrounding areas, and all of Texas online</span>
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
