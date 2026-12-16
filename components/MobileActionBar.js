import { site } from "@/lib/site";
import IntakeCTA from "@/components/IntakeCTA";

export default function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Quick actions">
      <a className="button button-outline" href={site.phoneHref}>Call {site.phone}</a>
      <IntakeCTA />
    </nav>
  );
}
