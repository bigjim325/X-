export function formatBytes(sizeBytes: number): string {
  if (!Number.isFinite(sizeBytes) || sizeBytes <= 0) {
    return "--";
  }

  const units = ["B", "KB", "MB", "GB"];
  let value = sizeBytes;
  let index = 0;

  while (value >= 1024 && index < units.length - 1) {
    value /= 1024;
    index += 1;
  }

  const fractionDigits = value >= 100 || index === 0 ? 0 : 1;
  return `${value.toFixed(fractionDigits)} ${units[index]}`;
}

export function qualityLabelForBitrate(bitrate: number): string {
  if (bitrate >= 8_000_000) {
    return "1080p";
  }

  if (bitrate >= 2_000_000) {
    return "720p";
  }

  if (bitrate >= 800_000) {
    return "360p";
  }

  return "270p";
}

export function buildTitle(text: string | undefined, tweetId: string): string {
  const normalized = text?.replace(/\s+/g, " ").trim();

  if (!normalized) {
    return `X post ${tweetId}`;
  }

  return normalized.length <= 110 ? normalized : `${normalized.slice(0, 107)}...`;
}
