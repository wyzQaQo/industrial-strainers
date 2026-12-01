/**
 * schema.org generators for product detail pages.
 *
 * Kept separate from src/lib/seo-schema.ts, which holds the site-wide
 * Organization / WebSite / FAQ builders used by layout.tsx. These generators
 * are per-product and take a `Product` from src/data/products.ts.
 *
 * Emission rules:
 *  - `description` is always the answer lead, so the marked-up text is
 *    literally the first paragraph rendered under the H1.
 *  - `additionalProperty` mirrors the spec table row for row.
 *  - FAQ questions are only emitted when the corresponding block is rendered
 *    on the page (use cases, comparison rows). No question is invented.
 */

import type { Product } from "@/data/products";

export const SITE_URL = "https://100duplex.com";
export const BRAND_NAME = "PUREFLOW INDUSTRIAL";

/** Absolute canonical URL for a product detail page. */
export function productUrl(slug: string): string {
  return `${SITE_URL}/products/${slug}`;
}

/** Lowercase spec label into a readable PropertyValue name: "DESIGN CODE" -> "Design Code". */
function titleCaseLabel(label: string): string {
  return label
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function generateProductSchema(
  product: Product
): Record<string, unknown> {
  const url = productUrl(product.slug);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: product.h1,
    alternateName: product.name,
    description: product.answerLead,
    image: [product.image],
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
        "Process engineers, EPC contractors, plant maintenance managers",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: String(Math.round((product.priceRange.low + product.priceRange.high) / 2)),
      highPrice: String(product.priceRange.high),
      lowPrice: String(product.priceRange.low),
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      url,
      seller: {
        "@type": "Organization",
        name: BRAND_NAME,
        url: SITE_URL,
      },
    },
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

/**
 * FAQPage built only from copy that is visibly rendered on the detail page:
 * the answer lead, the use-case list and the comparison table. Returns null
 * when the product has no use cases, so the caller can skip the script tag.
 */
export function generateProductFAQSchema(
  product: Product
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
      name: `What is ${article} ${product.shortName}?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: product.answerLead,
      },
    },
    {
      "@type": "Question",
      name: `Where is the ${product.shortName} used?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: product.useCases
          .map((useCase) => `${useCase.scenario}: ${useCase.detail}`)
          .join(" "),
      },
    },
  ];

  // Only emit a comparison question when the table is actually on the page —
  // GeoComparison always renders every row of product.comparison.rows.
  const firstRow = product.comparison.rows[0];
  if (firstRow) {
    questions.push({
      "@type": "Question",
      name: `How does the ${product.shortName} compare with a ${product.comparison.alternativeLabel.toLowerCase()}?`,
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
    "@id": `${productUrl(product.slug)}#faq`,
    mainEntity: questions,
  };
}

export function generateBreadcrumbSchema(
  product: Product
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.h1,
        item: productUrl(product.slug),
      },
    ],
  };
}

export function generateWebPageSchema(
  product: Product
): Record<string, unknown> {
  const url = productUrl(product.slug);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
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
