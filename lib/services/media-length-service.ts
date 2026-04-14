import { MemoryCache } from "@/lib/cache/memory-cache";
import { fetchWithTimeout } from "@/lib/http/fetch";
import type { MediaSize } from "@/lib/types";
import { formatBytes } from "@/lib/utils/format";

const SIZE_CACHE_TTL_MS = 1000 * 60 * 60 * 6;

const mediaSizeCache = new MemoryCache<MediaSize>();

function parseContentLength(headers: Headers): number | null {
  const contentLength = headers.get("content-length");

  if (!contentLength) {
    return null;
  }

  const size = Number(contentLength);
  return Number.isFinite(size) && size > 0 ? size : null;
}

function parseContentRange(headers: Headers): number | null {
  const contentRange = headers.get("content-range");

  if (!contentRange) {
    return null;
  }

  const match = contentRange.match(/\/(\d+)$/);

  if (!match) {
    return null;
  }

  const size = Number(match[1]);
  return Number.isFinite(size) && size > 0 ? size : null;
}

async function probeMediaSize(url: string): Promise<MediaSize> {
  let sizeBytes: number | null = null;

  try {
    const headResponse = await fetchWithTimeout(url, { method: "HEAD" }, 8_000);
    sizeBytes = parseContentLength(headResponse.headers);
  } catch {
    sizeBytes = null;
  }

  if (sizeBytes === null) {
    try {
      const rangeResponse = await fetchWithTimeout(
        url,
        {
          method: "GET",
          headers: {
            range: "bytes=0-0"
          }
        },
        8_000
      );
      sizeBytes = parseContentRange(rangeResponse.headers) ?? parseContentLength(rangeResponse.headers);
    } catch {
      sizeBytes = null;
    }
  }

  return {
    sizeBytes: sizeBytes ?? 0,
    sizeLabel: formatBytes(sizeBytes ?? 0)
  };
}

export async function getMediaSize(url: string): Promise<MediaSize> {
  return mediaSizeCache.getOrLoad(url, SIZE_CACHE_TTL_MS, async () => probeMediaSize(url));
}
