import Link from "next/link";
import { site } from "@/lib/site";

export default function StickyMobileCTA() {
  return (
    <div className="sticky-cta" role="region" aria-label="Quick contact">
      <a href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
      <Link href="/telehealth#request">Ask about counseling</Link>
    </div>
  );
}
