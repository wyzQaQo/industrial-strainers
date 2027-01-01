import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { buildMetadata } from "@/lib/page-metadata";
import { getLocalizedProducts } from "@/data/products-i18n";
import HomeClient from "./HomeClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "",
    title: t("homeTitle"),
    description: t("homeDescription"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const localizedProducts = getLocalizedProducts(locale);
  const blueOceanProducts = localizedProducts.filter((p) => p.isBlueOcean);
  const coreFeaturedSlugs = [
    "duplex-basket-strainer",
    "wedge-wire-screen-element",
    "high-pressure-y-strainer",
    "skid-mounted-filtration-package",
  ];
  const coreProducts = coreFeaturedSlugs
    .map((slug) => localizedProducts.find((p) => p.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <HomeClient
      blueOceanProducts={blueOceanProducts}
      coreProducts={coreProducts}
    />
  );
}
