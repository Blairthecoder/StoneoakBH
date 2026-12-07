import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Behavioral Health Services in Houston | Stone Oak", template: "%s | Stone Oak Behavioral Health" },
  description: "In-home, school, and community behavioral health services for individuals and families across Houston and the Texas Gulf Coast.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Behavioral Health Services in Houston | Stone Oak",
    description: "Compassionate, structured behavioral health support for individuals and families across the Texas Gulf Coast.",
    url: site.url,
    images: [{ url: "/images/hero-counseling.jpg", width: 1800, height: 1200, alt: "A Black client meeting with a behavioral health professional" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "MedicalBusiness"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/stone-oak-logo.png`,
  email: site.email,
  telephone: "+1-281-896-3537",
  areaServed: ["Houston", "Galveston", "Texas Gulf Coast"],
  address: { "@type": "PostalAddress", addressLocality: "Houston", addressRegion: "TX", addressCountry: "US" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </body>
    </html>
  );
}
