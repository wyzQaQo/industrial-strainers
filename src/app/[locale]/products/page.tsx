import type { Metadata } from "next";
import { buildMetadata } from "@/lib/page-metadata";
import { Link } from "@/i18n/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import {
  products,
  productSections,
  getProductsBySection,
  CARD_SPEC_COUNT,
} from "@/data/products";
import { SITE_URL } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  path: "/products",
  title:
    "Industrial Strainers & Wedge Wire Screens | Duplex, Y-Type, Self-Cleaning",
  description:
    "Full catalogue of 316L stainless steel industrial strainers: duplex basket strainers, Y-type strainers, automatic self-cleaning strainers, wedge wire screen elements and skid-mounted filtration packages. API 6D and PED certified.",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  // The catalogue hub carried no structured data of its own — only the
  // site-wide Organization/WebSite graphs — so a crawler landing here could not
  // tell that this URL indexes the product range. ItemList names every product
  // with its canonical URL, and the breadcrumb fixes the hub's position.
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Industrial Strainers & Wedge Wire Screens",
    description:
      "Full catalogue of 316L stainless steel industrial strainers: duplex basket, Y-type, automatic self-cleaning, wedge wire screen elements.",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: `${SITE_URL}/products/${p.slug}`,
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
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
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">Industrial strainers and wedge wire screens</h1>
          <p className="text-body max-w-[600px]">Duplex, Y-type, automatic self-cleaning, wedge wire, and engineered skid packages in 316L stainless steel.</p>
        </div>
      </section>

      {productSections.map((section) => {
        const sectionProducts = getProductsBySection(section.id);
        return (
          <section
            key={section.id}
            id={section.id}
            className="py-16 border-b border-subtle last:border-b-0"
            aria-labelledby={`${section.id}-heading`}
          >
            <div className="shell">
              <h2
                id={`${section.id}-heading`}
                className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold mb-3"
              >
                {section.title}
              </h2>
              <p className="text-sub max-w-[640px] mb-10">
                {section.intro.toUpperCase()}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {sectionProducts.map((prod) => (
                  <div key={prod.slug} className="card-tech group !p-0 overflow-hidden">
                    <div className="relative h-52 overflow-hidden">
                      <img src={prod.image} alt={prod.name + " industrial filtration product"} title={prod.name} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-transform duration-200 group-hover:scale-[1.03]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-sm mb-1 group-hover:text-accent transition-colors">
                        <Link href={`/products/${prod.slug}`} className="hover:underline underline-offset-4">
                          {prod.name}
                        </Link>
                      </h3>
                      <p className="text-sub mb-4">{prod.description}</p>
                      <div className="grid grid-cols-2 gap-1 mb-4">
                        {prod.specs.slice(0, CARD_SPEC_COUNT).map((ft) => (
                          <div key={ft.label} className="bg-primary p-2">
                            <div className="text-sub text-muted uppercase tracking-wider">{ft.label}</div>
                            <div className="text-sub font-bold text-white">{ft.value}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-col gap-3">
                        <Link
                          href={`/products/${prod.slug}`}
                          className="text-sub tracking-[0.15em] text-accent hover:translate-x-1 transition-transform inline-block"
                        >
                          View {prod.name} specifications
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="py-16" aria-labelledby="products-select-heading">
        <div className="shell grid gap-10 md:grid-cols-2">
          <div>
            <h2 id="products-select-heading" className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold mb-4">
              How to Select a Strainer
            </h2>
            <p className="text-sm text-sub leading-relaxed mb-6">
              Four parameters decide the model, and they are interdependent — a change in one usually moves the others. Quoting a strainer without all four produces a unit that fits the pipe but not the duty.
            </p>
            <dl className="space-y-4">
              <div>
                <dt className="text-white font-semibold text-sm">Line size and connection standard</dt>
                <dd className="text-sm text-sub leading-relaxed">Nominal bore plus the flange standard — ASME B16.5, EN 1092-1 or JIS. A strainer drilled to the wrong standard cannot be installed regardless of its pressure rating.</dd>
              </div>
              <div>
                <dt className="text-white font-semibold text-sm">Pressure class and design code</dt>
                <dd className="text-sm text-sub leading-relaxed">The rating has to cover the design pressure, not the operating pressure. Specify whether the vessel is designed to ASME VIII or PED, because the calculation and the documentation differ.</dd>
              </div>
              <div>
                <dt className="text-white font-semibold text-sm">Mesh or perforation size</dt>
                <dd className="text-sm text-sub leading-relaxed">Set by the smallest particle the downstream equipment can tolerate, not by habit. An oversized basket passes the debris it was bought to stop; an undersized one blinds and costs pressure drop.</dd>
              </div>
              <div>
                <dt className="text-white font-semibold text-sm">Body and trim material</dt>
                <dd className="text-sm text-sub leading-relaxed">Carbon steel, 304 or 316L, duplex, or an exotic alloy. The fluid, not the budget, should decide — and the gasket and screen material have to be named separately.</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold mb-4">
              Documentation Supplied With Every Unit
            </h2>
            <p className="text-sm text-sub leading-relaxed mb-6">
              For a pressure-retaining item the paperwork is part of the product. These are issued against the serial number on the nameplate, not against the catalogue entry.
            </p>
            <ul className="space-y-4 text-sm text-sub leading-relaxed">
              <li><span className="text-white font-semibold">Material certificates.</span> EN 10204 3.1 mill certificates for the body and the screen, traceable to the heat number.</li>
              <li><span className="text-white font-semibold">Pressure test record.</span> Hydrostatic or pneumatic test at 1.5× design pressure, with the hold time and the result recorded.</li>
              <li><span className="text-white font-semibold">Dimensional and NDE reports.</span> Weld maps with the NDE method and acceptance criteria where the code requires it.</li>
              <li><span className="text-white font-semibold">Installation and maintenance data.</span> Flow direction, basket removal clearance and the torque figures for the cover bolts.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16" aria-labelledby="products-rfq-heading">
        <div className="shell">
          <h2 id="products-rfq-heading" className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold mb-3">
            Need a configuration that is not listed?
          </h2>
          <p className="text-sub max-w-[640px] mb-6">
            SEND THE P&amp;ID OR DATASHEET. CUSTOM FLANGE DRILLING, EXOTIC ALLOYS, SPECIAL MESH SIZES AND ENGINEERED SKIDS ARE QUOTED WITHIN 48 HOURS.
          </p>
          <Link href="/contact" className="btn-tech btn-primary">Request a custom quote</Link>
        </div>
      </section>
    </main>
  );
}
