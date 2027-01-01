import {
  products,
  productSections,
  type Product,
  type ProductSection,
} from "./products";
import { productsDe, sectionsDe, type ProductTranslation } from "./products-de";
import { productsEs, sectionsEs } from "./products-es";
import { productsAr, sectionsAr } from "./products-ar";
import { productsRu, sectionsRu } from "./products-ru";

const PRODUCT_TRANSLATIONS: Record<string, Record<string, ProductTranslation>> = {
  de: productsDe,
  es: productsEs,
  ar: productsAr,
  ru: productsRu,
};

const SECTION_TRANSLATIONS: Record<
  string,
  Record<ProductSection, { title: string; intro: string }>
> = {
  de: sectionsDe,
  es: sectionsEs,
  ar: sectionsAr,
  ru: sectionsRu,
};

export function getLocalizedProduct(
  slug: string,
  locale: string
): Product | undefined {
  const base = products.find((item) => item.slug === slug);
  if (!base) return undefined;
  const override = PRODUCT_TRANSLATIONS[locale]?.[slug];
  if (!override) return base;
  return {
    ...base,
    ...override,
  };
}

export function getLocalizedProducts(locale: string): Product[] {
  return products.map((item) => {
    const override = PRODUCT_TRANSLATIONS[locale]?.[item.slug];
    return override ? { ...item, ...override } : item;
  });
}

export function getLocalizedProductSections(
  locale: string
): { id: ProductSection; title: string; intro: string }[] {
  const map = SECTION_TRANSLATIONS[locale];
  if (!map) return productSections;
  return productSections.map((sec) => ({
    id: sec.id,
    title: map[sec.id]?.title ?? sec.title,
    intro: map[sec.id]?.intro ?? sec.intro,
  }));
}
