"use client";
/**
 * Language switcher for the four live locales (en/ar/ru/es).
 *
 * Two render modes:
 *  - dropdown (default): globe + current code, used in the desktop nav.
 *  - inline: a flat row of native-named links, used inside the mobile menu.
 *
 * Uses next-intl's navigation Link with an explicit `locale`, so each entry
 * is a real prefetched anchor that switches the whole page to that locale.
 * The current path is carried over (usePathname strips the locale prefix, and
 * Link re-applies the target one), matching next-intl's documented pattern.
 */
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { useLocale } from "next-intl";

const LOCALE_LABELS: Record<string, string> = {
  en: "English",
  ar: "العربية",
  ru: "Русский",
  es: "Español",
};

const LOCALE_CODES: Record<string, string> = {
  en: "EN",
  ar: "AR",
  ru: "RU",
  es: "ES",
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
            className={`text-sm tracking-[0.1em] transition-colors ${
              locale === currentLocale
                ? "text-accent"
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
        aria-label="Select language"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 text-xs text-sub hover:text-accent tracking-[0.1em] transition-colors"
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
        <span>{LOCALE_CODES[currentLocale] ?? "EN"}</span>
      </button>
      {open && (
        <div
          role="listbox"
          className="absolute right-0 top-full mt-2 min-w-[150px] bg-primary border border-subtle shadow-lg z-50"
        >
          {routing.locales.map((locale) => (
            <Link
              key={locale}
              href={pathname}
              locale={locale}
              role="option"
              aria-selected={locale === currentLocale}
              onClick={close}
              className={`block px-4 py-2 text-xs tracking-[0.1em] transition-colors hover:bg-primary/60 ${
                locale === currentLocale ? "text-accent" : "text-sub"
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
