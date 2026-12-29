export const SITE_URL = "https://ryravel.com";
export const SITE_NAME = "Ryravel";
export const DEFAULT_DESCRIPTION = "Ryravel designs feeling-led private journeys worldwide, built around what travelers need from the journey and the return.";

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}

export function buildMetadata({ title, description = DEFAULT_DESCRIPTION, path = "/", image, type = "website", robots, absoluteTitle = false, keywords } = {}) {
  const canonical = absoluteUrl(path);
  const images = image ? [{ url: absoluteUrl(image), alt: title || SITE_NAME }] : undefined;
  const brandedTitle = title ? /(?:\s[·|]\s)Ryravel$/i.test(title) ? title : `${title} · ${SITE_NAME}` : `${SITE_NAME} | Bespoke Travel Designed Around How You Feel`;

  return {
    title: title && (absoluteTitle || brandedTitle === title) ? { absolute: title } : title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical },
    robots: robots || { index: true, follow: true },
    openGraph: {
      title: brandedTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: title ? brandedTitle : SITE_NAME,
      description,
      ...(image ? { images: [absoluteUrl(image)] } : {}),
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "Tourvana Inc",
  founder: { "@type": "Person", "@id": `${SITE_URL}/about#maryangel`, name: "Maryangel Ajuzieogu", url: `${SITE_URL}/about` },
  url: `${SITE_URL}/`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "2261 Market St",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    postalCode: "94114",
    addressCountry: "US",
  },
  logo: `${SITE_URL}/brand/ryravel-lockup-red.png`,
  telephone: "+1-760-514-0361",
  email: "curator@ryravel.com",
  description: DEFAULT_DESCRIPTION,
  areaServed: ["Worldwide", "Europe", "Asia", "Middle East", "Indian Ocean", "North America", "South America", "Oceania"],
  knowsAbout: ["Bespoke luxury travel", "Worldwide private journeys", "Emotion-led travel design", "Luxury retreats", "Private safaris", "Island journeys", "Cultural journeys", "Celebration travel", "Family travel", "Private team travel"],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-760-514-0361",
    email: "curator@ryravel.com",
    contactType: "travel planning",
    availableLanguage: "English",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Ryravel private journey collections",
    itemListElement: [
      ["Bespoke private travel", "/private-bespoke"],
      ["Published emotion-led journeys", "/journeys"],
      ["Worldwide luxury travel planning", "/luxury-travel-planning"],
      ["Luxury family travel", "/luxury-family-travel"],
      ["Bespoke luxury honeymoons", "/luxury-honeymoons"],
      ["Private luxury wellness retreats", "/luxury-wellness-retreats"],
      ["Luxury corporate retreats", "/luxury-corporate-retreats"],
      ["Private Tanzania safaris", "/destinations/tanzania"],
      ["Luxury Zanzibar journeys", "/destinations/zanzibar"],
    ].map(([name, path]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, url: absoluteUrl(path) } })),
  },
  sameAs: [
    "https://www.facebook.com/ryravelhq/",
    "https://www.instagram.com/byryravel/",
    "https://linkedin.com/company/ryravel",
    "https://www.pinterest.com/ryravels/",
    "https://x.com/ryravelhq",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  alternateName: "Ryravel Travel",
  description: DEFAULT_DESCRIPTION,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};
