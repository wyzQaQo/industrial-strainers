import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { listArticleSlugs } from "@/lib/articles";

const BASE_URL = "https://100duplex.com";

/**
 * Page inventory. Keep in sync with src/app/**\/page.tsx.
 * Priority reflects internal-link weight: products hub and the two
 * conversion pages carry the crawl budget.
 */
const PAGES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  // 2026-12-12 GSC audit: ar/ru/es are untranslated English duplicates;
  // only /en URLs stay in the sitemap until those locales are translated.
  const locales = ["en"] as const;

  const staticPages = locales.flatMap((locale) =>
    PAGES.map(({ path, changeFrequency, priority }) => ({
      url: `${BASE_URL}/${locale}${path === "" ? "" : path}`,
      lastModified,
      changeFrequency,
      priority,
    }))
  );

  // Product detail pages — one URL per catalogue entry per locale.
  const productPages = locales.flatMap((locale) =>
    products.map((product) => ({
      url: `${BASE_URL}/${locale}/products/${product.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }))
  );

  // Article pages — one URL per published GEOFlow article per locale. Empty
  // while no articles have been published, so the sitemap output is unchanged
  // until content arrives.
  const articlePages = locales.flatMap((locale) =>
    listArticleSlugs().map((slug) => ({
      url: `${BASE_URL}/${locale}/articles/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }))
  );

  // The /articles hub is crawlable even with zero published articles.
  const articleHubPages = locales.map((locale) => ({
    url: `${BASE_URL}/${locale}/articles`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...productPages, ...articleHubPages, ...articlePages];
}
