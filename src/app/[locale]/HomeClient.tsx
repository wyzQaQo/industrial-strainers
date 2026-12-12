"use client";
import { useEffect, useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import { companyInfo, stats } from "@/data/navigation";
import Reveal from "@/components/ui/Reveal";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden w-full max-w-full relative z-10">
      <HeroSection />
      <StatsBar />
      <Reveal><ProductGrid /></Reveal>
      <Reveal><TechSpecSection /></Reveal>
      <Reveal><WhyUsSection /></Reveal>
      <IndustryGrid />
      <Reveal><CTASection /></Reveal>
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[92dvh] flex flex-col justify-end overflow-hidden pt-32 pb-16 md:pb-24">
      {/* Full-bleed industrial stage: CSS-only steel-blue wash over the grid texture */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/25 via-transparent to-[#4d8dff]/15" />
        <div className="hero-texture absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
      </div>
      <div className="absolute top-0 right-0 w-[46vw] h-[46vw] rounded-full bg-accent/10 blur-[140px] -z-10" />
      <div className="shell w-full relative">
        <h1 className="text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.88] tracking-[-0.045em] font-semibold max-w-[16ch]">
          Keep flow <span className="metallic-text">running</span> while you service the line
        </h1>
        <p className="lead-copy mt-6 max-w-[52ch]">
          Duplex strainers and wedge wire screens in 316L stainless steel, engineered for continuous filtration where shutdown is not an option.
        </p>
        <div className="mt-8">
          <Link href="/contact" className="btn-tech btn-primary">Request a technical quote <span aria-hidden="true">&rarr;</span></Link>
        </div>
        <div className="mt-14 flex flex-wrap gap-x-10 gap-y-3 border-t border-subtle pt-5 text-sub">
          <span className="nums">316L / CF8M Wetted parts</span>
          <span className="nums">Class 150–2500 ANSI / DIN</span>
          <span className="nums">0.05–6 mm wedge wire slot</span>
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="border-y border-subtle bg-surface/50 backdrop-blur">
      <div className="shell py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-[clamp(2rem,4vw,3rem)] font-bold text-white mb-1">
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="data-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [c, setC] = useState(0);
  const r = useRef<HTMLSpanElement>(null);
  const d = useRef(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting && !d.current) { d.current = true; const t = 2000; const s = 60; const inc = end / s; let cur = 0; const timer = setInterval(() => { cur += inc; if (cur >= end) { setC(end); clearInterval(timer); } else setC(Math.floor(cur)); }, t / s); } }, { threshold: 0.3 });
    if (r.current) o.observe(r.current);
    return () => o.disconnect();
  }, [end]);
  return <span ref={r}>{c}{suffix}</span>;
}

function ProductGrid() {
  const prods = [
    { title: "Duplex Basket Strainers", tag: "SS316L | 150#-600#", desc: "Continuous-flow filtration with diverter valve. Left chamber cleans while right operates.", feat: [{ l: "Material", v: "SS316L/304" }, { l: "Size", v: "1\"-24\"" }, { l: "Rating", v: "150#-600#" }, { l: "Mesh", v: "50-3000μ" }], img: "/images/products/316l-duplex-basket-strainer.webp" },
    { title: "Wedge Wire Screens", tag: "VEE-WIRE | SLOT 0.05-6MM", desc: "Continuous-slot construction. High open area. Non-clogging design for high-solids applications.", feat: [{ l: "Material", v: "SS316L" }, { l: "Slot", v: "0.05-6mm" }, { l: "Open Area", v: "Up to 60%" }, { l: "Profile", v: "V/Custom" }], img: "/images/products/wedge-wire-screen-element.webp" },
    { title: "Y-Type Strainers", tag: "CAST/INVESTMENT | CLASS 150-2500", desc: "Compact inline filtration. Investment cast body. Quick-open cover for fast element cleaning.", feat: [{ l: "Material", v: "SS316L/WCB" }, { l: "Size", v: "1/2\"-12\"" }, { l: "Rating", v: "150#-2500#" }, { l: "Screen", v: "Perforated" }], img: "/images/products/high-pressure-y-strainer.webp" },
    { title: "Custom Filtration Skids", tag: "ENGINEERED | SKID-MOUNTED", desc: "Complete filtration packages with duplex strainers, valves, instrumentation, and controls on a single skid.", feat: [{ l: "Config", v: "Custom" }, { l: "Pipe", v: "Any Size" }, { l: "Control", v: "Manual/Auto" }, { l: "Delivery", v: "FAT Tested" }], img: "/images/products/skid-mounted-filtration-package.webp" },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="shell">
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold mb-4">Filtration systems built for continuous duty</h2>
        <p className="text-body max-w-[600px] mb-12">Every unit is pressure-tested to 1.5x rated pressure with full material traceability.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {prods.map((p) => (
            <Link key={p.title} href="/products" className="card-tech group cursor-pointer !p-0 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-transform duration-200 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface" />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-sm mb-2 group-hover:text-accent transition-colors">{p.title}</h3>
                <p className="text-sub mb-4">{p.desc}</p>
                <div className="grid grid-cols-2 gap-1">
                  {p.feat.map((f) => (
                    <div key={f.l} className="bg-primary p-2">
                      <div className="text-sub text-muted uppercase tracking-wider">{f.l}</div>
                      <div className="text-sub font-bold text-white">{f.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechSpecSection() {
  const specs = [
    { icon: "316L", title: "MATERIAL INTEGRITY", desc: "All wetted parts in 316L stainless steel. Full PMI testing. Dual-certified to EN 10204 3.1/3.2. Hastelloy and duplex stainless available on request." },
    { icon: "API", title: "API 6D & PED CERTIFIED", desc: "Manufactured to API 6D pipeline valve standards. PED 2014/68/EU Module H certified. NACE MR0175 for sour service applications." },
    { icon: "QC", title: "100% PRESSURE TESTED", desc: "Every strainer undergoes hydrostatic shell test at 1.5x rated pressure and seat leakage test. Test certificates included with every shipment." },
    { icon: "CNC", title: "CNC PRECISION MACHINING", desc: "Investment cast bodies finished on 5-axis CNC. Wedge wire profiles laser-cut and robotically welded. ±0.05mm slot tolerance." },
  ];
  return (
    <section className="py-24 md:py-32 bg-surface border-y border-subtle">
      <div className="shell">
        <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold mb-16">Built to industrial standards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {specs.map((s) => (
            <div key={s.title} className="card-tech group">
              <div className="flex gap-4">
                <div className="w-14 h-14 border border-accent flex items-center justify-center shrink-0 group-hover:border-accent transition-colors">
                  <span className="text-accent font-bold text-xs">{s.icon}</span>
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
  );
}

function WhyUsSection() {
  const reasons = [
    { title: "WENZHOU MANUFACTURING HUB", desc: "Located in the world's largest valve and pipe fitting manufacturing cluster. Direct access to the most advanced casting and machining supply chain." },
    { title: "20+ YEARS SPECIALIZED", desc: "Not a general valve factory. We focus exclusively on industrial strainers and wedge wire screens. Deep engineering expertise in filtration." },
    { title: "GLOBAL CERTIFICATION", desc: "API 6D, CE/PED, ATEX, NACE MR0175. Regular third-party audits by SGS, Bureau Veritas, and DNV-GL. Full documentation package with every order." },
    { title: "OEM & CUSTOM ENGINEERING", desc: "Custom flange drilling, exotic alloys, special mesh sizes, and engineered skid packages. Our engineering team modifies any design to your specification." },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="shell">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold mb-6">Filtration specialists, not a general valve shop</h2>
            <p className="text-body leading-relaxed mb-8 max-w-[480px]">
              When global distributors and EPCs need industrial strainers, they source from Wenzhou. Pureflow is the manufacturer behind the brands.
            </p>
            <Link href="/contact" className="btn-tech btn-primary">Talk to an engineer</Link>
          </div>
          <div className="space-y-3">
            {reasons.map((r, i) => (
              <div key={r.title} className="card-tech flex gap-4">
                <div>
                  <h3 className="font-bold text-sm mb-1">{r.title}</h3>
                  <p className="text-sub leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustryGrid() {
  const industries = ["CHEMICAL PLANTS", "OIL REFINERIES", "WATER TREATMENT", "PULP & PAPER", "MINING & MINERALS", "POWER GENERATION", "PHARMACEUTICAL", "FOOD & BEVERAGE"];
  return (
    <section className="py-24 border-t border-subtle">
      <div className="shell">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-accent/10">
          {industries.map((ind) => (
            <div key={ind} className="bg-primary p-8 flex items-center justify-center text-center hover:bg-surface transition-colors cursor-default group">
              <span className="text-sub tracking-[0.15em] text-sub group-hover:text-accent transition-colors">{ind}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 md:py-32 border-t border-subtle relative">
      <div className="absolute inset-0 bg-surface/50" />
      <div className="shell text-center relative z-10">
        <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold mb-6 max-w-[800px] mx-auto">
          Need a <span className="metallic-text">Custom Strainer</span> Configuration?
        </h2>
        <p className="text-body max-w-[500px] mx-auto mb-10">
          Send your P&ID or datasheet. Our engineers return a technical proposal with 3D models, material certificates, and pricing within 48 hours.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="btn-tech btn-primary ">Request a technical proposal</Link>
        </div>
        <div className="mt-14 flex flex-wrap gap-x-10 gap-y-3 border-t border-subtle pt-5 text-sub">
          {[{ l: "TEL", v: companyInfo.phone }, { l: "WA", v: companyInfo.whatsapp }, { l: "GMT", v: "+8 (BEIJING)" }].map((i) => (
            <div key={i.l} className="flex items-center gap-2">
              <span className="text-accent">{i.l}</span>
              <span className="text-sub">{i.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
