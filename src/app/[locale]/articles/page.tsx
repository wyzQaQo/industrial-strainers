import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { GeoLeadLinks } from "@/components/geo/GeoBlocks";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { listArticles, formatPublishedAt } from "@/lib/articles";
import { buildMetadata } from "@/lib/page-metadata";
import { SITE_URL } from "@/lib/structured-data";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/articles",
    title: t("articlesTitle"),
    description: t("articlesDescription"),
  });
}

export default async function ArticlesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, tNav, tLinks] = await Promise.all([
    getTranslations({ locale, namespace: "articlesPage" }),
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "leadLinks" }),
  ]);
  const articles = listArticles();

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
    ],
  };

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <section className="border-b border-subtle">
        <div className="shell pt-32 pb-16">
          <p className="text-label mb-4 uppercase">{t("eyebrow")}</p>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 max-w-[900px]">
            {t("title")}
          </h1>
          <p className="text-body leading-relaxed mb-8 max-w-[760px]">
            {t("subtitle")}
            <GeoLeadLinks
              slugs={[
                "wedge-wire-screen-element",
                "ai-datacenter-liquid-cooling-duplex-strainer",
                "duplex-basket-strainer",
              ]}
              anchors={[
                tLinks("wedge-wire-screen-element"),
                tLinks("ai-datacenter-liquid-cooling-duplex-strainer"),
                tLinks("duplex-basket-strainer"),
              ]}
              intro={tLinks("intro")}
              conjunction={tLinks("and")}
            />
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="shell">
          {articles.length === 0 ? (
            <div className="card-tech p-8 max-w-[760px]">
              <p className="text-label mb-3 uppercase">{t("comingSoon")}</p>
              <div className="text-body leading-relaxed mb-2">
                {t("emptyTitle")}
              </div>
              <p className="text-sub mb-6">
                {t("emptyBody")}
                <GeoLeadLinks
                  slugs={[
                    "cdu-secondary-loop-backwash-skid",
                    "high-pressure-y-strainer",
                  ]}
                  anchors={[
                    tLinks("cdu-secondary-loop-backwash-skid"),
                    tLinks("high-pressure-y-strainer"),
                  ]}
                  intro={tLinks("intro")}
                  conjunction={tLinks("and")}
                />
              </p>
              <Link href="/products" className="btn-tech btn-primary">
                {t("browseProducts")}
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="card-tech group p-6"
                >
                  {article.category && (
                    <p className="text-sub text-accent mb-3 tracking-[0.1em] uppercase text-xs">
                      {article.category}
                    </p>
                  )}
                  <h2 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-sub leading-relaxed mb-4">
                    {article.description}
                  </p>
                  <p className="btn-text mb-6 uppercase tracking-[0.08em] text-xs">
                    <span>{t("readArticle")}</span>
                    <span aria-hidden="true" className="rtl-flip">
                      &rarr;
                    </span>
                  </p>
                  <p className="text-sub text-xs">
                    {formatPublishedAt(article.publishedAt)}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
