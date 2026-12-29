export interface NavLinkItem {
  key: "products" | "liquidCooling" | "specifications" | "about" | "articles" | "contact";
  href: string;
}

export const navLinks: NavLinkItem[] = [
  { key: "products", href: "/products" },
  { key: "liquidCooling", href: "/products#ai-datacenter-cooling" },
  { key: "specifications", href: "/about#specs" },
  { key: "about", href: "/about" },
  { key: "articles", href: "/articles" },
  { key: "contact", href: "/contact" },
];

export const companyInfo = {
  name: "PUREFLOW INDUSTRIAL",
  shortName: "PUREFLOW",
  domain: "100duplex.com",
  url: "https://100duplex.com",
  tagline: "Industrial Duplex Strainers & Wedge Wire Screens",
  phone: "+1 (786) 408-2951",
  email: "sales@100duplex.com",
  whatsapp: "+1 (786) 408-2951",
  whatsappDigits: "17864082951",
  whatsappUrl: "https://wa.me/17864082951",
  address: "Binhai Industrial Park, Wenzhou, Zhejiang, China — Valve & Filtration Manufacturing Base",
};

export interface EngineeringMetric {
  key: "pressureTest" | "slotTolerance" | "sizeRange" | "pressureClass";
  value: string;
}

export const engineeringMetrics: EngineeringMetric[] = [
  { key: "pressureTest", value: "1.5x" },
  { key: "slotTolerance", value: "±0.05 mm" },
  { key: "sizeRange", value: '1/2"–48"' },
  { key: "pressureClass", value: "150#–2500#" },
];

export const certifications = [
  "ISO 9001:2015",
  "API 6D",
  "CE / PED 2014/68/EU",
  "EN 10204 3.1",
  "NACE MR0175",
  "ATEX",
];
