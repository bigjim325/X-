import { AppError } from "@/lib/errors";

const ALLOWED_HOSTS = new Set([
  "twitter.com",
  "www.twitter.com",
  "mobile.twitter.com",
  "x.com",
  "www.x.com"
]);

const STATUS_PATH = /^\/(?:[^/]+\/status|i\/status|i\/web\/status)\/(\d+)(?:\/.*)?$/i;

export function parseTweetUrl(input: string): { tweetId: string; originalUrl: string } {
  if (!input.trim()) {
    throw new AppError("invalid_url", "A post URL is required.");
  }

  let url: URL;

  try {
    url = new URL(input);
  } catch (error) {
    throw new AppError("invalid_url", "The provided value is not a valid URL.", {
      cause: error as Error
    });
  }

  if (!["http:", "https:"].includes(url.protocol)) {
    throw new AppError("invalid_url", "Only http and https URLs are supported.");
  }

  const hostname = url.hostname.toLowerCase();

  if (!ALLOWED_HOSTS.has(hostname)) {
    throw new AppError("unsupported_domain", "Only public x.com and twitter.com post URLs are supported.");
  }

  const match = url.pathname.match(STATUS_PATH);

  if (!match) {
    throw new AppError("invalid_post_url", "The URL must point to a specific X or Twitter post.");
  }

  const tweetId = match[1];

  return {
    tweetId,
    originalUrl: `https://x.com/i/status/${tweetId}`
  };
}
