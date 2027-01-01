import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { listArticleSlugs } from "@/lib/articles";
import { LOCALES } from "@/i18n/routing";
import { buildHreflangMap, SITE_URL } from "@/lib/page-metadata";

const STATIC_PAGES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/products", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/articles", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    STATIC_PAGES.map(({ path, changeFrequency, priority }) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: buildHreflangMap(path),
      },
    }))
  );

  const productEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    products.map((product) => {
      const path = `/products/${product.slug}`;
      return {
        url: `${SITE_URL}/${locale}${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: product.isBlueOcean ? 0.9 : 0.85,
        alternates: {
          languages: buildHreflangMap(path),
        },
      };
    })
  );

  const articleSlugs = listArticleSlugs();
  const articleEntries: MetadataRoute.Sitemap = LOCALES.flatMap((locale) =>
    articleSlugs.map((slug) => {
      const path = `/articles/${slug}`;
      return {
        url: `${SITE_URL}/${locale}${path}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.75,
        alternates: {
          languages: buildHreflangMap(path),
        },
      };
    })
  );

  return [...staticEntries, ...productEntries, ...articleEntries];
}
