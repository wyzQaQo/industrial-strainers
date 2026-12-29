"use client";

import { Link } from "@/i18n/navigation";
import { companyInfo, navLinks, certifications } from "@/data/navigation";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  return (
    <footer className="border-t border-subtle relative z-10 cv-auto">
      <div className="shell py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border border-accent flex items-center justify-center">
                <span className="text-accent font-bold text-sm" dir="ltr">
                  PF
                </span>
              </div>
              <div>
                <div className="text-white font-bold text-xs tracking-[0.1em]" dir="ltr">
                  {companyInfo.shortName}
                </div>
                <div className="text-muted text-sub tracking-[0.15em]" dir="ltr">
                  INDUSTRIAL
                </div>
              </div>
            </div>
            <p className="text-sub leading-relaxed">{t("description")}</p>
          </div>

          <div>
            <p className="text-sub tracking-[0.18em] text-muted uppercase mb-4">
              {t("navigation")}
            </p>
            <div className="space-y-2">
              {navLinks.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="block text-sub hover:text-accent transition-colors"
                >
                  {tNav(item.key)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sub tracking-[0.18em] text-muted uppercase mb-4">
              {t("contact")}
            </p>
            <div className="space-y-2 text-sub">
              <p>
                {t("whatsappLabel")}:{" "}
                <a
                  href={companyInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="hover:text-accent transition-colors inline-block"
                >
                  {companyInfo.whatsapp}
                </a>
              </p>
              <p>
                {t("emailLabel")}:{" "}
                <a
                  href={`mailto:${companyInfo.email}`}
                  dir="ltr"
                  className="hover:text-accent transition-colors inline-block"
                >
                  {companyInfo.email}
                </a>
              </p>
              <p className="mt-2">{companyInfo.address}</p>
            </div>
          </div>

          <div>
            <p className="text-sub tracking-[0.18em] text-muted uppercase mb-4">
              {t("certifications")}
            </p>
            <div className="space-y-1 text-sub" dir="ltr">
              {certifications.map((cert) => (
                <p key={cert}>{cert}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-subtle flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-sub">
            &copy; {new Date().getFullYear()}{" "}
            <span dir="ltr">{companyInfo.name}</span>. {t("rights")}
          </p>
          <p className="text-sub text-muted">{t("legalNote")}</p>
        </div>
      </div>
    </footer>
  );
}
