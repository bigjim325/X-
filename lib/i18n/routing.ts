import { getAbsoluteUrl } from "@/lib/config/site";
import { defaultLocale, discoverableLocales, supportedLocales, type Locale } from "@/lib/i18n/shared";

export function isLocale(value: string | null | undefined): value is Locale {
  return supportedLocales.includes(value as Locale);
}

export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0];

  if (!isLocale(first)) {
    return pathname || "/";
  }

  const rest = parts.slice(1).join("/");

  return rest ? `/${rest}` : "/";
}

export function getLocalePath(locale: Locale, pathname = "/"): string {
  const basePath = stripLocalePrefix(pathname);

  if (basePath === "/") {
    return `/${locale}`;
  }

  return `/${locale}${basePath}`;
}

export function getLocaleAbsoluteUrl(locale: Locale, pathname = "/"): string {
  return getAbsoluteUrl(getLocalePath(locale, pathname));
}

export function buildLocaleAlternates(pathname = "/"): Record<string, string> {
  const languages = Object.fromEntries(
    discoverableLocales.map((locale) => [locale, getLocaleAbsoluteUrl(locale, pathname)])
  ) as Record<string, string>;

  languages["x-default"] = getLocaleAbsoluteUrl(defaultLocale, pathname);

  return languages;
}
