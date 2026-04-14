import { AppError, toUpstreamError } from "@/lib/errors";
import { fetchJson } from "@/lib/http/fetch";
import type { MediaResolver } from "@/lib/resolvers/types";
import type { ResolverResult, ResolverVariant } from "@/lib/types";
import { buildTitle } from "@/lib/utils/format";

type SyndicationVariant = {
  bitrate?: number;
  content_type?: string;
  url?: string;
};

type SyndicationMediaDetail = {
  video_info?: {
    variants?: SyndicationVariant[];
  };
};

type SyndicationResponse = {
  text?: string;
  mediaDetails?: SyndicationMediaDetail[];
  video?: {
    variants?: Array<{
      src?: string;
      type?: string;
    }>;
  };
};

function buildToken(tweetId: string): string {
  const numericId = Number(tweetId);

  if (!Number.isFinite(numericId)) {
    throw new AppError("invalid_post_url", "The post ID in the URL is invalid.");
  }

  return ((numericId / 1e15) * Math.PI)
    .toString(36)
    .replaceAll("0", "")
    .replaceAll(".", "");
}

function normalizeVariants(variants: SyndicationVariant[] | undefined, group: number): ResolverVariant[] {
  if (!Array.isArray(variants)) {
    return [];
  }

  return variants.flatMap((variant) => {
    if (!variant.url || !variant.content_type) {
      return [];
    }

    return [
      {
        bitrate: Number(variant.bitrate ?? 0),
        content_type: variant.content_type,
        url: variant.url,
        group
      }
    ];
  });
}

export class SyndicationResolver implements MediaResolver {
  async resolve(tweetId: string): Promise<ResolverResult> {
    const token = buildToken(tweetId);
    const endpoint = `https://cdn.syndication.twimg.com/tweet-result?id=${tweetId}&token=${token}`;

    try {
      const payload = await fetchJson<SyndicationResponse>(endpoint);

      if (!payload || Object.keys(payload).length === 0) {
        throw new AppError(
          "protected_or_unavailable",
          "The post is protected, deleted, or not publicly accessible."
        );
      }

      const variants = (payload.mediaDetails ?? []).flatMap((detail, index) =>
        normalizeVariants(detail.video_info?.variants, index + 1)
      );

      if (variants.length === 0 && Array.isArray(payload.video?.variants)) {
        for (const variant of payload.video.variants) {
          if (variant.src && variant.type) {
            variants.push({
              bitrate: 0,
              content_type: variant.type,
              url: variant.src,
              group: 1
            });
          }
        }
      }

      return {
        title: buildTitle(payload.text, tweetId),
        variants
      };
    } catch (error) {
      throw toUpstreamError(error, "The primary X syndication resolver failed.");
    }
  }
}
