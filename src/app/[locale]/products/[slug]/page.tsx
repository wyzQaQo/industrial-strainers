import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import {
  products,
  getProductBySlug,
  productSections,
} from "@/data/products";
import {
  GeoAnswerLead,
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
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found | PUREFLOW INDUSTRIAL" };
  }

  // The raw h1 plus the brand ran to 86 characters; buildMetadata now clamps,
  // but the brand suffix is what gets cut, so drop it here and let the clamp
  // only ever trim the product phrase itself.
  const title = product.h1;

  return buildMetadata({
    path: `/products/${product.slug}`,
    title,
    description: product.answerLead,
    keywords: product.keywords,
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const section = productSections.find((entry) => entry.id === product.section);
  const related = products
    .filter((candidate) => candidate.slug !== product.slug)
    .slice(0, 3);

  const productSchema = generateProductSchema(product);
  const faqSchema = generateProductFAQSchema(product);
  const breadcrumbSchema = generateBreadcrumbSchema(product);
  const webPageSchema = generateWebPageSchema(product);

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
          <nav aria-label="Breadcrumb" className="text-sub mb-6 flex flex-wrap gap-2">
            <Link href="/" className="hover:text-accent transition-colors">
              HOME
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="hover:text-accent transition-colors">
              PRODUCTS
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-sub">{product.category.toUpperCase()}</span>
          </nav>

          <div className="text-label mb-4">{section ? section.title.toUpperCase() : "PRODUCT"}</div>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 max-w-[900px]">
            {product.h1}
          </h1>

          {/* GEO: answer-first lead — the sentence an answer engine quotes. */}
          <div className="max-w-[760px]">
            <GeoAnswerLead>{product.answerLead}</GeoAnswerLead>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-tech btn-primary">
              REQUEST QUOTE &rarr;
            </Link>
            <Link href="/products" className="btn-tech">
              ALL PRODUCTS
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 border-b border-subtle" aria-labelledby="product-overview">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="border border-subtle overflow-hidden">
              <img
                src={product.image}
                alt={product.h1 + " — " + product.material} title={product.h1}
                className="w-full h-[420px] object-cover opacity-60"
              />
            </div>
            <div>
              <h2 id="product-overview" className="text-2xl font-bold mb-3">Product Overview</h2>
              <p className="text-sub text-accent mb-6 tracking-[0.1em]">{product.tag}</p>
              <p className="text-body leading-relaxed mb-8">
                {product.description}
              </p>
              <h3 className="data-label mb-3">KEY DIMENSIONS</h3>
              <div className="grid grid-cols-2 gap-1">
                {product.specs.slice(0, 4).map((spec) => (
                  <div key={spec.label} className="bg-primary p-3 border border-subtle">
                    <div className="data-label mb-1">{spec.label}</div>
                    <div className="data-value !text-[11px]">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GEO module 1 — use cases */}
      <section className="py-16 border-b border-subtle" aria-labelledby="geo-use-cases">
        <div className="shell">
          <div className="text-label mb-4">APPLICATIONS</div>
          <h2 id="geo-use-cases" className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold mb-8">
            Where It Is Used
          </h2>
          <div className="max-w-[900px]">
            <GeoUseCases items={product.useCases} />
          </div>
          <h3 className="data-label mt-10 mb-3">ENVIRONMENTS SERVED</h3>
          <ul className="flex flex-wrap gap-2">
            {product.applications.map((application) => (
              <li
                key={application}
                className="text-sub tracking-[0.1em] text-sub border border-subtle px-3 py-1.5"
              >
                {application.toUpperCase()}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* GEO module 2 — spec table */}
      <section className="py-16 border-b border-subtle bg-surface" aria-labelledby="geo-specs">
        <div className="shell">
          <div className="text-label mb-4">TECHNICAL DATA</div>
          <h2 id="geo-specs" className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold mb-8">
            Core Parameters
          </h2>
          <div className="max-w-[900px]">
            <GeoSpecTable
              caption={`${product.h1} — core parameters`}
              rows={product.specs}
            />
          </div>
        </div>
      </section>

      {/* GEO module 3 — comparison */}
      <section className="py-16 border-b border-subtle" aria-labelledby="geo-comparison">
        <div className="shell">
          <div className="text-label mb-4">SELECTION GUIDE</div>
          <h2 id="geo-comparison" className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold mb-8">
            {product.name} vs {product.comparison.alternativeLabel}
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

      {/* Internal links */}
      <section className="py-16">
        <div className="shell">
          <div className="text-label mb-4">RELATED PRODUCTS</div>
          <h2 className="text-2xl font-bold mb-8">Other Strainers and Screens</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((candidate) => (
              <Link
                key={candidate.slug}
                href={`/products/${candidate.slug}`}
                className="card-tech group"
              >
                <h3 className="font-bold text-sm mb-2 group-hover:text-accent transition-colors">
                  {candidate.name}
                </h3>
                <p className="text-sub leading-relaxed mb-3">
                  {candidate.description}
                </p>
                <span className="text-sub tracking-[0.15em] text-accent group-hover:translate-x-1 transition-transform inline-block">
                  VIEW {candidate.name} SPECIFICATIONS &rarr;
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-10 text-sub">
            <Link href="/products" className="hover:text-accent transition-colors">
              &larr; BACK TO THE FULL STRAINER CATALOGUE
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
