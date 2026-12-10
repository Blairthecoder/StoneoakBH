import "./globals.css";
import { DM_Sans, Marcellus } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import JsonLd from "@/components/JsonLd";
import { organizationSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const serif = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });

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
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <StickyMobileCTA />
        <JsonLd data={organizationSchema} />
      </body>
    </html>
  );
}
