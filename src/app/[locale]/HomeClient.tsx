"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GeoLeadLinks } from "@/components/geo/GeoBlocks";
import { leadItems } from "@/data/lead-links";
import { companyInfo, engineeringMetrics } from "@/data/navigation";
import type { Product } from "@/data/products";
import { CARD_SPEC_COUNT } from "@/data/products";
import Reveal from "@/components/ui/Reveal";

interface HomeClientProps {
  blueOceanProducts: Product[];
  coreProducts: Product[];
}

export default function HomeClient({
  blueOceanProducts,
  coreProducts,
}: HomeClientProps) {
  const locale = useLocale();
  const t = useTranslations("home");
  const tLinks = useTranslations("leadLinks");

  const standards = t.raw("standards") as Array<{
    icon: string;
    title: string;
    desc: string;
  }>;
  const reasons = t.raw("reasons") as Array<{ title: string; desc: string }>;
  const industries = t.raw("industries") as string[];

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      {/* Hero */}
      <section className="relative min-h-[88dvh] flex flex-col justify-end overflow-hidden pt-32 pb-16 md:pb-24">
        <div className="absolute inset-0 -z-20">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/25 via-transparent to-[#4d8dff]/15" />
          <div className="hero-texture absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        </div>
        <div className="absolute top-0 end-0 w-[46vw] h-[46vw] rounded-full bg-accent/10 blur-[140px] -z-10" />

        <div className="shell w-full relative">
          <p className="text-label mb-5 uppercase">
            {t("heroEyebrow")}
            <GeoLeadLinks
              items={leadItems(locale, [
                "ai-datacenter-liquid-cooling-duplex-strainer",
                "duplex-basket-strainer",
                "automatic-self-cleaning-strainer",
                "hastelloy-c276-strainer",
              ])}
              intro={tLinks("intro")}
              conjunction={tLinks("and")}
            />
          </p>
          <h1 className="text-[clamp(2.5rem,7.2vw,6.2rem)] leading-[0.94] tracking-[-0.04em] font-semibold max-w-[18ch]">
            {t("heroTitleStart")}
            <span className="metallic-text">{t("heroTitleAccent")}</span>
            {t("heroTitleEnd")}
          </h1>
          <p className="lead-copy mt-6 max-w-[56ch]">
            {t("heroSubtitle")}
            <GeoLeadLinks
              items={leadItems(locale, [
                "duplex-basket-strainer",
                "cdu-secondary-loop-backwash-skid",
                "wedge-wire-screen-element",
                "johnson-wedge-wire-screen-tube",
              ])}
              intro={tLinks("intro")}
              conjunction={tLinks("and")}
            />
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/contact" className="btn-tech btn-primary">
              <span>{t("heroCtaPrimary")}</span>
              <span aria-hidden="true" className="rtl-flip">
                &rarr;
              </span>
            </Link>
            <Link href="/products#ai-datacenter-cooling" className="btn-tech">
              <span>{t("heroCtaSecondary")}</span>
              <span aria-hidden="true" className="rtl-flip">
                &rarr;
              </span>
            </Link>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-10 gap-y-3 border-t border-subtle pt-5 text-sub">
            <span className="nums">{t("heroSpec1")}</span>
            <span className="nums">{t("heroSpec2")}</span>
            <span className="nums">{t("heroSpec3")}</span>
          </div>
        </div>
      </section>

      {/* Engineering Metrics Bar */}
      <section className="border-y border-subtle bg-surface/50 backdrop-blur">
        <div className="shell py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {engineeringMetrics.map((metric) => (
              <div key={metric.key} className="text-center">
                <div
                  className="text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold text-white mb-1 nums"
                  dir="ltr"
                >
                  {metric.value}
                </div>
                <div className="data-label">{t(`metrics.${metric.key}`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blue-Ocean Spotlight: AI Data Center Liquid Cooling */}
      <Reveal>
        <section className="py-20 md:py-28 border-b border-subtle bg-surface/40 cv-auto">
          <div className="shell">
            <div className="inline-block text-[0.7rem] font-bold tracking-[0.14em] uppercase px-3 py-1 border border-accent text-accent bg-accent/10 mb-4">
              {t("blueOceanEyebrow")}
            </div>
            <h2 className="text-[clamp(1.85rem,3.8vw,3rem)] font-bold mb-4 max-w-[900px]">
              {t("blueOceanTitle")}
            </h2>
            <p className="text-body max-w-[780px] mb-12">
              {t("blueOceanSubtitle")}
              <GeoLeadLinks
                items={leadItems(locale, [
                  "ai-datacenter-liquid-cooling-duplex-strainer",
                  "cdu-secondary-loop-backwash-skid",
                  "cdu-micro-slot-wedge-wire-basket",
                ])}
                intro={tLinks("intro")}
                conjunction={tLinks("and")}
              />
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {blueOceanProducts.map((prod) => (
                <div key={prod.slug} className="card-cq">
                  <article className="card-tech group !p-0 overflow-hidden h-full flex flex-col border-accent/40">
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
                      <span className="absolute top-3 start-3 text-[0.65rem] font-bold tracking-[0.12em] uppercase px-2 py-1 bg-primary/90 border border-accent text-accent">
                        {t("blueOceanBadge")}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-[0.7rem] tracking-[0.08em] text-accent uppercase font-semibold mb-1.5">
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
                        {prod.specs.slice(0, CARD_SPEC_COUNT).map((spec) => (
                          <div key={spec.label} className="bg-primary p-2 border border-subtle/60">
                            <div className="data-label">{spec.label}</div>
                            <div className="data-value mt-0.5">{spec.value}</div>
                          </div>
                        ))}
                      </div>
                      <Link
                        href={`/products/${prod.slug}`}
                        className="btn-text uppercase tracking-[0.08em] text-xs"
                      >
                        <span>{t("blueOceanCta")}</span>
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
      </Reveal>

      {/* Core Industrial Products Grid */}
      <Reveal>
        <section className="py-20 md:py-28 cv-auto">
          <div className="shell">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-label mb-3 uppercase">{t("productsEyebrow")}</p>
                <h2 className="text-[clamp(1.85rem,3.8vw,3rem)] font-bold mb-3">
                  {t("productsTitle")}
                </h2>
                <p className="text-body max-w-[620px]">
                  {t("productsSubtitle")}
                  <GeoLeadLinks
                    items={leadItems(locale, [
                      "duplex-basket-strainer",
                      "high-pressure-y-strainer",
                      "wedge-wire-screen-element",
                    ])}
                    intro={tLinks("intro")}
                    conjunction={tLinks("and")}
                  />
                </p>
              </div>
              <Link href="/products" className="btn-tech shrink-0">
                <span>{t("viewAllProducts")}</span>
                <span aria-hidden="true" className="rtl-flip">
                  &rarr;
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {coreProducts.map((p) => (
                <div key={p.slug} className="card-cq">
                  <Link
                    href={`/products/${p.slug}`}
                    className="card-tech group cursor-pointer !p-0 overflow-hidden h-full flex flex-col"
                  >
                    <div className="relative h-48 overflow-hidden bg-primary">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={`${p.h1} — ${p.material}`}
                        title={p.h1}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <h3 className="font-bold text-sm mb-2 group-hover:text-accent transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-sub mb-4 flex-1">{p.description}</p>
                      <div className="grid grid-cols-2 gap-1 mb-4">
                        {p.specs.slice(0, 4).map((f) => (
                          <div key={f.label} className="bg-primary p-2">
                            <div className="data-label">{f.label}</div>
                            <div className="data-value mt-0.5">{f.value}</div>
                          </div>
                        ))}
                      </div>
                      <span className="btn-text uppercase text-xs tracking-[0.08em]">
                        <span>{t("viewSpecs")}</span>
                        <span aria-hidden="true" className="rtl-flip">
                          &rarr;
                        </span>
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Industrial Standards */}
      <Reveal>
        <section className="py-20 md:py-28 bg-surface border-y border-subtle cv-auto">
          <div className="shell">
            <p className="text-label mb-3 uppercase">{t("standardsEyebrow")}</p>
            <h2 className="text-[clamp(1.85rem,3.8vw,3rem)] font-bold mb-14">
              {t("standardsTitle")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {standards.map((s) => (
                <div key={s.title} className="card-tech group">
                  <div className="flex gap-4">
                    <div className="w-14 h-14 border border-accent flex items-center justify-center shrink-0">
                      <span className="text-accent font-bold text-xs" dir="ltr">
                        {s.icon}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-sm mb-2">{s.title}</h3>
                      <p className="text-sub leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Why PUREFLOW */}
      <Reveal>
        <section className="py-20 md:py-28 cv-auto">
          <div className="shell">
            <div className="grid lg:grid-cols-2 gap-14 items-start">
              <div>
                <p className="text-label mb-3 uppercase">{t("whyEyebrow")}</p>
                <h2 className="text-[clamp(1.85rem,3.8vw,3rem)] font-bold mb-6">
                  {t("whyTitle")}
                </h2>
                <p className="text-body leading-relaxed mb-8 max-w-[520px]">
                  {t("whySubtitle")}
                </p>
                <Link href="/contact" className="btn-tech btn-primary">
                  {t("whyCta")}
                </Link>
              </div>
              <div className="space-y-3">
                {reasons.map((r) => (
                  <div key={r.title} className="card-tech">
                    <h3 className="font-bold text-sm mb-1.5">{r.title}</h3>
                    <p className="text-sub leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Sectors Served */}
      <section className="py-20 border-t border-subtle cv-auto">
        <div className="shell">
          <p className="text-label mb-6 uppercase">{t("industriesEyebrow")}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-accent/10">
            {industries.map((ind) => (
              <div
                key={ind}
                className="bg-primary p-7 flex items-center justify-center text-center hover:bg-surface transition-colors cursor-default group"
              >
                <span className="text-sub tracking-[0.12em] group-hover:text-accent transition-colors">
                  {ind}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <Reveal>
        <section className="py-20 md:py-28 border-t border-subtle relative cv-auto">
          <div className="absolute inset-0 bg-surface/50" />
          <div className="shell text-center relative z-10">
            <h2 className="text-[clamp(1.85rem,4.6vw,3.3rem)] font-bold mb-6 max-w-[820px] mx-auto">
              {t("ctaTitleStart")}
              <span className="metallic-text">{t("ctaTitleAccent")}</span>
              {t("ctaTitleEnd")}
            </h2>
            <p className="text-body max-w-[560px] mx-auto mb-10">
              {t("ctaSubtitle")}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-tech btn-primary">
                {t("ctaButton")}
              </Link>
              <a
                href={companyInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tech"
              >
                <span>WhatsApp</span>
                <span dir="ltr">{companyInfo.whatsapp}</span>
              </a>
            </div>
            <div className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-3 border-t border-subtle pt-5 text-sub">
              <div className="flex items-center gap-2">
                <span className="text-accent">{t("ctaEmailLabel")}</span>
                <a
                  href={`mailto:${companyInfo.email}`}
                  dir="ltr"
                  className="hover:text-accent transition-colors"
                >
                  {companyInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent">{t("ctaWaLabel")}</span>
                <a
                  href={companyInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="hover:text-accent transition-colors"
                >
                  {companyInfo.whatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent">{t("ctaResponseLabel")}</span>
                <span>{t("ctaResponseValue")}</span>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}
