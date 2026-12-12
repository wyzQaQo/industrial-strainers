import type { Metadata } from "next";

export const SITE_URL = "https://100duplex.com";
const SITE_NAME = "PUREFLOW INDUSTRIAL";

/**
 * Site-wide social card. The homepage, /products, /about and /contact emitted
 * no og:image at all (4 of 10 URLs), so a shared link rendered as plain text.
 */
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const TITLE_MAX = 65;
const DESC_MAX = 165;

/**
 * Trim at a word boundary. Titles on this site ran to 86 characters and
 * descriptions to 364 — Google truncates both, just not where we want.
 */
function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return (space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s|,–—-]+$/, "");
}

/**
 * Per-route metadata.
 *
 * The layout used to declare `canonical: "https://www.100duplex.com"`, which
 * every route inherited — so /about, /products and every product page told
 * Google they were duplicates of a www homepage that does not even resolve
 * (the domain has no www record). Each page now states its own canonical.
 */
export function buildMetadata({
  path,
  title,
  description,
  keywords,
  noIndex,
  image,
}: {
  /** Path with a leading slash; "" for the homepage. */
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  noIndex?: boolean;
  /** Absolute or site-relative social image; falls back to the site card. */
  image?: string;
}): Metadata {
  // 2026-12-12 GSC audit: ar/ru/es bodies are untranslated English, so every
  // locale variant canonicalizes to the /en URL until real translations land.
  // The old `${SITE_URL}${path}` pointed at the bare path, which 307s to /en.
  const url = `${SITE_URL}/en${path}`;
  const t = clamp(title, TITLE_MAX);
  const d = clamp(description, DESC_MAX);
  const ogImage = image
    ? image.startsWith("http") ? image : `${SITE_URL}${image}`
    : DEFAULT_OG_IMAGE;
  return {
    title: t,
    description: d,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      title: t,
      description: d,
      url,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: t,
      description: d,
      images: [ogImage],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
