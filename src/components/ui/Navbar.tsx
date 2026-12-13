"use client";
import { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { navLinks, companyInfo } from "@/data/navigation";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [m, setM] = useState(false);
  useEffect(() => { const h = () => setScrolled(window.scrollY > 20); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);

  // navLinks holds labels for every entry, including /about#… anchors that
  // used to fall through to "Home". Keep one compact, distinct menu line.
  const label = (href: string) =>
    navLinks.find((l) => l.href === href)?.label ?? t("home");

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${scrolled ? "bg-primary/90 backdrop-blur border-b border-subtle" : "bg-transparent"}`} style={{ height: "72px" }}>
      <nav className="max-w-[1400px] mx-auto h-full flex items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 border border-accent flex items-center justify-center">
            <span className="text-accent font-bold text-sm">PF</span>
          </div>
          <div className="hidden sm:block">
            <div className="text-white font-bold text-xs tracking-[0.1em]">{companyInfo.shortName}</div>
            <div className="text-muted text-sub tracking-[0.15em] uppercase">{companyInfo.tagline}</div>
          </div>
        </Link>
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => <Link key={l.href} href={l.href} className="text-xs text-sub hover:text-accent tracking-[0.1em] transition-colors relative group">{label(l.href)}<span className="absolute -bottom-1 left-0 w-0 h-px bg-accent transition-colors duration-200 group-hover:w-full" /></Link>)}
          <LanguageSwitcher />
        </div>
        <Link href="/contact" className="hidden lg:block btn-tech btn-primary text-sub px-4 py-2">{t("rfq")}</Link>
        <button onClick={() => setM(!m)} className="lg:hidden p-2">
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-colors duration-200 ${m ? "rotate-45 translate-y-1" : ""}`} />
          <div className={`w-6 h-0.5 bg-white mb-1.5 transition-colors duration-200 ${m ? "opacity-0" : ""}`} />
          <div className={`w-6 h-0.5 bg-white transition-colors duration-200 ${m ? "-rotate-45 -translate-y-3" : ""}`} />
        </button>
      </nav>
      <div className={`lg:hidden fixed top-[72px] left-0 right-0 bg-primary/95 backdrop-blur border-b border-subtle transition-colors duration-200 ${m ? "max-h-96" : "max-h-0"} overflow-hidden`}>
        <div className="px-6 py-6 flex flex-col gap-4">
          {navLinks.map((l) => <Link key={l.href} href={l.href} onClick={() => setM(false)} className="text-sub hover:text-accent text-sm ">{label(l.href)}</Link>)}
          <div className="pt-2 border-t border-subtle">
            <LanguageSwitcher inline onNavigate={() => setM(false)} />
          </div>
          <Link href="/contact" onClick={() => setM(false)} className="btn-tech btn-primary text-center text-sm py-3">{t("requestQuote")}</Link>
        </div>
      </div>
    </header>
  );
}
