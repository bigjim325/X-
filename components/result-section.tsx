import { AdSlot } from "@/components/ad-slot";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { ParseResultView } from "@/components/parse-result-view";
import { isPlacementEnabled, type AdExperimentVariant } from "@/lib/ads/experiment";
import type { Messages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/shared";
import type { ParseResult } from "@/lib/types";

type ResultSectionProps = {
  locale: Locale;
  result: ParseResult;
  messages: Messages["parseResult"];
  variant: AdExperimentVariant;
};

export function ResultSection({ locale, result, messages, variant }: ResultSectionProps) {
  return (
    <AnalyticsTracker event="parse_success" payload={{ locale, variant }} trigger="mount">
      <section className="parse-result-section notranslate" translate="no">
        <ParseResultView locale={locale} messages={messages} result={result} />
        {isPlacementEnabled(variant, "result-inline") ? (
          <AdSlot
            className="ad-slot-block ad-slot-block--result"
            deviceType="all"
            lazyLoad
            minHeight={120}
            placementName="result-inline"
            slotId="result-inline"
          />
        ) : null}
      </section>
    </AnalyticsTracker>
  );
}
