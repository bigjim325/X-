"use client";

import { useMemo, useState } from "react";

import { trackAnalyticsEvent } from "@/lib/analytics/mock";
import type { Messages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/shared";
import type { ParseResult, VideoInfo } from "@/lib/types";
import { localizePostTitle } from "@/lib/utils/post-title";

type ParseResultViewProps = {
  locale: Locale;
  result: ParseResult;
  messages: Messages["parseResult"];
};

type VideoGroup = {
  group: number;
  variants: VideoInfo[];
};

export function ParseResultView({ locale, result, messages }: ParseResultViewProps) {
  const displayTitle = useMemo(
    () => localizePostTitle(result.title, result.originalUrl, messages.untitledPost),
    [messages.untitledPost, result.originalUrl, result.title]
  );
  const groups = useMemo<VideoGroup[]>(() => {
    const map = new Map<number, VideoInfo[]>();

    for (const item of result.videoInfos) {
      const groupItems = map.get(item.group) ?? [];
      groupItems.push(item);
      map.set(item.group, groupItems);
    }

    return Array.from(map.entries())
      .sort((left, right) => left[0] - right[0])
      .map(([group, variants]) => ({
        group,
        variants
      }));
  }, [result.videoInfos]);

  return (
    <div className="parse-result" data-track-state="parse-success">
      <section className="parse-result__summary">
        <div className="parse-result__summary-mark" aria-hidden="true">
          X
        </div>
        <div className="parse-result__summary-body">
          <span className="pill">{messages.parseComplete}</span>
          <h1>{displayTitle}</h1>
          <div className="parse-result__summary-meta">
            <span className="meta-copy">{messages.mediaGroups}: {groups.length}</span>
            <span className="meta-copy">{messages.mp4Variants}: {result.videoInfos.length}</span>
          </div>
          <a className="parse-result__source-link" href={result.originalUrl} rel="noreferrer" target="_blank">
            {messages.viewOriginalPost}
          </a>
        </div>
      </section>

      <section className="parse-result__groups">
        {groups.map((group) => (
          <VideoGroupCard key={group.group} group={group} locale={locale} messages={messages} />
        ))}
      </section>
    </div>
  );
}

function VideoGroupCard({
  group,
  locale,
  messages
}: {
  group: VideoGroup;
  locale: Locale;
  messages: Messages["parseResult"];
}) {
  const [selectedUrl, setSelectedUrl] = useState(group.variants[0]?.url ?? "");
  const [copyState, setCopyState] = useState<"idle" | "done" | "error">("idle");

  const selected = group.variants.find((item) => item.url === selectedUrl) ?? group.variants[0];

  function getSizeLabel(variant: VideoInfo) {
    return variant.sizeBytes > 0 ? variant.sizeLabel : messages.unknownSize;
  }

  async function handleCopy() {
    if (!selected) {
      return;
    }

    try {
      await navigator.clipboard.writeText(selected.url);
      setCopyState("done");
      window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
      window.setTimeout(() => setCopyState("idle"), 1800);
    }
  }

  function handleDownload() {
    if (!selected) {
      return;
    }

    trackAnalyticsEvent("download_click", {
      locale,
      group: group.group,
      bitrate: selected.bitrate,
      quality: selected.qualityLabel
    });
    window.open(selected.url, "_blank", "noopener,noreferrer");
  }

  if (!selected) {
    return null;
  }

  return (
    <article className="parse-group">
      <div className="parse-group__header">
        <div className="parse-group__header-icon" aria-hidden="true">
          <span className="play-glyph" />
        </div>
        <div>
          <h2>{messages.video} {group.group}</h2>
          <p className="meta-copy">{messages.choosePreset}</p>
        </div>
      </div>

      <div className="parse-group__body">
        <div className="parse-group__preview-wrap">
          <video className="parse-group__player" controls key={selected.url} playsInline preload="metadata">
            <source src={selected.url} type={selected.content_type} />
          </video>
        </div>

        <div className="parse-group__controls">
          <div className="parse-group__quality-head">
            <span className="parse-group__quality-label">{messages.selectQuality}</span>
            <span className="meta-copy">{messages.directHint}</span>
          </div>

          <div className="parse-group__variants">
            {group.variants.map((variant) => {
              const active = selected.url === variant.url;

              return (
                <button
                  className={`parse-variant${active ? " is-active" : ""}`}
                  key={variant.url}
                  onClick={() => setSelectedUrl(variant.url)}
                  type="button"
                >
                  <strong>{variant.qualityLabel}</strong>
                  <span>{getSizeLabel(variant)}</span>
                </button>
              );
            })}
          </div>

          <div className="parse-group__selected-meta">
            <span className="meta-copy">{selected.bitrate.toLocaleString()} bps</span>
            <span className="meta-copy">{getSizeLabel(selected)}</span>
          </div>

          <div className="parse-group__actions">
            <button
              className="button parse-group__download"
              data-track-click="download-click"
              onClick={handleDownload}
              type="button"
            >
              {messages.download}
            </button>
            <button
              className="ghost-button parse-group__copy"
              data-track-click="copy-link"
              onClick={handleCopy}
              type="button"
            >
              {copyState === "done"
                ? messages.copiedLink
                : copyState === "error"
                  ? messages.copyFailed
                  : messages.copyDirectUrl}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
