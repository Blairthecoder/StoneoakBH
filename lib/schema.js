import { insurances, owners, services, site } from "@/lib/site";

export const orgId = `${site.url}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalBusiness", "LocalBusiness"],
      "@id": orgId,
      name: site.name,
      legalName: site.legalName,
      slogan: site.tagline,
      url: site.url,
      logo: `${site.url}/images/stoneoak-behavioral-health-logo-600.png`,
      image: `${site.url}/images/hero-counseling.jpg`,
      email: site.email,
      telephone: site.phoneE164,
      description: "StoneOak Behavioral Health is a Houston-based practice offering online counseling for children, teens, and adults located anywhere in Texas, plus Medicaid community services (targeted case management, skills development training, and psychosocial rehabilitation) for eligible individuals in Greater Houston.",
      medicalSpecialty: "Psychiatric",
      address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "US" },
      areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
      contactPoint: [{ "@type": "ContactPoint", telephone: site.phoneE164, contactType: "intake", areaServed: "US-TX", availableLanguage: site.languages }],
      founder: owners.map((o) => ({ "@type": "Person", name: o.name, jobTitle: o.role, hasCredential: o.credentials.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c })) })),
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }],
      paymentAccepted: insurances.map((i) => i.name).join(", "),
      knowsAbout: [...services.map((s) => s.title), "Online counseling", "Telehealth therapy", "Trauma-informed care", "Cognitive Behavioral Therapy (CBT)", "Trauma-Informed CBT (TI-CBT)", "Dialectical Behavior Therapy (DBT)", "Acceptance and Commitment Therapy (ACT)", "Neurodivergent-affirming therapy", "Spanish-language counseling"],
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
