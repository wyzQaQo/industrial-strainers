import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { listArticles, formatPublishedAt } from "@/lib/articles";
import { buildMetadata } from "@/lib/page-metadata";
import { SITE_URL } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  path: "/articles",
  title:
    "Technical Articles & Engineering Insights | PUREFLOW INDUSTRIAL",
  description:
    "Technical articles and engineering insights on industrial duplex strainers, wedge wire screens, pipeline filtration, and stainless steel alloy selection — from PUREFLOW INDUSTRIAL's engineering team.",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function ArticlesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const articles = listArticles();

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Articles",
        item: `${SITE_URL}/articles`,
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
          <p className="text-label mb-4">TECHNICAL RESOURCES</p>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 max-w-[900px]">
            Articles &amp; Engineering Insights
          </h1>
          <p className="text-body leading-relaxed mb-8 max-w-[760px]">
            Selection guides, material comparisons, and maintenance notes from
            our filtration engineering team — covering duplex strainers, wedge
            wire screens, and pipeline filtration design.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="shell">
          {articles.length === 0 ? (
            <div className="card-tech p-8 max-w-[760px]">
              <p className="text-label mb-3">COMING SOON</p>
              <p className="text-body leading-relaxed mb-2">
                No articles have been published yet.
              </p>
              <p className="text-sub">
                New technical content from our engineering team will appear here
                as it is released.
              </p>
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
                  <p className="text-sub text-accent mb-6 tracking-[0.1em]">
                    READ ARTICLE →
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