import Link from "next/link";

import { AnalyticsTracker } from "@/components/analytics-tracker";
import { UrlSubmitForm } from "@/components/url-submit-form";
import type { Messages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/shared";
import type { AdExperimentVariant } from "@/lib/ads/experiment";

type HeroSectionProps = {
  locale: Locale;
  variant: AdExperimentVariant;
  homeMessages: Messages["home"];
  formMessages: Messages["form"];
  layoutMessages: Messages["layout"];
  exampleHref: string;
  className?: string;
};

export function HeroSection({
  locale,
  variant,
  homeMessages,
  formMessages,
  layoutMessages,
  exampleHref,
  className
}: HeroSectionProps) {
  const heroHighlights = [layoutMessages.publicOnly, layoutMessages.directLinks, homeMessages.outputTitle];

  return (
    <AnalyticsTracker
      className={className}
      event="hero_impression"
      payload={{ page: "home", variant }}
      trigger="visible"
    >
      <section className="home-hero">
        <div className="home-hero__glow" aria-hidden="true" />
        <div className="home-hero__content">
          <span className="home-hero__eyebrow">{homeMessages.eyebrow}</span>
          <h1>{homeMessages.title}</h1>
          <p className="lead home-hero__lead">{homeMessages.lead}</p>
          <div className="home-hero__highlights" aria-label={homeMessages.outputTitle}>
            {heroHighlights.map((item) => (
              <span className="home-hero__highlight" key={item}>
                {item}
              </span>
            ))}
          </div>
          <UrlSubmitForm locale={locale} messages={formMessages} mode="hero" />
          <p className="home-hero__disclaimer">{homeMessages.disclaimer}</p>

          <article className="example-card">
            <div className="example-card__icon" aria-hidden="true">
              <span className="play-glyph" />
            </div>
            <div className="example-card__body">
              <strong>{homeMessages.exampleTitle}</strong>
              <span className="mono">https://twitter.com/i_D/status/877496489790119940</span>
            </div>
            <Link className="example-card__link" href={exampleHref}>
              {homeMessages.exampleOpen}
            </Link>
          </article>
        </div>
      </section>
    </AnalyticsTracker>
  );
}
