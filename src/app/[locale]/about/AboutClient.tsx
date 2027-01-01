"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GeoLeadLinks } from "@/components/geo/GeoBlocks";
import { engineeringMetrics } from "@/data/navigation";

export default function AboutClient() {
  const t = useTranslations("aboutPage");
  const tHome = useTranslations("home");
  const tLinks = useTranslations("leadLinks");

  const capabilities = t.raw("capabilities") as string[];
  const exploreCards = t.raw("exploreCards") as Array<{
    title: string;
    desc: string;
    href: string;
  }>;
  const faqs = t.raw("faqs") as Array<{ q: string; a: string }>;

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-subtle">
        <div className="shell pt-32 pb-16">
          <div className="text-label mb-4 uppercase">{t("eyebrow")}</div>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">
            {t("titleStart")}
            <span className="metallic-text">{t("titleAccent")}</span>
            {t("titleEnd")}
          </h1>
          <p className="text-body max-w-[680px]">
            {t("subtitle")}
            <GeoLeadLinks
              slugs={[
                "wedge-wire-screen-element",
                "duplex-basket-strainer",
                "ai-datacenter-liquid-cooling-duplex-strainer",
              ]}
              anchors={[
                tLinks("wedge-wire-screen-element"),
                tLinks("duplex-basket-strainer"),
                tLinks("ai-datacenter-liquid-cooling-duplex-strainer"),
              ]}
              intro={tLinks("intro")}
              conjunction={tLinks("and")}
            />
          </p>
        </div>
      </section>

      <section id="specs" className="border-b border-subtle bg-surface">
        <div className="shell py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {engineeringMetrics.map((metric) => (
              <div key={metric.key} className="text-center">
                <div
                  className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold text-white mb-2 nums"
                  dir="ltr"
                >
                  {metric.value}
                </div>
                <div className="data-label">
                  {tHome(`metrics.${metric.key}`)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="factory" className="py-20 md:py-24 cv-auto">
        <div className="shell">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="text-label mb-4 uppercase">
                {t("manufacturingEyebrow")}
              </div>
              <h2 className="text-3xl font-bold mb-6">
                {t("manufacturingTitleStart")}
                <span className="metallic-text">
                  {t("manufacturingTitleAccent")}
                </span>
                {t("manufacturingTitleEnd")}
              </h2>
              <div className="space-y-4 text-body">
                <p>
                  {t("manufacturingBody")}
                  <GeoLeadLinks
                    slugs={[
                      "high-pressure-y-strainer",
                      "automatic-self-cleaning-strainer",
                      "skid-mounted-filtration-package",
                    ]}
                    anchors={[
                      tLinks("high-pressure-y-strainer"),
                      tLinks("automatic-self-cleaning-strainer"),
                      tLinks("skid-mounted-filtration-package"),
                    ]}
                    intro={tLinks("intro")}
                    conjunction={tLinks("and")}
                  />
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-6">
                  {capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center gap-2 bg-primary p-3 border border-subtle"
                    >
                      <span className="text-accent text-sub" aria-hidden="true">
                        &gt;
                      </span>
                      <span className="text-sub">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="border border-subtle overflow-hidden bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/factory-facility.webp"
                alt={t("factoryImageAlt")}
                loading="lazy"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="py-20 md:py-24 bg-surface border-t border-subtle cv-auto">
        <div className="shell">
          <div className="text-label mb-8 uppercase">{t("exploreEyebrow")}</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {exploreCards.map((card) => (
              <div key={card.title} className="card-cq">
                <Link href={card.href} className="card-tech group block h-full">
                  <h3 className="font-bold text-sm mb-2 group-hover:text-accent transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-sub leading-relaxed mb-4">{card.desc}</p>
                  <span className="btn-text uppercase tracking-[0.08em] text-xs">
                    <span>{t("viewSpecs")}</span>
                    <span aria-hidden="true" className="rtl-flip">
                      &rarr;
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24 cv-auto">
        <div className="shell max-w-[900px]">
          <div className="text-label mb-4 uppercase">{t("faqEyebrow")}</div>
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-bold mb-10">
            {t("faqTitleStart")}
            <span className="metallic-text">{t("faqTitleAccent")}</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="card-tech cursor-pointer group">
                <summary className="font-bold text-sm py-2 list-none flex justify-between items-center group-hover:text-accent transition-colors">
                  <span>{faq.q}</span>
                  <span
                    className="text-accent text-lg ms-4 shrink-0"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="text-sub leading-relaxed mt-3 pt-3 border-t border-subtle">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
