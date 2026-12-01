import type { Metadata } from "next";
import { buildMetadata } from "@/lib/page-metadata";
import Page from "./ContactClient";

export const metadata: Metadata = buildMetadata({
  path: "/contact",
  title: "Contact PUREFLOW INDUSTRIAL | Request a Strainer Quotation",
  description:
    "Send your strainer specification, line size and material requirement for a quotation. 316L, Hastelloy C276, Alloy 20 and Titanium. Response within one working day.",
});

export default Page;
