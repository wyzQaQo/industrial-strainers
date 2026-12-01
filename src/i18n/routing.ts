import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // Industrial strainers export heaviest to Middle-East oil & gas (ar),
  // Russia (ru) and Latin America (es); English remains the default for the
  // procurement audience.
  locales: ["en", "ar", "ru", "es"],
  defaultLocale: "en",
  localePrefix: "always",
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);