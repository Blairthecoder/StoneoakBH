import "./globals.css";
import { DM_Sans, Marcellus } from "next/font/google";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import JsonLd from "@/components/JsonLd";
import { organizationSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const serif = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

const GTM_ID = "GTM-W86MQWZ4";
const enableGtm = process.env.NEXT_PUBLIC_DEPLOY_CONTEXT !== "preview";

const defaultTitle = "Online Counseling in Houston & Across Texas | StoneOak";
const defaultDescription = "Online counseling for children, teens, and adults anywhere in Texas. Houston-based. No wait list, free consultation. Aetna, Cigna, and BCBS of Texas accepted.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: "%s | StoneOak" },
  description: defaultDescription,
  applicationName: site.name,
  alternates: { canonical: "/" },
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: defaultTitle,
    description: defaultDescription,
    url: site.url,
    images: [{ url: "/images/hero-counseling.jpg", width: 1800, height: 1200, alt: "A client meeting with a StoneOak counselor" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport = { themeColor: "#355e3b", colorScheme: "light only" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${sans.variable} ${serif.variable}`}>
      <body>
        {enableGtm && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
          </noscript>
        )}
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <StickyMobileCTA />
        <JsonLd data={organizationSchema} />
        {enableGtm && (
          <Script id="gtm" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=document.getElementsByTagName('script')[0],j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';f.parentNode.insertBefore(j,f);`}
          </Script>
        )}
      </body>
    </html>
  );
}
