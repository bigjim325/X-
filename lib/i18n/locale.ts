import { cookies, headers } from "next/headers";

import {
  LOCALE_COOKIE_NAME,
  LOCALE_MODE_COOKIE_NAME,
  resolveLocalePreference,
  type Locale,
  type LocaleMode
} from "@/lib/i18n/shared";
import { isLocale } from "@/lib/i18n/routing";

export async function getRequestLocale(): Promise<Locale> {
  const state = await getRequestLocaleState();
  return state.locale;
}

export async function getRequestLocaleState(): Promise<{
  locale: Locale;
  mode: LocaleMode;
}> {
  const cookieStore = await cookies();
  const headerStore = await headers();
  const preference = resolveLocalePreference(
    cookieStore.get(LOCALE_MODE_COOKIE_NAME)?.value,
    cookieStore.get(LOCALE_COOKIE_NAME)?.value,
    headerStore.get("accept-language")
  );
  const pathLocale = headerStore.get("x-path-locale");

  if (isLocale(pathLocale)) {
    return {
      locale: pathLocale,
      mode: preference.mode
    };
  }

  return preference;
}
