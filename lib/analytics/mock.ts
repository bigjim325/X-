export type AnalyticsEventName =
  | "hero_impression"
  | "parse_submit"
  | "parse_success"
  | "download_click"
  | "ad_slot_impression"
  | "ad_slot_in_view";

export type AnalyticsEventPayload = Record<string, string | number | boolean | null | undefined>;

export type AnalyticsEvent = {
  name: AnalyticsEventName;
  payload: AnalyticsEventPayload;
  path: string;
  timestamp: number;
};

declare global {
  interface Window {
    __toolAnalyticsQueue__?: AnalyticsEvent[];
  }
}

export function trackAnalyticsEvent(name: AnalyticsEventName, payload: AnalyticsEventPayload = {}) {
  if (typeof window === "undefined") {
    return;
  }

  const event: AnalyticsEvent = {
    name,
    payload,
    path: window.location.pathname + window.location.search,
    timestamp: Date.now()
  };

  window.__toolAnalyticsQueue__ = window.__toolAnalyticsQueue__ ?? [];
  window.__toolAnalyticsQueue__.push(event);

  if (process.env.NODE_ENV !== "production") {
    console.info("[analytics]", event);
  }
}
