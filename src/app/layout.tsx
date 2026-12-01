import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PUREFLOW INDUSTRIAL | Duplex Strainers & Wedge Wire Screens Manufacturer",
  description:
    "316L stainless steel industrial duplex basket strainers, wedge wire screens, Y-type strainers, and custom filtration skids. API 6D & PED certified.",
};

// Root shell — locale-specific layout in app/[locale]/layout.tsx owns the
// document element so every localized page ships exactly one <html>.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
