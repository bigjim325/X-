"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { languageLabels, languageMenuCopy } from "@/lib/i18n/language-meta";
import {
  detectPreferredMarketLocale,
  LOCALE_COOKIE_NAME,
  LOCALE_MODE_COOKIE_NAME,
  primaryMarketLocales,
  supportedLocales,
  type Locale,
  type LocaleMode
} from "@/lib/i18n/shared";
import { getLocalePath, stripLocalePrefix } from "@/lib/i18n/routing";

type LocaleSwitcherProps = {
  locale: Locale;
  mode: LocaleMode;
};

export function LocaleSwitcher({ locale, mode }: LocaleSwitcherProps) {
  const pathname = usePathname();
  const router = useRouter();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [isPending, startTransition] = useTransition();
  const [systemLocale, setSystemLocale] = useState<Locale>(locale);
  const searchParams = useSearchParams();
  const copy = languageMenuCopy[locale];
  const primaryLocaleSet = new Set<Locale>(primaryMarketLocales);
  const orderedLocales = [...primaryMarketLocales, ...supportedLocales.filter((item) => !primaryLocaleSet.has(item))];

  useEffect(() => {
    const detected = detectPreferredMarketLocale(
      navigator.languages?.length ? [...navigator.languages] : [navigator.language]
    );

    setSystemLocale(detected);
  }, []);

  function closeMenu() {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  }

  function buildHref(nextLocale: Locale) {
    const nextPath = getLocalePath(nextLocale, stripLocalePrefix(pathname || "/"));
    const nextQuery = searchParams.toString();

    return nextQuery ? `${nextPath}?${nextQuery}` : nextPath;
  }

  function persistPreference(nextMode: LocaleMode, nextLocale: Locale) {
    document.cookie = `${LOCALE_MODE_COOKIE_NAME}=${nextMode}; Path=/; Max-Age=31536000; SameSite=Lax`;
    document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  function handleSystem() {
    closeMenu();

    startTransition(() => {
      persistPreference("system", systemLocale);
      router.push(buildHref(systemLocale));
    });
  }

  function handleManual(nextLocale: Locale) {
    closeMenu();
    persistPreference("manual", nextLocale);
  }

  const currentLabel =
    mode === "system" ? `${copy.systemLabel} (${languageLabels[systemLocale]})` : languageLabels[locale];

  return (
    <details className="locale-menu" ref={menuRef}>
      <summary className="header-chip header-chip--soft locale-menu__summary">
        <span className="locale-menu__label">{copy.menuLabel}</span>
        <span className="locale-menu__value">{currentLabel}</span>
      </summary>
      <div className="locale-menu__panel">
        <button
          className={`locale-menu__option${mode === "system" ? " is-active" : ""}`}
          disabled={isPending}
          onClick={handleSystem}
          type="button"
        >
          {copy.systemLabel}
        </button>
        {orderedLocales.map((option) => (
          <Link
            className={`locale-menu__option${mode === "manual" && locale === option ? " is-active" : ""}`}
            href={buildHref(option)}
            key={option}
            onClick={() => handleManual(option)}
            prefetch={false}
          >
            {languageLabels[option]}
          </Link>
        ))}
      </div>
    </details>
  );
}
