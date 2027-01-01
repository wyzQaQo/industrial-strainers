import type { Metadata } from "next";
import { buildMetadata } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import { GeoLeadLinks } from "@/components/geo/GeoBlocks";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import {
  getLocalizedProducts,
  getLocalizedProductSections,
} from "@/data/products-i18n";
import { SITE_URL } from "@/lib/structured-data";
import ProductsCatalogueClient from "@/components/products/ProductsCatalogueClient";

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
    path: "/products",
    title: t("productsTitle"),
    description: t("productsDescription"),
  });
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tNav, tLinks] = await Promise.all([
    getTranslations({ locale, namespace: "productsPage" }),
    getTranslations({ locale, namespace: "nav" }),
    getTranslations({ locale, namespace: "leadLinks" }),
  ]);

  const localizedProducts = getLocalizedProducts(locale);
  const localizedSections = getLocalizedProductSections(locale);

  const selectCriteria = t.raw("selectCriteria") as Array<{
    term: string;
    detail: string;
  }>;
  const docsList = t.raw("docsList") as Array<{
    title: string;
    detail: string;
  }>;

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t("title"),
    description: t("subtitle"),
    numberOfItems: localizedProducts.length,
    itemListElement: localizedProducts.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.h1,
      url: `${SITE_URL}/${locale}/products/${p.slug}`,
    })),
  };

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
        name: tNav("products"),
        item: `${SITE_URL}/${locale}/products`,
      },
    ],
  };

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      {[itemList, breadcrumb].map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <section className="border-b border-subtle">
        <div className="shell pt-32 pb-16">
          <p className="text-label mb-3 uppercase">{t("eyebrow")}</p>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4 max-w-[960px]">
            {t("title")}
          </h1>
          <p className="text-body max-w-[700px]">
            {t("subtitle")}
            <GeoLeadLinks
              slugs={[
                "duplex-basket-strainer",
                "cdu-secondary-loop-backwash-skid",
                "wedge-wire-screen-element",
              ]}
              anchors={[
                tLinks("duplex-basket-strainer"),
                tLinks("cdu-secondary-loop-backwash-skid"),
                tLinks("wedge-wire-screen-element"),
              ]}
              intro={tLinks("intro")}
              conjunction={tLinks("and")}
            />
          </p>
        </div>
      </section>

      <ProductsCatalogueClient
        sections={localizedSections}
        products={localizedProducts}
        labels={{
          filterAll: t("filterAll"),
          viewSpecsPrefix: t("viewSpecsPrefix"),
          blueOceanBadge: t("blueOceanBadge"),
          leadIntro: tLinks("intro"),
          leadAnd: tLinks("and"),
        }}
        sectionLinks={{
          "ai-datacenter-cooling": [
            { slug: "ai-datacenter-liquid-cooling-duplex-strainer", anchor: tLinks("ai-datacenter-liquid-cooling-duplex-strainer") },
            { slug: "cdu-secondary-loop-backwash-skid", anchor: tLinks("cdu-secondary-loop-backwash-skid") },
            { slug: "cdu-micro-slot-wedge-wire-basket", anchor: tLinks("cdu-micro-slot-wedge-wire-basket") },
          ],
          "strainer-range": [
            { slug: "duplex-basket-strainer", anchor: tLinks("duplex-basket-strainer") },
            { slug: "high-pressure-y-strainer", anchor: tLinks("high-pressure-y-strainer") },
            { slug: "automatic-self-cleaning-strainer", anchor: tLinks("automatic-self-cleaning-strainer") },
            { slug: "hastelloy-c276-strainer", anchor: tLinks("hastelloy-c276-strainer") },
          ],
          "screen-elements": [
            { slug: "wedge-wire-screen-element", anchor: tLinks("wedge-wire-screen-element") },
            { slug: "johnson-wedge-wire-screen-tube", anchor: tLinks("johnson-wedge-wire-screen-tube") },
            { slug: "cdu-micro-slot-wedge-wire-basket", anchor: tLinks("cdu-micro-slot-wedge-wire-basket") },
          ],
          "custom-packages": [
            { slug: "skid-mounted-filtration-package", anchor: tLinks("skid-mounted-filtration-package") },
            { slug: "cdu-secondary-loop-backwash-skid", anchor: tLinks("cdu-secondary-loop-backwash-skid") },
          ],
        }}
      />

      <section
        className="py-16 border-t border-subtle cv-auto"
        aria-labelledby="products-select-heading"
      >
        <div className="shell grid gap-10 md:grid-cols-2">
          <div>
            <h2
              id="products-select-heading"
              className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold mb-4"
            >
              {t("selectHeading")}
            </h2>
            <p className="text-sm text-sub leading-relaxed mb-6">
              {t("selectIntro")}
            </p>
            <dl className="space-y-4">
              {selectCriteria.map((item) => (
                <div key={item.term}>
                  <dt className="text-white font-semibold text-sm">{item.term}</dt>
                  <dd className="text-sm text-sub leading-relaxed mt-1">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold mb-4">
              {t("docsHeading")}
            </h2>
            <p className="text-sm text-sub leading-relaxed mb-6">
              {t("docsIntro")}
            </p>
            <ul className="space-y-4 text-sm text-sub leading-relaxed">
              {docsList.map((doc) => (
                <li key={doc.title}>
                  <span className="text-white font-semibold">{doc.title}</span>{" "}
                  {doc.detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="py-16 bg-surface border-t border-subtle cv-auto"
        aria-labelledby="products-rfq-heading"
      >
        <div className="shell">
          <h2
            id="products-rfq-heading"
            className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold mb-3"
          >
            {t("rfqHeading")}
          </h2>
          <p className="text-body max-w-[700px] mb-6">{t("rfqSubtitle")}</p>
          <Link href="/contact" className="btn-tech btn-primary">
            {t("rfqCta")}
          </Link>
        </div>
      </section>
    </main>
  );
}
