import type { Metadata } from "next";
import { buildMetadata } from "@/lib/page-metadata";
import Page from "./AboutClient";

export const metadata: Metadata = buildMetadata({
  path: "/about",
  title: "About PUREFLOW INDUSTRIAL | Strainer Manufacturer in Wenzhou",
  description:
    "20+ years manufacturing industrial duplex strainers and wedge wire screens in Wenzhou, China. In-house casting, machining and hydrostatic testing to API 6D and PED 2014/68/EU.",
});

export default Page;
