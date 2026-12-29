"use client";

import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";

const LOCALE_LABELS: Record<string, string> = {
  en: "English",
  de: "Deutsch",
  es: "Español",
  ar: "العربية",
  ru: "Русский",
};

const LOCALE_CODES: Record<string, string> = {
  en: "EN",
  de: "DE",
  es: "ES",
  ar: "AR",
  ru: "RU",
};

export default function LanguageSwitcher({
  inline = false,
  onNavigate,
}: {
  inline?: boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const currentLocale = useLocale();
  const t = useTranslations("nav");

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const close = () => {
    setOpen(false);
    onNavigate?.();
  };

  if (inline) {
    return (
      <div className="flex flex-wrap gap-4">
        {routing.locales.map((locale) => (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            onClick={close}
            className={`text-sm tracking-[0.06em] transition-colors ${
              locale === currentLocale
                ? "text-accent font-semibold"
                : "text-sub hover:text-accent"
            }`}
          >
            {LOCALE_LABELS[locale] ?? locale}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={t("selectLanguage")}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-xs text-sub hover:text-accent tracking-[0.1em] transition-colors cursor-pointer"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.7-3.8 9s1.3 6.4 3.8 9" />
        </svg>
        <span dir="ltr">{LOCALE_CODES[currentLocale] ?? "EN"}</span>
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute end-0 top-full mt-2 min-w-[155px] bg-primary border border-subtle shadow-lg z-50"
        >
          {routing.locales.map((locale) => (
            <Link
              key={locale}
              href={pathname}
              locale={locale}
              role="option"
              aria-selected={locale === currentLocale}
              onClick={close}
              className={`block px-4 py-2.5 text-xs tracking-[0.06em] transition-colors hover:bg-surface ${
                locale === currentLocale ? "text-accent font-semibold" : "text-sub"
              }`}
            >
              {LOCALE_LABELS[locale] ?? locale}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
