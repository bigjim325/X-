import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContentPage } from "@/components/content-page";
import {
  buildStaticPageJsonLd,
  buildStaticPageMetadata,
  getSiteEmailLinks,
  getStaticPageContent
} from "@/lib/content/marketing";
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
  return buildStaticPageMetadata(locale, "/contact", getStaticPageContent(locale, "contact"));
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const page = getStaticPageContent(locale as Locale, "contact");
  const emails = getSiteEmailLinks(locale as Locale);
  const jsonLd = buildStaticPageJsonLd(locale as Locale, "/contact", page);

  return (
    <ContentPage {...page}>
      <section className="contact-panel">
        <a className="ghost-button contact-panel__link" href={emails.support}>
          {locale === "zh" ? "发送支持邮件" : "Email support"}
        </a>
        <a className="ghost-button contact-panel__link" href={emails.dmca}>
          {locale === "zh" ? "发送版权通知" : "Send copyright notice"}
        </a>
      </section>
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} type="application/ld+json" />
    </ContentPage>
  );
}
