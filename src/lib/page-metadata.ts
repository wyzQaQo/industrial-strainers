import type { Metadata } from "next";
import { LOCALES, type AppLocale } from "@/i18n/routing";

export const SITE_URL = "https://100duplex.com";
export const SITE_NAME = "PUREFLOW INDUSTRIAL";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/**
 * Market title/description limits aligned with seo-suite scripts/markets.json:
 * en: 60/155, de: 65/150, es: 60/155, ar: 60/155, ru: 55/160.
 */
const MARKET_LIMITS: Record<
  AppLocale,
  { titleMax: number; descMax: number; ogLocale: string }
> = {
  en: { titleMax: 60, descMax: 155, ogLocale: "en_US" },
  de: { titleMax: 65, descMax: 150, ogLocale: "de_DE" },
  es: { titleMax: 60, descMax: 155, ogLocale: "es_ES" },
  ar: { titleMax: 60, descMax: 155, ogLocale: "ar_SA" },
  ru: { titleMax: 55, descMax: 160, ogLocale: "ru_RU" },
};

function normalizeLocale(locale?: string): AppLocale {
  if (locale && (LOCALES as readonly string[]).includes(locale)) {
    return locale as AppLocale;
  }
  return "en";
}

function clamp(text: string, max: number): string {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(
    /[\s|,;:.–—-]+$/,
    ""
  );
}

/**
 * Build absolute HTTPS hreflang map with self-reference and x-default pointing
 * to the English canonical URL.
 */
export function buildHreflangMap(path: string): Record<string, string> {
  const normalizedPath = path === "/" ? "" : path;
  const map: Record<string, string> = {};
  for (const loc of LOCALES) {
    map[loc] = `${SITE_URL}/${loc}${normalizedPath}`;
  }
  map["x-default"] = `${SITE_URL}/en${normalizedPath}`;
  return map;
}

export function buildMetadata({
  locale = "en",
  path,
  title,
  description,
  keywords,
  noIndex,
  image,
}: {
  locale?: string;
  /** Path with leading slash; "" for homepage. */
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  noIndex?: boolean;
  image?: string;
}): Metadata {
  const loc = normalizeLocale(locale);
  const { titleMax, descMax, ogLocale } = MARKET_LIMITS[loc];
  const normalizedPath = path === "/" ? "" : path;
  const canonicalUrl = `${SITE_URL}/${loc}${normalizedPath}`;
  const languages = buildHreflangMap(normalizedPath);

  const clampedTitle = clamp(title, titleMax);
  const clampedDesc = clamp(description, descMax);
  const ogImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image}`
    : DEFAULT_OG_IMAGE;

  return {
    title: clampedTitle,
    description: clampedDesc,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title: clampedTitle,
      description: clampedDesc,
      url: canonicalUrl,
      type: "website",
      siteName: SITE_NAME,
      locale: ogLocale,
      alternateLocale: LOCALES.filter((item) => item !== loc).map(
        (item) => MARKET_LIMITS[item].ogLocale
      ),
      images: [{ url: ogImage, width: 1200, height: 630, alt: clampedTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: clampedTitle,
      description: clampedDesc,
      images: [ogImage],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
