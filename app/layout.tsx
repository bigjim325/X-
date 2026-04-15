import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import Link from "next/link";
import Script from "next/script";

import { LocaleSwitcher } from "@/components/locale-switcher";
import { SiteFooter } from "@/components/site-footer";
import { getAbsoluteUrl, siteConfig } from "@/lib/config/site";
import { getMarketingContent } from "@/lib/content/marketing";
import { getLocalePath } from "@/lib/i18n/routing";
import { getMessages } from "@/lib/i18n/messages";
import { getRequestLocaleState } from "@/lib/i18n/locale";

import "./globals.css";

const sans = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-sans"
});

const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500"]
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "x video downloader",
    "twitter video downloader",
    "x video download",
    "download twitter video",
    "twitter mp4 downloader",
    "public post video"
  ],
  category: "technology",
  alternates: {
    canonical: getAbsoluteUrl("/")
  },
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? {
          "msvalidate.01": process.env.BING_SITE_VERIFICATION
        }
      : undefined
  },
  other: {
    google: "notranslate"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, mode } = await getRequestLocaleState();
  const messages = getMessages(locale);
  const marketing = getMarketingContent(locale);

  return (
    <html className="notranslate" lang={locale} translate="no">
      <head>
        <Script
          id="adsense-script"
          async
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5188405847617767"
          crossOrigin="anonymous"
        />
      </head>
      <body className={`${sans.variable} ${mono.variable} notranslate`} translate="no">
        <div className="shell">
          <header className="site-header">
            <div className="container site-header__inner">
              <div className="site-header__start">
                <Link className="brand" href={getLocalePath(locale, "/")}>
                  <span className="brand-mark" aria-hidden="true">
                    X
                  </span>
                  <span>{siteConfig.name}</span>
                </Link>
              </div>
              <nav aria-label={messages.layout.navLabel} className="site-nav">
                <Link className="site-nav__link" href={`${getLocalePath(locale, "/")}#how-it-works`}>
                  {messages.layout.workflow}
                </Link>
                <Link className="site-nav__link" href={`${getLocalePath(locale, "/")}#faq`}>
                  {messages.layout.faq}
                </Link>
                <Link className="site-nav__link" href={getLocalePath(locale, "/guide")}>
                  {marketing.nav.guide}
                </Link>
                <Link className="site-nav__link" href={getLocalePath(locale, "/blog")}>
                  {marketing.nav.blog}
                </Link>
                <Link className="site-nav__link" href={getLocalePath(locale, "/parse")}>
                  {messages.layout.parse}
                </Link>
              </nav>
              <div className="site-header__actions">
                <LocaleSwitcher locale={locale} mode={mode} />
                <span className="header-chip">{messages.layout.publicOnly}</span>
                <span className="header-chip header-chip--soft">{messages.layout.directLinks}</span>
              </div>
            </div>
          </header>
          <main className="notranslate" translate="no">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </div>
      </body>
    </html>
  );
}
