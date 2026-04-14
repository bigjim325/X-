import type { Metadata } from "next";

import { AdSlot } from "@/components/ad-slot";
import { FAQSection } from "@/components/faq-section";
import { HeroSection } from "@/components/hero-section";
import { ResourceHubSection } from "@/components/resource-hub-section";
import { StickyAdGuard } from "@/components/sticky-ad-guard";
import { getConfiguredAdExperimentVariant, isPlacementEnabled } from "@/lib/ads/experiment";
import { getMarketingContent } from "@/lib/content/marketing";
import { buildLocaleAlternates, getLocaleAbsoluteUrl, getLocalePath } from "@/lib/i18n/routing";
import { localizedKeywords, openGraphLocaleByLocale } from "@/lib/i18n/language-meta";
import { getMessages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/shared";
import { buildHomeJsonLd } from "@/lib/seo";

export function getHomePageMetadata(locale: Locale): Metadata {
  const messages = getMessages(locale);

  return {
    title: messages.home.metadataTitle,
    description: messages.home.metadataDescription,
    keywords: localizedKeywords[locale],
    alternates: {
      canonical: getLocaleAbsoluteUrl(locale, "/"),
      languages: buildLocaleAlternates("/")
    },
    openGraph: {
      title: messages.home.ogTitle,
      description: messages.home.ogDescription,
      url: getLocaleAbsoluteUrl(locale, "/"),
      locale: openGraphLocaleByLocale[locale]
    },
    twitter: {
      title: messages.home.ogTitle,
      description: messages.home.ogDescription
    }
  };
}

export function HomePageContent({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const marketing = getMarketingContent(locale);
  const variant = getConfiguredAdExperimentVariant();
  const jsonLd = buildHomeJsonLd(
    getLocaleAbsoluteUrl(locale, "/"),
    locale,
    messages.home.metadataDescription,
    [...messages.home.faqs]
  );
  const exampleHref = `${getLocalePath(locale, "/parse")}?url=${encodeURIComponent(
    "https://twitter.com/i_D/status/877496489790119940"
  )}`;

  return (
    <div className="page">
      {jsonLd.map((item, index) => (
        <script
          key={index}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
          type="application/ld+json"
        />
      ))}
      <div className="container container--wide tool-page tool-page--home">
        <div className="tool-page__main">
          <HeroSection
            className="home-hero-shell"
            exampleHref={exampleHref}
            formMessages={messages.form}
            homeMessages={messages.home}
            layoutMessages={messages.layout}
            locale={locale}
            variant={variant}
          />

          {isPlacementEnabled(variant, "hero-inline") ? (
            <div className="ad-slot-block ad-slot-block--hero">
              <AdSlot
                deviceType="all"
                lazyLoad
                minHeight={100}
                placementName="hero-inline"
                slotId="hero-inline"
              />
            </div>
          ) : null}

          <section className="section-grid home-method" id="how-it-works">
            <div className="section-intro">
              <span className="section-tag">{messages.home.howItWorksTag}</span>
              <h2 className="section-heading">{messages.home.howItWorksTitle}</h2>
              <p className="meta-copy section-intro__copy">{messages.home.howItWorksCopy}</p>
            </div>

            <div className="steps-grid">
              {messages.home.steps.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <span className="step-card__index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p className="meta-copy">{step.body}</p>
                </article>
              ))}
            </div>
          </section>

          {isPlacementEnabled(variant, "mobile-anchor") ? (
            <StickyAdGuard
              minHeight={92}
              placementName="mobile-anchor"
              slotId="mobile-anchor-home"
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
                  slotId="in-feed-home"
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
                  slotId="footer-inline"
                />
              ) : undefined
            }
            homeMessages={messages.home}
          />

          <ResourceHubSection
            cards={marketing.resourceHub.cards}
            eyebrow={marketing.resourceHub.eyebrow}
            lead={marketing.resourceHub.lead}
            title={marketing.resourceHub.title}
          />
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
                slotId="desktop-sidebar-home"
              />
              <AdSlot
                className="ad-slot-block ad-slot-block--sidebar"
                deviceType="desktop"
                lazyLoad
                minHeight={280}
                placementName="desktop-sidebar"
                slotId="desktop-sidebar-home-2"
              />
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
