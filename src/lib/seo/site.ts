export const SITE_URL = "https://www.iddimensions.com";

export const SITE_NAME = "Dimensions Designs Interior";
export const BRAND_SHORT = "Dimensions";
export const BRAND_NAME = "Dimensions Designs Interior";

export const STUDIO_ADDRESS =
  "Ground Floor, Shop No. 09, Skylark Plaza, Near Lulu Mall Road, Sushant Golf City, Lucknow - 226030";

export const BUSINESS_PHONE = "+91 9670001155";
export const BUSINESS_TELEPHONE = "+919670001155";
export const BUSINESS_EMAIL = "info@iddimensions.com";

export const STUDIO_POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress:
    "Ground Floor, Shop No. 09, Skylark Plaza, Near Lulu Mall Road, Sushant Golf City",
  addressLocality: "Lucknow",
  addressRegion: "Uttar Pradesh",
  postalCode: "226030",
  addressCountry: "IN",
};

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const CONSULTATION_URL = `${SITE_URL}/contact`;

export const GOOGLE_PLACE_ID = "ChIJfdLZH3blmzkRF9YmT7a3E14";

export const STUDIO_COORDINATES = "26.784701,80.9909038";

export const GOOGLE_DIRECTIONS_URL =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(STUDIO_COORDINATES)}&destination_place_id=${GOOGLE_PLACE_ID}`;

export const GOOGLE_BUSINESS_URL =
  "https://maps.google.com/maps?cid=6778963857762604567";

export const GOOGLE_REVIEW_URL =
  `https://search.google.com/local/writereview?placeid=${GOOGLE_PLACE_ID}`;

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function clamp(text: string, max = 158) {
  const clean = text.replace(/\s+/g, " ").trim();

  return clean.length <= max
    ? clean
    : `${clean.slice(0, max - 1).trimEnd()}…`;
}

type HeadMeta = {
  title?: string;
  name?: string;
  property?: string;
  content?: string;
};

export type SeoTemplateInput = {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "product";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

export function buildSeo({
  title,
  description,
  keywords,
  path,
  image,
  imageAlt,
  type = "website",
  jsonLd,
}: SeoTemplateInput) {
  const fullTitle = title.includes(" | ")
    ? title
    : `${title} | ${
        title.length + BRAND_NAME.length + 3 <= 70
          ? BRAND_NAME
          : BRAND_SHORT
      }`;

  const desc = clamp(description);
  const url = absoluteUrl(path);

  const ogImage = image
    ? absoluteUrl(image)
    : DEFAULT_OG_IMAGE;

  const ogAlt = imageAlt ?? `${BRAND_NAME} - Interior Design Lucknow`;

  const meta: HeadMeta[] = [
    { title: fullTitle },

    { name: "description", content: desc },

    ...(keywords
      ? [{ name: "keywords", content: keywords }]
      : []),

    { property: "og:title", content: fullTitle },
    { property: "og:description", content: desc },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: BRAND_NAME },
    { property: "og:locale", content: "en_IN" },
    { property: "og:image", content: ogImage },
    { property: "og:image:alt", content: ogAlt },

    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: fullTitle },
    { name: "twitter:description", content: desc },
    { name: "twitter:image", content: ogImage },
    { name: "twitter:image:alt", content: ogAlt },
  ];

  const scripts = jsonLd
    ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map((schema) => ({
        type: "application/ld+json",
        children: JSON.stringify(schema),
      }))
    : undefined;

  return {
    meta,
    links: [
      {
        rel: "canonical",
        href: url,
      },
    ],
    ...(scripts ? { scripts } : {}),
  };
}

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const businessRef = {
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: SITE_URL,
};

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BRAND_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#business`,
    },
  };
}

export function homeAndConstructionBusinessSchema(
  offers?: { name: string; areaServed?: string }[],
) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",

    "@type": [
      "HomeAndConstructionBusiness",
      "ProfessionalService",
    ],

    "@id": `${SITE_URL}/#business`,

    name: SITE_NAME,
    alternateName: BRAND_NAME,

    image: absoluteUrl("/logo-mark.png"),
    logo: absoluteUrl("/logo-mark.png"),

    url: SITE_URL,
    hasMap: GOOGLE_BUSINESS_URL,

    telephone: BUSINESS_TELEPHONE,
    email: BUSINESS_EMAIL,

    sameAs: [
      GOOGLE_BUSINESS_URL,
      "https://instagram.com/iddimensions",
    ],

    address: STUDIO_POSTAL_ADDRESS,

    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.784701,
      longitude: 80.9909038,
    },

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "17:00",
      },
    ],

    areaServed: [
      {
        "@type": "City",
        name: "Lucknow",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],

    knowsAbout: [
      "Interior Design in Lucknow",
      "Turnkey Interior Projects in Lucknow",
      "Residential Interiors in Lucknow",
      "Luxury Villa Interiors in Lucknow",
      "Modular Kitchens in Lucknow",
      "Commercial and Office Fit-outs in Lucknow",
    ],

    makesOffer: [
      "Interior Design",
      "Turnkey Interior Projects",
      "Residential Interiors",
      "Luxury Villa Interiors",
      "Modular Kitchens",
      "Commercial Interiors",
      "Retail and Showroom Interiors",
      "Hospitality Interiors",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
      },
    })),

    potentialAction: {
      "@type": "ReserveAction",
      name: "Book an interior design consultation",
      target: {
        "@type": "EntryPoint",
        urlTemplate: CONSULTATION_URL,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
    },
  };

  if (offers?.length) {
    schema["hasOfferCatalog"] = {
      "@type": "OfferCatalog",
      name: "Turnkey Design and Build Services",
      itemListElement: offers.map((offer) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: offer.name,
          areaServed: offer.areaServed ?? "Lucknow",
        },
      })),
    };
  }

  return schema;
}
