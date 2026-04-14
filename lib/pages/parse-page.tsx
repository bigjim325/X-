import type { Metadata } from "next";
import Link from "next/link";

import { AdSlot } from "@/components/ad-slot";
import { FAQSection } from "@/components/faq-section";
import { ResultSection } from "@/components/result-section";
import { StickyAdGuard } from "@/components/sticky-ad-guard";
import { UrlSubmitForm } from "@/components/url-submit-form";
import { getConfiguredAdExperimentVariant, isPlacementEnabled, type AdExperimentVariant } from "@/lib/ads/experiment";
import { getLocalizedErrorMessage } from "@/lib/errors";
import { localizedKeywords, openGraphLocaleByLocale } from "@/lib/i18n/language-meta";
import { getMessages } from "@/lib/i18n/messages";
import { buildLocaleAlternates, getLocaleAbsoluteUrl, getLocalePath } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/shared";
import { parsePostMedia } from "@/lib/services/parse-service";
import { localizePostTitle } from "@/lib/utils/post-title";

export type SearchParams = Record<string, string | string[] | undefined>;

function getSingleValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export function getParseUrlFromSearchParams(searchParams: SearchParams): string {
  return getSingleValue(searchParams.url).trim();
}

export async function getParsePageMetadata(locale: Locale, searchParams: SearchParams): Promise<Metadata> {
  const messages = getMessages(locale);
  const url = getParseUrlFromSearchParams(searchParams);

  if (!url) {
    return {
      title: messages.parsePage.metadataTitle,
      description: messages.parsePage.metadataDescription,
      keywords: localizedKeywords[locale],
      alternates: {
        canonical: getLocaleAbsoluteUrl(locale, "/parse"),
        languages: buildLocaleAlternates("/parse")
      },
      robots: {
        index: false,
        follow: true
      }
    };
  }

  try {
    const result = await parsePostMedia(url);
    const displayTitle = localizePostTitle(result.title, result.originalUrl, messages.parseResult.untitledPost);

    return {
      title: `${displayTitle} - ${messages.parsePage.parseResultSuffix}`,
      description: messages.parsePage.parsedDescription.replace("{url}", result.originalUrl),
      keywords: localizedKeywords[locale],
      alternates: {
        canonical: getLocaleAbsoluteUrl(locale, "/parse"),
        languages: buildLocaleAlternates("/parse")
      },
      openGraph: {
        title: `${displayTitle} - ${messages.parsePage.parseResultSuffix}`,
        description: messages.parsePage.parsedDescription.replace("{url}", result.originalUrl),
        url: getLocaleAbsoluteUrl(locale, "/parse"),
        locale: openGraphLocaleByLocale[locale]
      },
      robots: {
        index: false,
        follow: true
      }
    };
  } catch {
    return {
      title: messages.parsePage.metadataTitle,
      description: messages.parsePage.metadataDescription,
      keywords: localizedKeywords[locale],
      alternates: {
        canonical: getLocaleAbsoluteUrl(locale, "/parse"),
        languages: buildLocaleAlternates("/parse")
      },
      robots: {
        index: false,
        follow: true
      }
    };
  }
}

export async function ParsePageContent({
  locale,
  searchParams
}: {
  locale: Locale;
  searchParams: SearchParams;
}) {
  const messages = getMessages(locale);
  const url = getParseUrlFromSearchParams(searchParams);
  const variant = getConfiguredAdExperimentVariant();

  return (
    <div className="page">
      <div className="container container--wide tool-page tool-page--parse">
        <div className="tool-page__main">
          <section className="parse-page">
            <div className="parse-page__top">
              <Link className="parse-page__back" href={getLocalePath(locale, "/")}>
                {messages.parsePage.backHome}
              </Link>
            </div>

            {!url ? (
              <div className="panel hero-panel parse-page__empty">
                <span className="hero-kicker">{messages.parsePage.emptyKicker}</span>
                <h1 className="parse-page__title">{messages.parsePage.emptyTitle}</h1>
                <p className="lead">{messages.parsePage.emptyLead}</p>
                <UrlSubmitForm initialUrl={url} locale={locale} messages={messages.form} />
              </div>
            ) : (
              await renderParsedState(url, locale, variant)
            )}

            {url && isPlacementEnabled(variant, "mobile-anchor") ? (
              <StickyAdGuard
                minHeight={92}
                placementName="mobile-anchor"
                slotId="mobile-anchor-parse"
              />
            ) : null}

            <FAQSection
              inFeedAd={
                isPlacementEnabled(variant, "in-feed") ? (
                  <AdSlot
                    className="ad-slot-block ad-slot-block--in-feed"
                    deviceType="all"
                    lazyLoad
                    minHeight={120}
                    placementName="in-feed"
                    slotId="in-feed-parse"
                  />
                ) : undefined
              }
              footerAd={
                isPlacementEnabled(variant, "footer-inline") ? (
                  <AdSlot
                    className="ad-slot-block ad-slot-block--footer"
                    deviceType="all"
                    lazyLoad
                    minHeight={120}
                    placementName="footer-inline"
                    slotId="footer-inline-parse"
                  />
                ) : undefined
              }
              homeMessages={messages.home}
            />
          </section>
        </div>

        {isPlacementEnabled(variant, "desktop-sidebar") ? (
          <aside className="tool-page__rail" aria-label="Sponsored rail">
            <div className="tool-page__rail-sticky">
              <AdSlot
                className="ad-slot-block ad-slot-block--sidebar"
                deviceType="desktop"
                lazyLoad
                minHeight={280}
                placementName="desktop-sidebar"
                slotId="desktop-sidebar-parse"
              />
              <AdSlot
                className="ad-slot-block ad-slot-block--sidebar"
                deviceType="desktop"
                lazyLoad
                minHeight={280}
                placementName="desktop-sidebar"
                slotId="desktop-sidebar-parse-2"
              />
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}

async function renderParsedState(url: string, locale: Locale, variant: AdExperimentVariant) {
  const messages = getMessages(locale);

  try {
    const result = await parsePostMedia(url);
    return <ResultSection locale={locale} messages={messages.parseResult} result={result} variant={variant} />;
  } catch (error) {
    return (
      <div className="error-state parse-page__error">
        <h2>{messages.parsePage.errorTitle}</h2>
        <p className="meta-copy">{getLocalizedErrorMessage(error, locale)}</p>
        <p className="meta-copy">{messages.parsePage.acceptedFormats}</p>
        <div className="helper-row">
          <span className="pill">{messages.parsePage.errorHandled}</span>
          <div className="parse-page__error-actions">
            <Link className="ghost-button" href={getLocalePath(locale, "/")}>
              {messages.parsePage.backHome}
            </Link>
            <Link className="button" href={getLocalePath(locale, "/parse")}>
              {messages.parsePage.tryAnother}
            </Link>
          </div>
        </div>
      </div>
    );
  }
}
