import type { Metadata } from "next";
import { buildMetadata } from "@/lib/page-metadata";
import Page from "./HomeClient";

export const metadata: Metadata = buildMetadata({
  path: "",
  title:
    "PUREFLOW INDUSTRIAL | Duplex Strainers & Wedge Wire Screens Manufacturer",
  description:
    "316L stainless steel industrial duplex basket strainers, wedge wire screens, Y-type strainers and custom filtration skids. API 6D and PED certified, shipped from Wenzhou to chemical plants, refineries and water treatment plants worldwide.",
});

export default Page;
