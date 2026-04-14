export const supportedLocales = ["en", "de", "fr", "es", "zh", "ja", "ko"] as const;
export const primaryMarketLocales = ["en", "de", "fr", "es"] as const;
export const discoverableLocales = ["en", "de", "fr", "es", "zh"] as const;

export type Locale = (typeof supportedLocales)[number];
export type LocaleMode = "system" | "manual";

export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE_NAME = "preferred_locale";
export const LOCALE_MODE_COOKIE_NAME = "preferred_locale_mode";

const automaticMarketLocaleSet = new Set<Locale>(primaryMarketLocales);

function normalizeLocaleMode(value: string | null | undefined): LocaleMode {
  return value === "manual" ? "manual" : "system";
}

function normalizeLocaleValue(value: string | null | undefined): Locale | null {
  if (!value) {
    return null;
  }

  const normalized = value.toLowerCase();

  if (normalized.startsWith("en")) return "en";
  if (normalized.startsWith("de")) return "de";
  if (normalized.startsWith("fr")) return "fr";
  if (normalized.startsWith("es")) return "es";
  if (normalized.startsWith("zh")) return "zh";
  if (normalized.startsWith("ja")) return "ja";
  if (normalized.startsWith("ko")) return "ko";

  return null;
}

export function detectLocaleFromLanguages(languages: string[]): Locale {
  for (const language of languages) {
    const locale = normalizeLocaleValue(language);

    if (locale && automaticMarketLocaleSet.has(locale)) {
      return locale;
    }
  }

  for (const language of languages) {
    const locale = normalizeLocaleValue(language);

    if (locale) {
      return locale;
    }
  }

  return defaultLocale;
}

export function detectPreferredMarketLocale(languages: string[]): Locale {
  for (const language of languages) {
    const locale = normalizeLocaleValue(language);

    if (locale && automaticMarketLocaleSet.has(locale)) {
      return locale;
    }
  }

  return defaultLocale;
}

export function detectLocaleFromAcceptLanguage(headerValue: string | null | undefined): Locale {
  if (!headerValue) {
    return defaultLocale;
  }

  const languages = headerValue
    .split(",")
    .map((part) => {
      const [tag, qualityPart] = part.trim().split(";q=");
      return {
        tag,
        quality: qualityPart ? Number(qualityPart) : 1
      };
    })
    .sort((left, right) => right.quality - left.quality)
    .map((item) => item.tag);

  return detectPreferredMarketLocale(languages);
}

export function detectLocale(cookieLocale?: string | null, acceptLanguage?: string | null): Locale {
  return resolveLocalePreference(undefined, cookieLocale, acceptLanguage).locale;
}

export function resolveLocalePreference(
  cookieMode?: string | null,
  cookieLocale?: string | null,
  acceptLanguage?: string | null
): {
  locale: Locale;
  mode: LocaleMode;
} {
  const mode = normalizeLocaleMode(cookieMode);

  if (mode === "manual") {
    const cookieMatch = normalizeLocaleValue(cookieLocale);

    if (cookieMatch) {
      return {
        locale: cookieMatch,
        mode
      };
    }
  }

  return {
    locale: detectLocaleFromAcceptLanguage(acceptLanguage),
    mode: "system"
  };
}
