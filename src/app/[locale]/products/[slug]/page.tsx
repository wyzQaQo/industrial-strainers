import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import {
  getLocalizedProduct,
  getLocalizedProducts,
  getLocalizedProductSections,
} from "@/data/products-i18n";
import {
  GeoAnswerLead,
  GeoInlineLeadLink,
  GeoSpecTable,
  GeoUseCases,
  GeoComparison,
} from "@/components/geo/GeoBlocks";
import {
  generateProductSchema,
  generateProductFAQSchema,
  generateBreadcrumbSchema,
  generateWebPageSchema,
} from "@/lib/structured-data";
import { buildMetadata } from "@/lib/page-metadata";

interface ProductPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.slug }))
  );
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getLocalizedProduct(slug, locale);

  if (!product) {
    return { title: "Product Not Found | PUREFLOW INDUSTRIAL" };
  }

  return buildMetadata({
    locale,
    path: `/products/${product.slug}`,
    title: product.h1,
    description: product.answerLead,
    keywords: product.keywords,
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getLocalizedProduct(slug, locale);

  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "productDetail" });
  const leadPara1 = product.leadLinks?.[0];
  const leadPara2 = product.leadLinks?.[1];
  // Same rule as the internal-link audit: a <p> shorter than 25 characters is
  // not counted as a paragraph, so for short tags the description is the
  // second paragraph that receives the inline product link.
  const tagIsSecondParagraph =
    product.tag.replace(/\s+/g, " ").trim().length >= 25;
  const sections = getLocalizedProductSections(locale);
  const section = sections.find((entry) => entry.id === product.section);
  const allLocalized = getLocalizedProducts(locale);
  const related = allLocalized
    .filter((candidate) => candidate.slug !== product.slug)
    .slice(0, 3);

  const productSchema = generateProductSchema(product, locale);
  const faqSchema = generateProductFAQSchema(product, locale, {
    whatIs: t("faqWhatIs", { name: product.shortName }),
    whereUsed: t("faqWhereUsed", { name: product.shortName }),
    howCompares: t("faqCompare", {
      name: product.shortName,
      alt: product.comparison.alternativeLabel,
    }),
  });
  const breadcrumbSchema = generateBreadcrumbSchema(
    product,
    locale,
    t("breadcrumbHome"),
    t("breadcrumbProducts")
  );
  const webPageSchema = generateWebPageSchema(product, locale);

  const schemas: Record<string, unknown>[] = [
    productSchema,
    breadcrumbSchema,
    webPageSchema,
    ...(faqSchema ? [faqSchema] : []),
  ];

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <section className="border-b border-subtle">
        <div className="shell pt-32 pb-16">
          <nav
            aria-label="Breadcrumb"
            className="text-sub mb-6 flex flex-wrap gap-2"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              {t("breadcrumbHome")}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/products"
              className="hover:text-accent transition-colors"
            >
              {t("breadcrumbProducts")}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">{product.category}</span>
          </nav>

          <div className="text-label mb-4 uppercase">
            {section ? section.title : product.category}
          </div>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 max-w-[920px]">
            {product.h1}
          </h1>

          <div className="max-w-[780px]">
            <GeoAnswerLead>
              {product.answerLead}
              {leadPara1 ? (
                <>
                  {" "}
                  <GeoInlineLeadLink
                    slug={leadPara1.slug}
                    anchor={leadPara1.anchor}
                  />
                </>
              ) : null}
            </GeoAnswerLead>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-tech btn-primary">
              <span>{t("requestQuote")}</span>
              <span aria-hidden="true" className="rtl-flip">
                &rarr;
              </span>
            </Link>
            <Link href="/products" className="btn-tech">
              {t("allProducts")}
            </Link>
          </div>
        </div>
      </section>

      <section
        className="py-16 border-b border-subtle"
        aria-labelledby="product-overview"
      >
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="border border-subtle overflow-hidden bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.image}
                alt={`${product.h1} — ${product.material}`}
                title={product.h1}
                className="w-full h-[420px] object-cover"
              />
            </div>
            <div>
              <h2 id="product-overview" className="text-2xl font-bold mb-3">
                {t("overviewHeading")}
              </h2>
              <p className="text-sub text-accent mb-6 tracking-[0.08em] font-semibold">
                {product.tag}
                {tagIsSecondParagraph && leadPara2 ? (
                  <>
                    {" "}
                    <GeoInlineLeadLink
                      slug={leadPara2.slug}
                      anchor={leadPara2.anchor}
                    />
                  </>
                ) : null}
              </p>
              <p className="text-body leading-relaxed mb-8">
                {product.description}
                {!tagIsSecondParagraph && leadPara2 ? (
                  <>
                    {" "}
                    <GeoInlineLeadLink
                      slug={leadPara2.slug}
                      anchor={leadPara2.anchor}
                    />
                  </>
                ) : null}
              </p>
              <h3 className="data-label mb-3">{t("keyDimensions")}</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.specs.slice(0, 4).map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-primary p-3 border border-subtle"
                  >
                    <div className="data-label mb-1">{spec.label}</div>
                    <div className="data-value">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-16 border-b border-subtle cv-auto"
        aria-labelledby="geo-use-cases"
      >
        <div className="shell">
          <div className="text-label mb-4 uppercase">
            {t("applicationsEyebrow")}
          </div>
          <h2
            id="geo-use-cases"
            className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold mb-8"
          >
            {t("whereUsedHeading")}
          </h2>
          <div className="max-w-[900px]">
            <GeoUseCases items={product.useCases} />
          </div>
          <h3 className="data-label mt-10 mb-3">{t("environmentsHeading")}</h3>
          <ul className="flex flex-wrap gap-2">
            {product.applications.map((application) => (
              <li
                key={application}
                className="text-sub tracking-[0.08em] border border-subtle px-3 py-1.5"
              >
                {application}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="py-16 border-b border-subtle bg-surface cv-auto"
        aria-labelledby="geo-specs"
      >
        <div className="shell">
          <div className="text-label mb-4 uppercase">{t("techDataEyebrow")}</div>
          <h2
            id="geo-specs"
            className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold mb-8"
          >
            {t("coreParamsHeading")}
          </h2>
          <div className="max-w-[900px]">
            <GeoSpecTable
              caption={`${product.h1} — ${t("coreParamsHeading")}`}
              rows={product.specs}
            />
          </div>
        </div>
      </section>

      <section
        className="py-16 border-b border-subtle cv-auto"
        aria-labelledby="geo-comparison"
      >
        <div className="shell">
          <div className="text-label mb-4 uppercase">
            {t("selectionEyebrow")}
          </div>
          <h2
            id="geo-comparison"
            className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold mb-8"
          >
            {product.comparison.oursLabel} {t("vsWord")}{" "}
            {product.comparison.alternativeLabel}
          </h2>
          <div className="max-w-[1000px] overflow-x-auto">
            <GeoComparison
              caption={product.comparison.caption}
              rows={product.comparison.rows}
              oursLabel={product.comparison.oursLabel}
              alternativeLabel={product.comparison.alternativeLabel}
            />
          </div>
        </div>
      </section>

      <section className="py-16 cv-auto">
        <div className="shell">
          <div className="text-label mb-4 uppercase">{t("relatedEyebrow")}</div>
          <h2 className="text-2xl font-bold mb-8">{t("relatedHeading")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((candidate) => (
              <div key={candidate.slug} className="card-cq">
                <Link
                  href={`/products/${candidate.slug}`}
                  className="card-tech group block h-full"
                >
                  <h3 className="font-bold text-sm mb-2 group-hover:text-accent transition-colors">
                    {candidate.name}
                  </h3>
                  <p className="text-sub leading-relaxed mb-4">
                    {candidate.description}
                  </p>
                  <span className="btn-text uppercase tracking-[0.08em] text-xs">
                    <span>{t("overviewHeading")}</span>
                    <span aria-hidden="true" className="rtl-flip">
                      &rarr;
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sub">
            <Link
              href="/products"
              className="hover:text-accent transition-colors inline-flex items-center gap-2"
            >
              <span aria-hidden="true" className="rtl-flip">
                &larr;
              </span>
              <span>{t("backToCatalogue")}</span>
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
