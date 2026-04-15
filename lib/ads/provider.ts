import type { AdPlacementName } from "@/lib/ads/experiment";

export type AdLoadStatus = "filled" | "empty" | "error";
export type AdProviderMode = "fallback" | "mock-fill";

export type AdRenderRequest = {
  slotId: string;
  placementName: AdPlacementName;
  minHeight: number;
  container: HTMLDivElement;
};

export type AdProviderAdapter = {
  name: string;
  render(request: AdRenderRequest): Promise<AdLoadStatus>;
};

export function getAdProviderMode(): AdProviderMode {
  const value = process.env.NEXT_PUBLIC_AD_PROVIDER_MODE;

  return value === "mock-fill" ? "mock-fill" : "fallback";
}

export function isLiveAdProviderMode(): boolean {
  return getAdProviderMode() === "mock-fill";
}

const mockProviderAdapter: AdProviderAdapter = {
  name: "mock-provider",
  async render({ container, placementName, minHeight, slotId }) {
    if (!isLiveAdProviderMode()) {
      return "empty";
    }

    await new Promise((resolve) => window.setTimeout(resolve, 180));

    container.innerHTML = `
      <div class="ad-slot__network-fill" style="min-height:${minHeight}px">
        <span class="ad-slot__network-eyebrow">Network Ad</span>
        <strong>${placementName}</strong>
        <span>Provider demo creative for ${slotId}</span>
      </div>
    `;

    return "filled";
  }
};

export function getAdProviderAdapter(): AdProviderAdapter {
  return mockProviderAdapter;
}
