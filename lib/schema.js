import { insurances, owners, services, site } from "@/lib/site";

export const orgId = `${site.url}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalBusiness", "LocalBusiness"],
      "@id": orgId,
      name: site.name,
      slogan: site.tagline,
      url: site.url,
      logo: `${site.url}/images/stone-oak-logo.png`,
      image: `${site.url}/images/hero-counseling.jpg`,
      email: site.email,
      telephone: site.phoneE164,
      description: "Stone Oak Behavioral Health is a Houston-based telehealth behavioral health practice serving children, adolescents, adults, and families (ages 4–74) across Texas by secure video and phone.",
      medicalSpecialty: "Psychiatric",
      address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "US" },
      areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }],
      contactPoint: [{ "@type": "ContactPoint", telephone: site.phoneE164, contactType: "intake", areaServed: "US-TX", availableLanguage: "English" }],
      founder: owners.map((o) => ({ "@type": "Person", name: o.name, jobTitle: o.role })),
      paymentAccepted: insurances.map((i) => i.name).join(", "),
      knowsAbout: services.map((s) => s.title),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Behavioral health services",
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` } })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": orgId },
      inLanguage: "en-US",
    },
  ],
};

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${site.url}${path === "/" ? "" : path}` })),
});

export const faqSchema = (list) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: list.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
