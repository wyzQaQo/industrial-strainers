import type { Product } from "@/data/products";

export const SITE_URL = "https://100duplex.com";
export const BRAND_NAME = "PUREFLOW INDUSTRIAL";

export function productUrl(slug: string, locale: string = "en"): string {
  return `${SITE_URL}/${locale}/products/${slug}`;
}

function titleCaseLabel(label: string): string {
  return label
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function generateProductSchema(
  product: Product,
  locale: string = "en"
): Record<string, unknown> {
  const url = productUrl(product.slug, locale);
  const imageUrl = product.image.startsWith("http")
    ? product.image
    : `${SITE_URL}${product.image}`;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.h1,
    alternateName: product.name,
    description: product.answerLead,
    image: [imageUrl],
    url,
    category: product.category,
    material: product.material,
    keywords: product.keywords.join(", "),
    brand: {
      "@type": "Brand",
      name: BRAND_NAME,
    },
    manufacturer: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
    },
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "Process engineers, data center thermal engineers, EPC contractors, plant maintenance managers",
    },
    ...(product.priceRange.high > 0
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "USD",
            lowPrice: String(product.priceRange.low),
            highPrice: String(product.priceRange.high),
            priceValidUntil: "2027-12-31",
            availability: "https://schema.org/InStock",
            url,
            seller: {
              "@type": "Organization",
              name: BRAND_NAME,
              url: SITE_URL,
            },
          },
        }
      : {}),
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: titleCaseLabel(spec.label),
      value: spec.value,
    })),
    subjectOf: {
      "@type": "WebPage",
      url,
      name: `${product.h1} — specifications, applications and comparison`,
    },
  };
}

export function generateProductFAQSchema(
  product: Product,
  locale: string = "en",
  labels?: {
    whatIs: string;
    whereUsed: string;
    howCompares: string;
  }
): Record<string, unknown> | null {
  if (product.useCases.length === 0) return null;

  const article = /^[aeiou]/i.test(product.shortName) ? "an" : "a";

  const questions: Array<{
    "@type": "Question";
    name: string;
    acceptedAnswer: { "@type": "Answer"; text: string };
  }> = [
    {
      "@type": "Question",
      name: labels?.whatIs ?? `What is ${article} ${product.shortName}?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: product.answerLead,
      },
    },
    {
      "@type": "Question",
      name: labels?.whereUsed ?? `Where is the ${product.shortName} used?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: product.useCases
          .map((useCase) => `${useCase.scenario}: ${useCase.detail}`)
          .join(" "),
      },
    },
  ];

  const firstRow = product.comparison.rows[0];
  if (firstRow) {
    questions.push({
      "@type": "Question",
      name:
        labels?.howCompares ??
        `How does the ${product.shortName} compare with a ${product.comparison.alternativeLabel.toLowerCase()}?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: product.comparison.rows
          .map(
            (row) =>
              `${row.dimension} — ${product.comparison.oursLabel}: ${row.ours} ${product.comparison.alternativeLabel}: ${row.alternative}`
          )
          .join(" "),
      },
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${productUrl(product.slug, locale)}#faq`,
    mainEntity: questions,
  };
}

export function generateBreadcrumbSchema(
  product: Product,
  locale: string = "en",
  homeLabel: string = "Home",
  productsLabel: string = "Products"
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: homeLabel,
        item: `${SITE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: productsLabel,
        item: `${SITE_URL}/${locale}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.h1,
        item: productUrl(product.slug, locale),
      },
    ],
  };
}

export function generateWebPageSchema(
  product: Product,
  locale: string = "en"
): Record<string, unknown> {
  const url = productUrl(product.slug, locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    inLanguage: locale,
    name: product.h1,
    description: product.answerLead,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: BRAND_NAME,
    },
    about: { "@id": `${url}#product` },
  };
}
