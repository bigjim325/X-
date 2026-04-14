import { redirect } from "next/navigation";

import { getLocalePath } from "@/lib/i18n/routing";
import { defaultLocale } from "@/lib/i18n/shared";
import { getRequestLocaleState } from "@/lib/i18n/locale";
import { getParseUrlFromSearchParams, type SearchParams } from "@/lib/pages/parse-page";

export const dynamic = "force-dynamic";

export default async function ParsePage({
  searchParams
}: {
  searchParams: Promise<SearchParams>;
}) {
  const [{ locale, mode }, resolvedSearchParams] = await Promise.all([getRequestLocaleState(), searchParams]);
  const target = new URLSearchParams();
  const url = getParseUrlFromSearchParams(resolvedSearchParams);

  if (url) {
    target.set("url", url);
  }

  const pathname = getLocalePath(mode === "manual" ? locale : defaultLocale, "/parse");

  redirect(target.size ? `${pathname}?${target.toString()}` : pathname);
}
