import { getLocalizedProducts } from "./products-i18n";

export interface LeadLinkItem {
  slug: string;
  anchor: string;
}

/**
 * Builds inline lead-link items (product slug + localized product phrase) from
 * the localized catalogue. Anchors reuse each product's localized shortName so
 * the anchor text is always a product phrase, never generic UI wording.
 */
export function leadItems(locale: string, slugs: string[]): LeadLinkItem[] {
  const all = getLocalizedProducts(locale);
  return slugs.flatMap((slug) => {
    const product = all.find((item) => item.slug === slug);
    return product ? [{ slug, anchor: product.shortName }] : [];
  });
}
