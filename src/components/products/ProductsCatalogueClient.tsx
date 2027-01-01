"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GeoLeadLinks } from "@/components/geo/GeoBlocks";
import { leadItems } from "@/data/lead-links";
import type { Product, ProductSection } from "@/data/products";
import { CARD_SPEC_COUNT } from "@/data/products";

interface SectionItem {
  id: ProductSection;
  title: string;
  intro: string;
}

interface ProductsCatalogueClientProps {
  sections: SectionItem[];
  products: Product[];
  labels: {
    filterAll: string;
    viewSpecsPrefix: string;
    blueOceanBadge: string;
    leadLinksIntro: string;
    leadLinksAnd: string;
  };
}

export default function ProductsCatalogueClient({
  sections,
  products,
  labels,
}: ProductsCatalogueClientProps) {
  const locale = useLocale();
  const [activeSection, setActiveSection] = useState<ProductSection | "all">("all");

  const visibleSections =
    activeSection === "all"
      ? sections
      : sections.filter((section) => section.id === activeSection);

  return (
    <>
      <div className="border-b border-subtle bg-surface/50 sticky top-[72px] z-30 backdrop-blur">
        <div className="shell py-4 flex flex-wrap gap-2" role="tablist" aria-label={labels.filterAll}>
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === "all"}
            onClick={() => setActiveSection("all")}
            className={`px-3.5 py-2 text-xs font-semibold tracking-[0.06em] border transition-colors cursor-pointer ${
              activeSection === "all"
                ? "bg-accent text-[#06121a] border-accent"
                : "border-subtle text-sub hover:border-accent hover:text-primary"
            }`}
          >
            {labels.filterAll} ({products.length})
          </button>
          {sections.map((section) => {
            const count = products.filter((p) => p.section === section.id).length;
            const selected = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveSection(section.id)}
                className={`px-3.5 py-2 text-xs font-semibold tracking-[0.06em] border transition-colors cursor-pointer ${
                  selected
                    ? "bg-accent text-[#06121a] border-accent"
                    : "border-subtle text-sub hover:border-accent hover:text-primary"
                }`}
              >
                {section.title} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {visibleSections.map((section, idx) => {
        const sectionProducts = products.filter((p) => p.section === section.id);
        return (
          <section
            key={section.id}
            id={section.id}
            className={`py-16 border-b border-subtle last:border-b-0 ${idx > 0 ? "cv-auto" : ""}`}
            aria-labelledby={`${section.id}-heading`}
          >
            <div className="shell">
              {section.id === "ai-datacenter-cooling" && (
                <div className="inline-block text-[0.7rem] font-bold tracking-[0.14em] uppercase px-2.5 py-1 border border-accent text-accent bg-accent/10 mb-3">
                  {labels.blueOceanBadge}
                </div>
              )}
              <h2
                id={`${section.id}-heading`}
                className="text-[clamp(1.5rem,3vw,2.25rem)] font-bold mb-3"
              >
                {section.title}
              </h2>
              <p className="text-body max-w-[760px] mb-10">
                {section.intro}
                {section.id === "ai-datacenter-cooling" ? (
                  <GeoLeadLinks
                    items={leadItems(locale, [
                      "ai-datacenter-liquid-cooling-duplex-strainer",
                      "cdu-secondary-loop-backwash-skid",
                      "cdu-micro-slot-wedge-wire-basket",
                    ])}
                    intro={labels.leadLinksIntro}
                    conjunction={labels.leadLinksAnd}
                  />
                ) : null}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {sectionProducts.map((prod) => (
                  <div key={prod.slug} className="card-cq">
                    <article className="card-tech group !p-0 overflow-hidden h-full flex flex-col">
                      <div className="relative aspect-[4/3] overflow-hidden bg-primary">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={prod.image}
                          alt={`${prod.h1} — ${prod.material}`}
                          title={prod.h1}
                          loading="lazy"
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                        {prod.isBlueOcean && (
                          <span className="absolute top-3 start-3 text-[0.65rem] font-bold tracking-[0.12em] uppercase px-2 py-1 bg-primary/90 border border-accent text-accent">
                            {labels.blueOceanBadge}
                          </span>
                        )}
                      </div>
                      <div className="p-5 flex-1 flex flex-col">
                        <p className="text-[0.7rem] tracking-[0.1em] text-accent uppercase font-semibold mb-1.5">
                          {prod.tag}
                        </p>
                        <h3 className="font-bold text-sm mb-2 group-hover:text-accent transition-colors">
                          <Link
                            href={`/products/${prod.slug}`}
                            className="hover:underline underline-offset-4"
                          >
                            {prod.name}
                          </Link>
                        </h3>
                        <p className="text-sub mb-4 flex-1">{prod.description}</p>
                        <div className="grid grid-cols-2 gap-1.5 mb-5 card-cq-specs">
                          {prod.specs.slice(0, CARD_SPEC_COUNT).map((ft) => (
                            <div key={ft.label} className="bg-primary p-2 border border-subtle/60">
                              <div className="data-label">{ft.label}</div>
                              <div className="data-value mt-0.5">{ft.value}</div>
                            </div>
                          ))}
                        </div>
                        <Link
                          href={`/products/${prod.slug}`}
                          className="btn-text tracking-[0.08em] uppercase text-xs"
                        >
                          <span>{labels.viewSpecsPrefix}</span>
                          <span aria-hidden="true" className="rtl-flip">
                            &rarr;
                          </span>
                        </Link>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
