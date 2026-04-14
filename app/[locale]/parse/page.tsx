import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale } from "@/lib/i18n/routing";
import { ParsePageContent, type SearchParams, getParsePageMetadata } from "@/lib/pages/parse-page";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const [{ locale }, resolvedSearchParams] = await Promise.all([params, searchParams]);

  if (!isLocale(locale)) {
    return {};
  }

  return getParsePageMetadata(locale, resolvedSearchParams);
}

export default async function LocalizedParsePage({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const [{ locale }, resolvedSearchParams] = await Promise.all([params, searchParams]);

  if (!isLocale(locale)) {
    notFound();
  }

  return <ParsePageContent locale={locale} searchParams={resolvedSearchParams} />;
}
