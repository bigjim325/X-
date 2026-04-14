"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { getLocalePath, stripLocalePrefix } from "@/lib/i18n/routing";
import {
  detectLocaleFromLanguages,
  LOCALE_COOKIE_NAME,
  LOCALE_MODE_COOKIE_NAME,
  type LocaleMode,
  type Locale
} from "@/lib/i18n/shared";

type LocaleSyncProps = {
  locale: Locale;
  mode: LocaleMode;
};

export function LocaleSync({ locale, mode }: LocaleSyncProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (mode === "manual") {
      return;
    }

    function syncLocale() {
      const browserLocale = detectLocaleFromLanguages(
        navigator.languages?.length ? [...navigator.languages] : [navigator.language]
      );

      document.cookie = `${LOCALE_MODE_COOKIE_NAME}=system; Path=/; Max-Age=31536000; SameSite=Lax`;
      document.cookie = `${LOCALE_COOKIE_NAME}=${browserLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;

      const basePath = stripLocalePrefix(pathname || "/");
      const nextPath = getLocalePath(browserLocale, basePath);
      const nextQuery = searchParams.toString();
      const nextHref = nextQuery ? `${nextPath}?${nextQuery}` : nextPath;
      const currentHref = `${pathname || "/"}${nextQuery ? `?${nextQuery}` : ""}`;

      if (browserLocale !== locale || nextHref !== currentHref) {
        router.replace(nextHref);
      }
    }

    syncLocale();
    window.addEventListener("languagechange", syncLocale);

    return () => {
      window.removeEventListener("languagechange", syncLocale);
    };
  }, [locale, mode, pathname, router, searchParams]);

  return null;
}
