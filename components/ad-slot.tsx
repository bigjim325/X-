"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { getAdProviderAdapter, isLiveAdProviderMode } from "@/lib/ads/provider";
import type { AdPlacementName } from "@/lib/ads/experiment";
import { trackAnalyticsEvent } from "@/lib/analytics/mock";

type DeviceType = "mobile" | "desktop" | "all";
type RenderState = "idle" | "loading" | "filled" | "fallback" | "collapsed";

type AdSlotProps = {
  slotId: string;
  deviceType: DeviceType;
  placementName: AdPlacementName;
  minHeight: number;
  lazyLoad?: boolean;
  fallbackContent?: React.ReactNode;
  className?: string;
};

const MOBILE_QUERY = "(max-width: 960px)";
const DESKTOP_QUERY = "(min-width: 961px)";

function useDeviceMatch(deviceType: DeviceType) {
  const [matches, setMatches] = useState(deviceType === "all" ? true : true);

  useEffect(() => {
    if (deviceType === "all") {
      setMatches(true);
      return;
    }

    const query = deviceType === "mobile" ? MOBILE_QUERY : DESKTOP_QUERY;
    const mediaQuery = window.matchMedia(query);
    const update = () => setMatches(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
    };
  }, [deviceType]);

  return matches;
}

function DefaultFallback() {
  return (
    <div className="ad-slot__fallback-card">
      <div>
        <p className="ad-slot__fallback-title">Related tools and guides</p>
        <p className="meta-copy">
          No paid ad is available here right now. Keep the slot reserved and use it for cross-promotion later.
        </p>
      </div>
      <div className="ad-slot__fallback-links">
        <Link className="ad-slot__fallback-link" href="/en#how-it-works">
          How it works
        </Link>
        <Link className="ad-slot__fallback-link" href="/en#faq">
          FAQ
        </Link>
      </div>
    </div>
  );
}

function LoadingPlaceholder() {
  return (
    <div className="ad-slot__placeholder">
      <span className="ad-slot__placeholder-title">Sponsored slot reserved</span>
      <span className="meta-copy">The container keeps layout stable and loads only when it matters.</span>
    </div>
  );
}

export function AdSlot({
  slotId,
  deviceType,
  placementName,
  minHeight,
  lazyLoad = true,
  fallbackContent,
  className
}: AdSlotProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const networkRef = useRef<HTMLDivElement>(null);
  const hasTrackedImpressionRef = useRef(false);
  const hasTrackedViewRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(!lazyLoad);
  const [renderState, setRenderState] = useState<RenderState>(lazyLoad ? "idle" : "loading");
  const matchesDevice = useDeviceMatch(deviceType);
  const adapter = useMemo(() => getAdProviderAdapter(), []);
  const hasLiveProvider = useMemo(() => isLiveAdProviderMode(), []);
  const fallback = fallbackContent ?? <DefaultFallback />;

  if (!hasLiveProvider) {
    return (
      <div
        className={[
          "ad-slot",
          "ad-slot--static",
          "notranslate",
          `ad-slot--${placementName}`,
          deviceType !== "all" ? `ad-slot--${deviceType}` : "",
          className ?? ""
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ minHeight }}
        translate="no"
      >
        <div className="ad-slot__meta">
          <span className="ad-slot__label">Ad</span>
          <span className="ad-slot__sponsored">Sponsored</span>
        </div>
        <div className="ad-slot__frame">
          <div className="ad-slot__fallback ad-slot__fallback--static">{fallback}</div>
        </div>
      </div>
    );
  }

  useEffect(() => {
    if (!matchesDevice || hasTrackedImpressionRef.current) {
      return;
    }

    trackAnalyticsEvent("ad_slot_impression", {
      slotId,
      placementName,
      deviceType
    });
    hasTrackedImpressionRef.current = true;
  }, [deviceType, matchesDevice, placementName, slotId]);

  useEffect(() => {
    if (!slotRef.current || !matchesDevice) {
      return;
    }

    const node = slotRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (!entry?.isIntersecting) {
          return;
        }

        if (!hasTrackedViewRef.current) {
          trackAnalyticsEvent("ad_slot_in_view", {
            slotId,
            placementName,
            deviceType
          });
          hasTrackedViewRef.current = true;
        }

        setShouldLoad(true);
      },
      {
        threshold: 0.2,
        rootMargin: lazyLoad ? "240px 0px 240px 0px" : "0px"
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [deviceType, lazyLoad, matchesDevice, placementName, slotId]);

  useEffect(() => {
    if (!shouldLoad || !matchesDevice || !networkRef.current) {
      return;
    }

    let active = true;
    setRenderState("loading");

    adapter
      .render({
        slotId,
        placementName,
        minHeight,
        container: networkRef.current
      })
      .then((status) => {
        if (!active) {
          return;
        }

        if (status === "filled") {
          setRenderState("filled");
          return;
        }

        setRenderState(fallback ? "fallback" : "collapsed");
      })
      .catch(() => {
        if (!active) {
          return;
        }

        setRenderState(fallback ? "fallback" : "collapsed");
      });

    return () => {
      active = false;
    };
  }, [adapter, fallback, matchesDevice, minHeight, placementName, shouldLoad, slotId]);

  if (!matchesDevice || renderState === "collapsed") {
    return null;
  }

  return (
    <div
      className={[
        "ad-slot",
        "notranslate",
        `ad-slot--${placementName}`,
        deviceType !== "all" ? `ad-slot--${deviceType}` : "",
        className ?? ""
      ]
        .filter(Boolean)
        .join(" ")}
      ref={slotRef}
      style={{ minHeight }}
      translate="no"
    >
      <div className="ad-slot__meta">
        <span className="ad-slot__label">Ad</span>
        <span className="ad-slot__sponsored">Sponsored</span>
      </div>
      <div className="ad-slot__frame">
        <div className="ad-slot__network" ref={networkRef} />
        {(renderState === "idle" || renderState === "loading") && (
          <div className="ad-slot__fallback" aria-live="polite">
            <LoadingPlaceholder />
          </div>
        )}
        {renderState === "fallback" && (
          <div className="ad-slot__fallback" aria-live="polite">
            {fallback}
          </div>
        )}
      </div>
    </div>
  );
}
