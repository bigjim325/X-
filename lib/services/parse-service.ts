import { MemoryCache } from "@/lib/cache/memory-cache";
import { AppError } from "@/lib/errors";
import { FxTwitterResolver } from "@/lib/resolvers/fxtwitter-resolver";
import { SyndicationResolver } from "@/lib/resolvers/syndication-resolver";
import type { MediaResolver } from "@/lib/resolvers/types";
import { getMediaSize } from "@/lib/services/media-length-service";
import type { ParseResult, VideoInfo } from "@/lib/types";
import { qualityLabelForBitrate } from "@/lib/utils/format";
import { parseTweetUrl } from "@/lib/utils/url";

const PARSE_CACHE_TTL_MS = 1000 * 60 * 10;

const parseCache = new MemoryCache<ParseResult>();
const resolvers: MediaResolver[] = [new SyndicationResolver(), new FxTwitterResolver()];

function compareVariants(left: VideoInfo, right: VideoInfo): number {
  if (left.group !== right.group) {
    return left.group - right.group;
  }

  return right.bitrate - left.bitrate;
}

export async function parsePostMedia(inputUrl: string): Promise<ParseResult> {
  const { tweetId, originalUrl } = parseTweetUrl(inputUrl);

  return parseCache.getOrLoad(tweetId, PARSE_CACHE_TTL_MS, async () => {
    const failures: AppError[] = [];

    for (const resolver of resolvers) {
      try {
        const result = await resolver.resolve(tweetId, originalUrl);
        const seen = new Set<string>();
        const mp4Variants = result.variants.filter((variant) => {
          if (variant.content_type !== "video/mp4" || !variant.url) {
            return false;
          }

          const key = `${variant.group ?? 1}:${variant.url}`;

          if (seen.has(key)) {
            return false;
          }

          seen.add(key);
          return true;
        });

        if (mp4Variants.length === 0) {
          failures.push(new AppError("no_video", "This post does not contain downloadable MP4 video media."));
          continue;
        }

        const videoInfos = await Promise.all(
          mp4Variants.map(async (variant) => {
            const size = await getMediaSize(variant.url);

            return {
              bitrate: variant.bitrate,
              content_type: "video/mp4",
              url: variant.url,
              group: variant.group ?? 1,
              sizeBytes: size.sizeBytes,
              qualityLabel: qualityLabelForBitrate(variant.bitrate),
              sizeLabel: size.sizeLabel
            } satisfies VideoInfo;
          })
        );

        videoInfos.sort(compareVariants);

        return {
          title: result.title,
          originalUrl,
          videoInfos
        };
      } catch (error) {
        failures.push(
          error instanceof AppError
            ? error
            : new AppError("parse_failed", "A resolver failed while parsing the post.", {
                cause: error as Error
              })
        );
      }
    }

    const protectedError = failures.find((error) => error.code === "protected_or_unavailable");

    if (protectedError) {
      throw protectedError;
    }

    const timeoutError = failures.find((error) => error.code === "upstream_timeout");

    if (timeoutError) {
      throw timeoutError;
    }

    const noVideoError = failures.find((error) => error.code === "no_video");

    if (noVideoError) {
      throw noVideoError;
    }

    throw new AppError("parse_failed", "All resolvers failed to parse the post.");
  });
}
