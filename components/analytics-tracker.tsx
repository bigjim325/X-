"use client";

import { useEffect, useRef } from "react";

import { trackAnalyticsEvent, type AnalyticsEventName, type AnalyticsEventPayload } from "@/lib/analytics/mock";

type AnalyticsTrackerProps = {
  event: AnalyticsEventName;
  payload?: AnalyticsEventPayload;
  trigger?: "mount" | "visible";
  once?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export function AnalyticsTracker({
  event,
  payload,
  trigger = "mount",
  once = true,
  className,
  children
}: AnalyticsTrackerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const hasTrackedRef = useRef(false);

  useEffect(() => {
    if (trigger !== "mount") {
      return;
    }

    if (once && hasTrackedRef.current) {
      return;
    }

    trackAnalyticsEvent(event, payload);
    hasTrackedRef.current = true;
  }, [event, once, payload, trigger]);

  useEffect(() => {
    if (trigger !== "visible" || !ref.current) {
      return;
    }

    const node = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!entry?.isIntersecting) {
          return;
        }

        if (once && hasTrackedRef.current) {
          observer.disconnect();
          return;
        }

        trackAnalyticsEvent(event, payload);
        hasTrackedRef.current = true;

        if (once) {
          observer.disconnect();
        }
      },
      {
        threshold: 0.35,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [event, once, payload, trigger]);

  if (!children) {
    return null;
  }

  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}
