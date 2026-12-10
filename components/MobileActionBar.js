import Link from "next/link";
import { site } from "@/lib/site";

export default function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Quick actions">
      <a className="button button-outline" href={site.phoneHref}>Call {site.phone}</a>
      <Link className="button" href="/start">Start Intake</Link>
    </nav>
  );
}
