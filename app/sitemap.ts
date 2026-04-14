import type { MetadataRoute } from "next";

import { getAllArticleSlugs } from "@/lib/content/marketing";
import { getLocaleAbsoluteUrl } from "@/lib/i18n/routing";
import { defaultLocale, discoverableLocales } from "@/lib/i18n/shared";

export default function sitemap(): MetadataRoute.Sitemap {
  const basePaths = ["/", "/parse", "/guide", "/faq", "/blog", "/about", "/contact", "/privacy", "/terms", "/dmca"];
  const articlePaths = getAllArticleSlugs().map((slug) => `/blog/${slug}`);
  const paths = [...basePaths, ...articlePaths];

  return paths.flatMap((path) => {
    const alternates = {
      ...Object.fromEntries(discoverableLocales.map((language) => [language, getLocaleAbsoluteUrl(language, path)])),
      "x-default": getLocaleAbsoluteUrl(defaultLocale, path)
    };

    return discoverableLocales.map((locale) => ({
      url: getLocaleAbsoluteUrl(locale, path),
      changeFrequency:
        path === "/" || path === "/parse" || path === "/blog" ? ("weekly" as const) : ("monthly" as const),
      priority:
        path === "/"
          ? locale === defaultLocale
            ? 1
            : 0.9
          : path === "/parse"
            ? 0.7
            : path === "/guide" || path === "/faq" || path === "/blog"
              ? 0.65
              : path.startsWith("/blog/")
                ? 0.6
                : 0.45,
      alternates: {
        languages: alternates
      }
    }));
  });
}
