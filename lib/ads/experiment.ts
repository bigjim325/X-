export type AdExperimentVariant = "A" | "B" | "C";

export type AdPlacementName =
  | "hero-inline"
  | "in-feed"
  | "result-inline"
  | "footer-inline"
  | "desktop-sidebar"
  | "mobile-anchor";

const variantPlacements: Record<AdExperimentVariant, AdPlacementName[]> = {
  A: ["hero-inline", "in-feed", "result-inline", "footer-inline", "desktop-sidebar"],
  B: ["in-feed", "result-inline", "desktop-sidebar", "footer-inline", "mobile-anchor"],
  C: ["in-feed", "result-inline", "desktop-sidebar", "mobile-anchor", "footer-inline"]
};

export function isAdExperimentVariant(value: string | null | undefined): value is AdExperimentVariant {
  return value === "A" || value === "B" || value === "C";
}

export function getConfiguredAdExperimentVariant(): AdExperimentVariant {
  const configured = process.env.NEXT_PUBLIC_AD_EXPERIMENT_VARIANT ?? process.env.AD_EXPERIMENT_VARIANT ?? "A";

  return isAdExperimentVariant(configured) ? configured : "A";
}

export function isPlacementEnabled(variant: AdExperimentVariant, placement: AdPlacementName): boolean {
  return variantPlacements[variant].includes(placement);
}

export function getPlacementsForVariant(variant: AdExperimentVariant): AdPlacementName[] {
  return variantPlacements[variant];
}
