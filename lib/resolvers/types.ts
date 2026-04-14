import type { ResolverResult } from "@/lib/types";

export interface MediaResolver {
  resolve(tweetId: string, originalUrl: string): Promise<ResolverResult>;
}
