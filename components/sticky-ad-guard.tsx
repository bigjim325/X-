"use client";

import { useEffect, useRef, useState } from "react";

import { AdSlot } from "@/components/ad-slot";
import { isLiveAdProviderMode } from "@/lib/ads/provider";
import type { AdPlacementName } from "@/lib/ads/experiment";

type StickyAdGuardProps = {
  slotId: string;
  placementName: AdPlacementName;
  minHeight: number;
  fallbackContent?: React.ReactNode;
};

const MOBILE_QUERY = "(max-width: 960px)";

export function StickyAdGuard({
  slotId,
  placementName,
  minHeight,
  fallbackContent
}: StickyAdGuardProps) {
  const hasLiveProvider = isLiveAdProviderMode();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  if (!hasLiveProvider) {
    return null;
  }

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!sentinelRef.current || !isMobile || isDismissed) {
      return;
    }

    const node = sentinelRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;

        if (entry?.isIntersecting) {
          setIsActive(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -25% 0px"
      }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [isDismissed, isMobile]);

  useEffect(() => {
    const reserve = isMobile && isActive && !isDismissed ? `${minHeight + 32}px` : "0px";

    document.documentElement.style.setProperty("--sticky-ad-guard", reserve);

    return () => {
      document.documentElement.style.setProperty("--sticky-ad-guard", "0px");
    };
  }, [isActive, isDismissed, isMobile, minHeight]);

  useEffect(() => {
    if (!isMobile || !isActive || isDismissed) {
      return;
    }

    const timer = window.setTimeout(() => setIsDismissed(true), 45_000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isActive, isDismissed, isMobile]);

  return (
    <>
      <div className="sticky-ad-guard__sentinel" ref={sentinelRef} />
      {isMobile && isActive && !isDismissed ? (
        <div className="sticky-ad-guard" role="complementary" aria-label="Sponsored slot">
          <button
            aria-label="Close sponsored slot"
            className="sticky-ad-guard__close"
            onClick={() => setIsDismissed(true)}
            type="button"
          >
            x
          </button>
          <AdSlot
            className="sticky-ad-guard__slot"
            deviceType="mobile"
            fallbackContent={fallbackContent}
            lazyLoad={false}
            minHeight={minHeight}
            placementName={placementName}
            slotId={slotId}
          />
        </div>
      ) : null}
    </>
  );
}
