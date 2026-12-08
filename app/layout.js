import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import { owners, services, site } from "@/lib/site";

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.BING_SITE_VERIFICATION;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Texas Telehealth Behavioral Health | Stone Oak", template: "%s | Stone Oak" },
  description: "Houston-based Stone Oak provides secure telehealth behavioral health services for individuals and families across Texas. No in-person services.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Texas Telehealth Behavioral Health | Stone Oak",
    description: "Houston-based behavioral health care delivered by secure telehealth across Texas. No in-person services.",
    url: site.url,
    images: [{ url: "/images/hero-counseling.jpg", width: 1800, height: 1200, alt: "A Black client meeting with a behavioral health professional" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
  },
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "MedicalOrganization"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.legalName,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/images/stone-oak-logo-behavioral-health.png` },
      email: site.email,
      telephone: "+1-281-896-3537",
      identifier: { "@type": "PropertyValue", propertyID: "NPI", value: site.npi },
      sameAs: [site.npiRegistryUrl],
      knowsAbout: services.map((service) => service.title),
      founder: owners.map((owner) => ({ "@type": "Person", "@id": `${site.url}/about/${owner.slug}#person`, name: owner.name, jobTitle: owner.role, url: `${site.url}/about/${owner.slug}` })),
      contactPoint: [{ "@type": "ContactPoint", telephone: "+1-281-896-3537", contactType: "patient services", email: site.email, availableLanguage: "English", areaServed: "Texas" }],
      areaServed: { "@type": "AdministrativeArea", name: "Texas" },
      address: { "@type": "PostalAddress", addressLocality: "Houston", addressRegion: "TX", addressCountry: "US" },
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }],
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: { "@id": `${site.url}/#organization` }, inLanguage: "en-US" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-US">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      </body>
    </html>
  );
}
