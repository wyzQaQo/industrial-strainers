import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "@/i18n/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import {
  listArticles,
  getArticle,
  listArticleSlugs,
  formatPublishedAt,
} from "@/lib/articles";
import { buildMetadata } from "@/lib/page-metadata";
import { SITE_URL } from "@/lib/structured-data";
import type { ReactNode } from "react";

interface ArticlePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    listArticleSlugs().map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article Not Found | PUREFLOW INDUSTRIAL" };

  return buildMetadata({
    locale,
    path: `/articles/${article.slug}`,
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    image: article.featuredImage || undefined,
  });
}

function renderMarkdown(children: string, fallbackAlt: string) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold mb-6">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-2xl font-bold mt-12 mb-4">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-xl font-bold mt-8 mb-3">{children}</h3>
        ),
        h4: ({ children }) => (
          <h4 className="text-lg font-bold mt-6 mb-2">{children}</h4>
        ),
        p: ({ children }) => (
          <p className="text-body leading-relaxed mb-5">{children}</p>
        ),
        a: ({ children, href }) => (
          <a
            href={href}
            target={href?.startsWith("http") ? "_blank" : undefined}
            rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
            className="text-accent underline underline-offset-4 hover:text-[var(--accent-glow)] transition-colors"
          >
            {children}
          </a>
        ),
        ul: ({ children }) => (
          <ul className="mb-5 space-y-2 list-disc list-outside ps-6">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-5 space-y-2 list-decimal list-outside ps-6">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="text-body leading-relaxed ps-1">{children}</li>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-s-2 border-accent ps-5 py-1 mb-5 text-sub italic leading-relaxed">
            {children}
          </blockquote>
        ),
        hr: () => <hr className="border-subtle border-t my-10" />,
        img: ({ src, alt }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={typeof src === "string" ? src : undefined}
            alt={alt && alt.trim().length > 0 ? alt : fallbackAlt}
            loading="lazy"
            className="w-full h-auto mb-6 border border-subtle"
          />
        ),
        table: ({ children }) => (
          <div className="max-w-full overflow-x-auto mb-6">
            <table className="w-full border-collapse text-sm">{children}</table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-surface text-start">{children}</thead>
        ),
        tbody: ({ children }) => <tbody>{children}</tbody>,
        tr: ({ children }) => (
          <tr className="border-b border-subtle align-top">{children}</tr>
        ),
        th: ({ children }) => (
          <th className="border border-subtle px-4 py-2.5 font-semibold text-primary whitespace-nowrap text-start">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="border border-subtle px-4 py-2.5 text-sub align-top text-start">
            {children}
          </td>
        ),
        pre: ({ children }) => (
          <pre className="bg-surface border border-subtle px-5 py-4 mb-6 overflow-x-auto rounded-sm text-sm leading-relaxed text-primary">
            {children}
          </pre>
        ),
        code: ({ children, className }) => {
          const inline = !className;
          const body = children as ReactNode;
          return inline ? (
            <code className="bg-surface border border-subtle px-1.5 py-0.5 rounded-sm text-[0.85em] text-accent">
              {body}
            </code>
          ) : (
            <code className={className}>{body}</code>
          );
        },
      }}
    >
      {children}
    </ReactMarkdown>
  );
}

export default async function ArticleDetailPage({
  params,
}: ArticlePageProps) {
  const { locale, slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();

  setRequestLocale(locale);
  const [t, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "articlesPage" }),
    getTranslations({ locale, namespace: "nav" }),
  ]);

  const url = `${SITE_URL}/${locale}/articles/${article.slug}`;
  const siblings = listArticles()
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: tNav("home"),
        item: `${SITE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tNav("articles"),
        item: `${SITE_URL}/${locale}/articles`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: url,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    inLanguage: locale,
    headline: article.title,
    ...(article.description ? { description: article.description } : {}),
    ...(article.author
      ? { author: { "@type": "Organization", name: article.author } }
      : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.featuredImage ? { image: article.featuredImage } : {}),
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "PUREFLOW INDUSTRIAL",
    },
  };

  const relatedItemList =
    siblings.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Related Articles",
          numberOfItems: siblings.length,
          itemListElement: siblings.map((sibling, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: sibling.title,
            url: `${SITE_URL}/${locale}/articles/${sibling.slug}`,
          })),
        }
      : null;

  const schemas = [articleSchema, breadcrumb, relatedItemList].filter(Boolean);

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {article.featuredImage && (
        <section className="relative h-[320px] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.featuredImage}
            alt={article.title}
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-primary/40" />
        </section>
      )}

      <section className="border-b border-subtle">
        <div className="shell pt-28 pb-12">
          <p className="text-label mb-4 uppercase">{article.category}</p>
          <h1 className="text-[clamp(1.75rem,4vw,3rem)] font-bold mb-6 max-w-[900px]">
            {article.title}
          </h1>
          <p className="text-body leading-relaxed mb-6 max-w-[760px]">
            {article.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sub text-muted">
            <span>
              {t("publishedLabel")} {formatPublishedAt(article.publishedAt)}
            </span>
            {article.author && <span>· {article.author}</span>}
            <Link
              href="/articles"
              className="text-accent hover:text-[var(--accent-glow)] inline-flex items-center gap-1"
            >
              <span aria-hidden="true" className="rtl-flip">
                &larr;
              </span>
              <span>{t("allArticles")}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="shell">
          <article>{renderMarkdown(article.content, article.title)}</article>
        </div>
      </section>

      <section className="py-16 border-t border-subtle bg-surface cv-auto">
        <div className="shell">
          <p className="text-label mb-4 uppercase">{t("ctaEyebrow")}</p>
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold mb-4 max-w-[820px]">
            {t("ctaTitle")}
          </h2>
          <p className="text-body leading-relaxed mb-8 max-w-[760px]">
            {t("ctaBody")}
          </p>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-tech btn-primary text-sub">
              {tNav("requestQuote")}
            </Link>
            <Link href="/products" className="btn-tech text-sub">
              {tNav("products")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
