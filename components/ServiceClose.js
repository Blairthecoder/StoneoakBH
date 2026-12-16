import Link from "next/link";
import { site } from "@/lib/site";

// Closing block for the services pages. One clear action, the phone number at full size,
// and the facts a visitor can check (licensed clinicians, NPI) instead of a generic CTA band.
export default function ServiceClose({ community = false, primary, email = false }) {
  const [label, href] = primary || (community ? ["Ask about eligibility", "/start"] : ["Ask about counseling", "/telehealth#request"]);
  return (
    <section className="sv-close" aria-labelledby="sv-close-title">
      <div className="shell sv-close-grid">
        <div className="sv-close-main">
          <h2 id="sv-close-title">Support starts with a conversation</h2>
          <p>{community
            ? "Community services have a separate eligibility process. Our team explains each step and current availability."
            : "No wait list for online counseling. Ask about a free consultation and we will verify your benefits before you start."}</p>
          <div className="sv-close-actions">
            <Link className="button button-light" href={href}>{label}</Link>
            <a className="sv-close-phone" href={site.phoneHref} data-track="click-to-call"><span>Or call</span> {site.phone}</a>
          </div>
          <p className="sv-close-hours">{site.hours}.{email && <> Email <a href={`mailto:${site.email}`}>{site.email}</a>.</>}{community
            ? <> Looking for counseling instead? <Link href="/telehealth#request">Ask about counseling</Link></>
            : <> Referring a client? <Link href="/refer-a-client">Refer someone</Link></>}</p>
        </div>
        <ul className="sv-close-facts">
          <li><strong>Texas-licensed clinicians</strong><span>Matched to your needs, availability, and expertise.</span><Link href="/clinicians">How we match you</Link></li>
          <li><strong>Registered provider</strong><span>NPI {site.npi}, listed with CMS.</span><a href={site.npiRegistryUrl} target="_blank" rel="noreferrer">Verify our NPI</a></li>
          {community
            ? <li><strong>Referring someone?</strong><span>Schools, doctors, and agencies can refer with permission.</span><Link href="/refer-a-client">Refer someone</Link></li>
            : <li><strong>Medicaid community services</strong><span>Separate program in Greater Houston.</span><Link href="/community-services">Explore community services</Link></li>}
        </ul>
      </div>
    </section>
  );
}
