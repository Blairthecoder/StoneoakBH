"use client";

import { usePathname } from "next/navigation";
import IntakeCTA from "@/components/IntakeCTA";
import { services, site } from "@/lib/site";

const communityPaths = ["/community-services", "/start/insurance/medicaid", ...services.filter((s) => s.program === "community").map((s) => `/services/${s.slug}`)];

export default function StickyMobileCTA() {
  const pathname = usePathname();
  const program = communityPaths.includes(pathname) ? "community" : "counseling";
  return (
    <div className="sticky-cta" role="region" aria-label="Quick contact">
      <a href={site.phoneHref} data-track="click-to-call">Call {site.phone}</a>
      <IntakeCTA program={program} className="">{program === "community" ? "Apply for services" : undefined}</IntakeCTA>
    </div>
  );
}
