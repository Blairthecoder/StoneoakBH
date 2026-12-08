"use client";

import Script from "next/script";
import { useEffect } from "react";

export default function Analytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  useEffect(() => {
    if (!measurementId) return undefined;

    const trackClick = (event) => {
      const link = event.target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      let eventName;
      if (href.startsWith("tel:")) eventName = "click_to_call";
      else if (href.startsWith("mailto:")) eventName = "click_to_email";
      else if (href.includes("form.jotform.com")) eventName = "begin_secure_intake";
      else if (href === "/start" || href.startsWith("/start/")) eventName = "view_intake_path";
      if (eventName && window.gtag) window.gtag("event", eventName, { link_url: link.href, link_text: link.textContent?.trim() });
    };

    document.addEventListener("click", trackClick);
    return () => document.removeEventListener("click", trackClick);
  }, [measurementId]);

  if (!measurementId) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="stone-oak-analytics" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', '${measurementId}', { anonymize_ip: true });
      `}</Script>
    </>
  );
}
