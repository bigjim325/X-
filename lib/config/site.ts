const DEFAULT_SITE_URL = "http://localhost:3000";

export const siteConfig = {
  name: "X Video Downloader",
  shortName: "X Downloader",
  description:
    "Download Twitter and X videos from public posts with direct MP4 links, previews, and file sizes.",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, ""),
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@example.com",
  dmcaEmail: process.env.NEXT_PUBLIC_DMCA_EMAIL || process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "dmca@example.com"
};

export function getAbsoluteUrl(pathname = "/"): string {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${siteConfig.siteUrl}${path}`;
}
