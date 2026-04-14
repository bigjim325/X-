import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContentPage } from "@/components/content-page";
import { buildStaticPageJsonLd, buildStaticPageMetadata, getStaticPageContent } from "@/lib/content/marketing";
import { isLocale } from "@/lib/i18n/routing";
import { supportedLocales, type Locale } from "@/lib/i18n/shared";

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return buildStaticPageMetadata(locale, "/terms", getStaticPageContent(locale, "terms"));
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const page = getStaticPageContent(locale as Locale, "terms");
  const jsonLd = buildStaticPageJsonLd(locale as Locale, "/terms", page);

  return (
    <ContentPage {...page}>
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} type="application/ld+json" />
    </ContentPage>
  );
}
