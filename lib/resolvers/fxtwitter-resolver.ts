import { AppError, toUpstreamError } from "@/lib/errors";
import { fetchJson } from "@/lib/http/fetch";
import type { MediaResolver } from "@/lib/resolvers/types";
import type { ResolverResult, ResolverVariant } from "@/lib/types";
import { buildTitle } from "@/lib/utils/format";

type FxTwitterVariant = {
  bitrate?: number;
  content_type?: string;
  container?: string;
  url?: string;
};

type FxTwitterMedia = {
  type?: string;
  format?: string;
  url?: string;
  variants?: FxTwitterVariant[];
};

type FxTwitterResponse = {
  tweet?: {
    text?: string;
    author?: {
      protected?: boolean;
    };
    media?: {
      videos?: FxTwitterMedia[];
      all?: FxTwitterMedia[];
    };
  };
};

function toResolverVariant(variant: FxTwitterVariant, group: number): ResolverVariant | null {
  if (!variant.url) {
    return null;
  }

  const contentType =
    variant.content_type ?? (variant.container === "mp4" ? "video/mp4" : "application/octet-stream");

  return {
    bitrate: Number(variant.bitrate ?? 0),
    content_type: contentType,
    url: variant.url,
    group
  };
}

export class FxTwitterResolver implements MediaResolver {
  async resolve(tweetId: string): Promise<ResolverResult> {
    const endpoint = `https://api.fxtwitter.com/status/${tweetId}`;

    try {
      const payload = await fetchJson<FxTwitterResponse>(endpoint, {}, 10_000);
      const tweet = payload.tweet;

      if (!tweet) {
        throw new AppError("parse_failed", "The fallback resolver returned an empty payload.");
      }

      if (tweet.author?.protected) {
        throw new AppError(
          "protected_or_unavailable",
          "The post is protected, deleted, or not publicly accessible."
        );
      }

      const mediaItems =
        tweet.media?.videos?.length
          ? tweet.media.videos
          : (tweet.media?.all ?? []).filter((item) => item.type === "video" || item.format === "video/mp4");

      const variants = mediaItems.flatMap((item, index) => {
        if (item.variants?.length) {
          return item.variants
            .map((variant) => toResolverVariant(variant, index + 1))
            .filter((variant): variant is ResolverVariant => Boolean(variant));
        }

        if (item.url) {
          return [
            {
              bitrate: 0,
              content_type: item.format ?? "video/mp4",
              url: item.url,
              group: index + 1
            }
          ];
        }

        return [];
      });

      return {
        title: buildTitle(tweet.text, tweetId),
        variants
      };
    } catch (error) {
      throw toUpstreamError(error, "The fallback resolver failed.");
    }
  }
}
