"use client";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { companyInfo, navLinks } from "@/data/navigation";

export default function Footer() {
  const t = useTranslations('nav');
  return (
    <footer className="border-t border-subtle relative z-10">
      <div className="shell py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border border-accent flex items-center justify-center">
                <span className="text-accent font-bold text-sm">PF</span>
              </div>
              <div>
                <div className="text-white font-bold text-xs tracking-[0.1em]">{companyInfo.shortName}</div>
                <div className="text-muted text-sub tracking-[0.15em]">INDUSTRIAL</div>
              </div>
            </div>
            <p className="text-sub leading-relaxed">{companyInfo.tagline}. API 6D & PED certified manufacturer from Wenzhou, China.</p>
          </div>
          <div>
            <p className="text-sub tracking-[0.2em] text-muted uppercase mb-4">NAVIGATION</p>
            <div className="space-y-2">{navLinks.map((l) => <Link key={l.href} href={l.href} className="block text-sub hover:text-accent transition-colors">{l.href === '/' ? t('home') : l.href === '/products' ? t('products') : l.href === '/about' ? t('about') : t('contact')}</Link>)}</div>
          </div>
          <div>
            <p className="text-sub tracking-[0.2em] text-muted uppercase mb-4">CONTACT</p>
            <div className="space-y-2 text-sub">
              <p>T: {companyInfo.phone}</p><p>E: {companyInfo.email}</p><p className="mt-2">{companyInfo.address}</p>
            </div>
          </div>
          <div>
            <p className="text-sub tracking-[0.2em] text-muted uppercase mb-4">CERTIFICATIONS</p>
            <div className="space-y-1 text-sub">
              <p>API 6D</p><p>ISO 9001:2015</p><p>CE/PED</p><p>NACE MR0175</p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-subtle flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sub">&copy; {new Date().getFullYear()} {companyInfo.name}. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
}
