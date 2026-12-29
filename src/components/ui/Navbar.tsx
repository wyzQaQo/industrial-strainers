"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { navLinks, companyInfo } from "@/data/navigation";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-primary/90 backdrop-blur border-b border-subtle"
          : "bg-primary/60 backdrop-blur-sm"
      }`}
      style={{ height: "72px" }}
    >
      <nav
        aria-label="Primary"
        className="max-w-[1400px] mx-auto h-full flex items-center justify-between px-6 gap-4"
      >
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 border border-accent flex items-center justify-center">
            <span className="text-accent font-bold text-sm" dir="ltr">
              PF
            </span>
          </div>
          <div className="hidden sm:block">
            <div className="text-white font-bold text-xs tracking-[0.1em]" dir="ltr">
              {companyInfo.shortName}
            </div>
            <div className="text-muted text-[0.7rem] tracking-[0.08em] uppercase">
              {t("tagline")}
            </div>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`text-xs tracking-[0.08em] uppercase transition-colors relative group whitespace-nowrap ${
                item.key === "liquidCooling"
                  ? "text-accent font-semibold"
                  : "text-sub hover:text-accent"
              }`}
            >
              {t(item.key)}
              <span className="absolute -bottom-1 start-0 w-0 h-px bg-accent transition-all duration-200 group-hover:w-full" />
            </Link>
          ))}
          <LanguageSwitcher />
        </div>

        <Link
          href="/contact"
          className="hidden lg:inline-flex btn-tech btn-primary text-xs !px-4 !py-2 shrink-0"
        >
          {t("rfq")}
        </Link>

        <button
          type="button"
          aria-label={t("toggleMenu")}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 cursor-pointer"
        >
          <div
            className={`w-6 h-0.5 bg-white mb-1.5 transition-transform duration-200 ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <div
            className={`w-6 h-0.5 bg-white mb-1.5 transition-opacity duration-200 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <div
            className={`w-6 h-0.5 bg-white transition-transform duration-200 ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden fixed top-[72px] inset-x-0 bg-primary/95 backdrop-blur border-b border-subtle">
          <div className="px-6 py-6 flex flex-col gap-4">
            {navLinks.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`text-sm ${
                  item.key === "liquidCooling"
                    ? "text-accent font-semibold"
                    : "text-sub hover:text-accent"
                }`}
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="pt-3 border-t border-subtle">
              <LanguageSwitcher inline onNavigate={() => setMobileOpen(false)} />
            </div>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-tech btn-primary text-center text-sm py-3"
            >
              {t("requestQuote")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
