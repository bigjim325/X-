export type VideoInfo = {
  bitrate: number;
  content_type: "video/mp4";
  url: string;
  group: number;
  sizeBytes: number;
  qualityLabel: string;
  sizeLabel: string;
};

export type ParseResult = {
  title: string;
  originalUrl: string;
  videoInfos: VideoInfo[];
};

export type ResolverVariant = {
  bitrate: number;
  content_type: string;
  url: string;
  group?: number;
};

export type ResolverResult = {
  title: string;
  variants: ResolverVariant[];
};

export type MediaSize = {
  sizeBytes: number;
  sizeLabel: string;
};
