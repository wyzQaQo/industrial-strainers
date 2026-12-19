/**
 * Article loader for the GEOFlow content pipeline.
 *
 * The POST receiver at /api/geoflow/content writes one MDX file per article into
 * `content/articles/<slug>.mdx` with YAML frontmatter (title, slug, description,
 * author, publishedAt, category, featuredImage, keywords). This module reads that
 * directory.
 *
 * These reads happen at BUILD time only. Cloudflare Workers have no runtime
 * filesystem, so the route declares `dynamicParams = false` and prerenders every
 * slug that exists here; a slug that is not in the list becomes a static 404
 * without touching the filesystem at request time.
 *
 * `content/` does not exist until the receiver writes its first article, so a
 * missing directory is a normal state (zero published articles) and must never
 * throw.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { routing } from "@/i18n/routing";

export interface Article {
  slug: string;
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  category: string;
  featuredImage: string;
  keywords: string[];
  /** Markdown body, frontmatter already stripped. */
  content: string;
}

const CONTENT_DIR = path.join(process.cwd(), "content", "articles");
const ARTICLE_EXTENSIONS = new Set([".md", ".mdx"]);

/**
 * slugs are file names on this host, so a slug that reaches here carrying a
 * separator or a parent-reference would escape `content/articles/`. Only the
 * frontmatter `slug`/file name is trusted, and both are normalised here.
 */
function safeSlug(slug: string): string | null {
  if (!slug || slug !== slug.trim()) return null;
  if (/[\\/]/.test(slug) || slug.includes("..")) return null;
  return slug;
}

function readMeta(file: string, fallbackSlug: string): Article | null {
  try {
    const raw = readFileSync(path.join(CONTENT_DIR, file), "utf8");
    const parsed = matter(raw);
    const data = parsed.data as Record<string, unknown>;

    const slug = safeSlug(String(data.slug ?? fallbackSlug));
    if (!slug) return null;

    const keywords = Array.isArray(data.keywords)
      ? data.keywords.map((k) => String(k)).filter(Boolean)
      : [];

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      author: String(data.author ?? ""),
      publishedAt: String(data.publishedAt ?? ""),
      category: String(data.category ?? "uncategorized"),
      featuredImage: String(data.featuredImage ?? ""),
      keywords,
      content: parsed.content.replace(/^\n+/, ""),
    };
  } catch {
    // An unreadable or malformed file is skipped, not fatal: one bad drop must
    // not take down every other article in the build.
    return null;
  }
}

/** Every article, newest first. Empty array when nothing has been published. */
export function listArticles(): Article[] {
  if (!existsSync(CONTENT_DIR)) return [];

  let files: string[];
  try {
    files = readdirSync(CONTENT_DIR);
  } catch {
    return [];
  }

  const articles = files
    .filter((file) => ARTICLE_EXTENSIONS.has(path.extname(file)))
    .map((file) => readMeta(file, path.basename(file, path.extname(file))))
    .filter((article): article is Article => article !== null);

  return articles.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

/** One article by slug, or null when it has not been published. */
export function getArticle(slug: string): Article | null {
  const clean = safeSlug(slug);
  if (!clean) return null;
  return listArticles().find((article) => article.slug === clean) ?? null;
}

/** Every slug, for generateStaticParams. */
export function listArticleSlugs(): string[] {
  return listArticles().map((article) => article.slug);
}

/** Every [locale, slug] combination, for generateStaticParams. */
export function listArticleParams(): Array<{ locale: string; slug: string }> {
  return routing.locales.flatMap((locale) =>
    listArticleSlugs().map((slug) => ({ locale, slug }))
  );
}

/** ISO date -> short label used in the article header. */
export function formatPublishedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}