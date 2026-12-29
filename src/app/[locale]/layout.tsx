import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale, getMessages, getTranslations } from "next-intl/server";
import { routing, isRtlLocale } from "@/i18n/routing";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import QuickInquiryPopover from "@/components/ui/QuickInquiryPopover";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  renderJSONLD,
  buildFAQSchema,
} from "@/lib/seo-schema";
import { companyInfo } from "@/data/navigation";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL("https://100duplex.com"),
  // Canonical and hreflang alternates are emitted per-route via src/lib/page-metadata.ts
};

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const [messages, tFooter, tAbout] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: "footer" }),
    getTranslations({ locale, namespace: "aboutPage" }),
  ]);

  const orgSchema = buildOrganizationSchema({
    name: companyInfo.name,
    url: companyInfo.url,
    description: tFooter("description"),
    telephone: companyInfo.whatsapp,
    email: companyInfo.email,
    address: {
      streetAddress: "Binhai Industrial Park",
      addressLocality: "Wenzhou",
      addressRegion: "Zhejiang",
      postalCode: "325000",
      addressCountry: "CN",
    },
  });

  const websiteSchema = buildWebSiteSchema(
    companyInfo.url,
    companyInfo.name,
    `${companyInfo.url}/${locale}/products?q={search_term_string}`
  );

  const faqItems = (
    tAbout.raw("faqs") as Array<{ q: string; a: string }>
  ).map((item) => ({
    question: item.q,
    answer: item.a,
  }));

  const generalFAQSchema = buildFAQSchema(faqItems);
  const dir = isRtlLocale(locale) ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`dark ${displayFont.variable} ${bodyFont.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: renderJSONLD(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: renderJSONLD(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: renderJSONLD(generalFAQSchema) }}
        />
      </head>
      <body className="bg-primary text-primary antialiased">
        <div className="scroll-progress-bar" aria-hidden="true" />
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          {children}
          <Footer />
          <QuickInquiryPopover />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
