"use client";

import { useState, useId } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { GeoLeadLinks } from "@/components/geo/GeoBlocks";
import { companyInfo } from "@/data/navigation";

export default function ContactClient() {
  const t = useTranslations("contactPage");
  const tAbout = useTranslations("aboutPage");
  const tLinks = useTranslations("leadLinks");
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    category: "",
    message: "",
  });

  const formHeadingId = useId();
  const categories = t.raw("categories") as string[];
  const faqs = t.raw("faqs") as Array<{ q: string; a: string }>;
  const exploreCards = tAbout.raw("exploreCards") as Array<{
    title: string;
    desc: string;
    href: string;
  }>;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setRefCode(`PF-${Date.now().toString(36).toUpperCase()}`);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-[80vh] flex items-center justify-center relative z-10">
        <div
          role="status"
          aria-live="polite"
          className="text-center max-w-[540px] mx-auto px-6 py-20"
        >
          <div className="w-20 h-20 border-2 border-accent flex items-center justify-center mx-auto mb-8">
            <span className="text-accent text-3xl" aria-hidden="true">
              &#10003;
            </span>
          </div>
          <div className="text-label mb-4 uppercase">{t("receivedEyebrow")}</div>
          <h1 className="text-3xl font-bold mb-4">
            {t("receivedTitleStart")}
            <span className="text-accent">{t("receivedTitleAccent")}</span>
          </h1>
          <p className="text-body mb-6">{t("receivedBody")}</p>
          <p className="text-sub mb-8" dir="ltr">
            REF: {refCode}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setForm({
                  name: "",
                  email: "",
                  company: "",
                  category: "",
                  message: "",
                });
              }}
              className="btn-tech"
            >
              {t("submitAnother")}
            </button>
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tech btn-primary"
            >
              <span dir="ltr">WhatsApp {companyInfo.whatsapp}</span>
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <section className="min-h-[40vh] flex items-center border-b border-subtle">
        <div className="shell pt-32 pb-16">
          <div className="text-label mb-4 uppercase">{t("eyebrow")}</div>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-4">
            {t("titleStart")}
            <span className="metallic-text">{t("titleAccent")}</span>
          </h1>
          <p className="text-body max-w-[660px]">
            {t("subtitle")}
            <GeoLeadLinks
              slugs={[
                "cdu-secondary-loop-backwash-skid",
                "high-pressure-y-strainer",
              ]}
              anchors={[
                tLinks("cdu-secondary-loop-backwash-skid"),
                tLinks("high-pressure-y-strainer"),
              ]}
              intro={tLinks("intro")}
              conjunction={tLinks("and")}
            />
          </p>
          <p className="text-body max-w-[660px] mt-4">
            {t("leadNote")}
            <GeoLeadLinks
              slugs={[
                "duplex-basket-strainer",
                "wedge-wire-screen-element",
              ]}
              anchors={[
                tLinks("duplex-basket-strainer"),
                tLinks("wedge-wire-screen-element"),
              ]}
              intro={tLinks("intro")}
              conjunction={tLinks("and")}
            />
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="shell">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <h2
                id={formHeadingId}
                className="font-bold text-sm mb-6 uppercase tracking-[0.14em]"
              >
                {t("formHeading")}
              </h2>
              <form
                onSubmit={handleSubmit}
                aria-labelledby={formHeadingId}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="field-group">
                    <label
                      htmlFor="rfq-name"
                      className="block text-sub tracking-[0.12em] text-muted uppercase mb-2"
                    >
                      {t("nameLabel")} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="rfq-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      enterKeyHint="next"
                      aria-describedby="rfq-name-err"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full bg-surface border border-subtle p-4 text-body text-white focus:border-accent focus:outline-none transition-colors"
                      placeholder={t("namePlaceholder")}
                    />
                    <span
                      id="rfq-name-err"
                      className="field-error-hint hidden text-xs text-red-400 mt-1.5"
                    >
                      {t("nameError")}
                    </span>
                  </div>

                  <div className="field-group">
                    <label
                      htmlFor="rfq-email"
                      className="block text-sub tracking-[0.12em] text-muted uppercase mb-2"
                    >
                      {t("emailLabel")} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="rfq-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="next"
                      aria-describedby="rfq-email-err"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full bg-surface border border-subtle p-4 text-body text-white focus:border-accent focus:outline-none transition-colors"
                      placeholder={t("emailPlaceholder")}
                    />
                    <span
                      id="rfq-email-err"
                      className="field-error-hint hidden text-xs text-red-400 mt-1.5"
                    >
                      {t("emailError")}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="field-group">
                    <label
                      htmlFor="rfq-company"
                      className="block text-sub tracking-[0.12em] text-muted uppercase mb-2"
                    >
                      {t("companyLabel")}
                    </label>
                    <input
                      id="rfq-company"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      enterKeyHint="next"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      className="w-full bg-surface border border-subtle p-4 text-body text-white focus:border-accent focus:outline-none transition-colors"
                      placeholder={t("companyPlaceholder")}
                    />
                  </div>

                  <div className="field-group">
                    <label
                      htmlFor="rfq-category"
                      className="block text-sub tracking-[0.12em] text-muted uppercase mb-2"
                    >
                      {t("categoryLabel")}
                    </label>
                    <select
                      id="rfq-category"
                      name="category"
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                      className="w-full bg-surface border border-subtle p-4 text-body text-white focus:border-accent focus:outline-none transition-colors"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat} className="bg-primary text-white">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field-group">
                  <label
                    htmlFor="rfq-spec"
                    className="block text-sub tracking-[0.12em] text-muted uppercase mb-2"
                  >
                    {t("specLabel")} <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="rfq-spec"
                    name="specification"
                    required
                    minLength={10}
                    rows={5}
                    aria-describedby="rfq-spec-err"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-surface border border-subtle p-4 text-body text-white focus:border-accent focus:outline-none transition-colors"
                    placeholder={t("specPlaceholder")}
                  />
                  <span
                    id="rfq-spec-err"
                    className="field-error-hint hidden text-xs text-red-400 mt-1.5"
                  >
                    {t("specError")}
                  </span>
                </div>

                <button
                  type="submit"
                  className="btn-tech btn-primary w-full justify-center"
                >
                  <span>{t("submitButton")}</span>
                  <span aria-hidden="true" className="rtl-flip">
                    &rarr;
                  </span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <h2 className="font-bold text-sm mb-4 uppercase tracking-[0.14em]">
                {t("detailsHeading")}
              </h2>

              <div className="card-tech">
                <h3 className="font-bold text-sm mb-4">
                  {t("directCardTitle")}
                </h3>
                <div className="space-y-3 text-sub">
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${companyInfo.email}`}
                      dir="ltr"
                      className="text-primary hover:text-accent transition-colors inline-block"
                    >
                      {companyInfo.email}
                    </a>
                  </p>
                  <p>
                    WhatsApp:{" "}
                    <a
                      href={companyInfo.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="text-primary hover:text-accent transition-colors inline-block"
                    >
                      {companyInfo.whatsapp}
                    </a>
                  </p>
                </div>
              </div>

              <div className="card-tech">
                <h3 className="font-bold text-sm mb-4">
                  {t("addressCardTitle")}
                </h3>
                <p className="text-sub leading-relaxed">{companyInfo.address}</p>
              </div>

              <a
                href={`${companyInfo.whatsappUrl}?text=${encodeURIComponent("Hello PUREFLOW Engineering, I would like a technical quotation.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="card-tech flex items-center gap-4 hover:border-accent transition-colors block cursor-pointer"
              >
                <div className="w-12 h-12 bg-[#25D366] flex items-center justify-center shrink-0">
                  <span className="text-[#06121a] font-bold" dir="ltr">
                    WA
                  </span>
                </div>
                <div>
                  <div className="font-bold text-sm">{t("waTitle")}</div>
                  <div className="text-sub" dir="ltr">
                    {t("waSubtitle")}
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface border-t border-subtle cv-auto">
        <div className="shell">
          <div className="text-label mb-6 uppercase">{t("browseEyebrow")}</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {exploreCards.map((card) => (
              <Link key={card.title} href={card.href} className="card-tech group">
                <h3 className="font-bold text-sm mb-2 group-hover:text-accent transition-colors">
                  {card.title}
                </h3>
                <p className="text-sub leading-relaxed">{card.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 cv-auto">
        <div className="shell max-w-[900px]">
          <div className="text-label mb-4 uppercase">{t("faqEyebrow")}</div>
          <h2 className="text-2xl font-bold mb-10">
            {t("faqTitleStart")}
            <span className="metallic-text">{t("faqTitleAccent")}</span>
            {t("faqTitleEnd")}
          </h2>
          <div className="space-y-3">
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
