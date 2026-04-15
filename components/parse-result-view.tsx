"use client";

import { useEffect, useMemo, useState } from "react";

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

const iosGuideCopy: Record<
  Locale,
  {
    title: string;
    body: string;
    steps: [string, string, string];
    open: string;
    close: string;
  }
> = {
  en: {
    title: "Save on iPhone",
    body: "Safari usually opens the video player first. Save the file from the share menu after opening the direct video link.",
    steps: [
      "Tap Open video below.",
      "In Safari, tap the Share button.",
      "Choose Save to Files or Download."
    ],
    open: "Open video",
    close: "Close"
  },
  de: {
    title: "Auf dem iPhone sichern",
    body: "Safari offnet meist zuerst den Videoplayer. Speichere die Datei danach uber das Teilen-Menü.",
    steps: [
      "Tippe unten auf Video offnen.",
      "Tippe in Safari auf Teilen.",
      "Wahle In Dateien sichern oder Laden."
    ],
    open: "Video offnen",
    close: "Schliessen"
  },
  es: {
    title: "Guardar en iPhone",
    body: "Safari suele abrir primero el reproductor. Guarda el archivo desde el menu Compartir despues de abrir el video.",
    steps: [
      "Pulsa Abrir video.",
      "En Safari, pulsa Compartir.",
      "Elige Guardar en Archivos o Descargar."
    ],
    open: "Abrir video",
    close: "Cerrar"
  },
  fr: {
    title: "Enregistrer sur iPhone",
    body: "Safari ouvre souvent d'abord le lecteur video. Enregistre ensuite le fichier depuis le menu de partage.",
    steps: [
      "Touchez Ouvrir la video.",
      "Dans Safari, touchez Partager.",
      "Choisissez Enregistrer dans Fichiers ou Telecharger."
    ],
    open: "Ouvrir la video",
    close: "Fermer"
  },
  zh: {
    title: "iPhone 保存提示",
    body: "Safari 通常会先打开视频播放器。打开原始视频后，再从分享菜单里保存文件。",
    steps: [
      "先点下面的“打开视频”。",
      "在 Safari 里点分享按钮。",
      "选择“存储到文件”或“下载”。"
    ],
    open: "打开视频",
    close: "关闭"
  },
  ja: {
    title: "iPhoneで保存",
    body: "Safariでは先に動画プレイヤーが開くことがあります。動画を開いた後に共有メニューから保存してください。",
    steps: [
      "下の動画を開くを押します。",
      "Safariで共有ボタンを押します。",
      "ファイルに保存またはダウンロードを選びます。"
    ],
    open: "動画を開く",
    close: "閉じる"
  },
  ko: {
    title: "iPhone 저장 안내",
    body: "Safari에서는 먼저 동영상 플레이어가 열릴 수 있습니다. 원본 영상을 연 뒤 공유 메뉴에서 저장하세요.",
    steps: [
      "아래의 동영상 열기를 누르세요.",
      "Safari에서 공유 버튼을 누르세요.",
      "파일에 저장 또는 다운로드를 선택하세요."
    ],
    open: "동영상 열기",
    close: "닫기"
  }
};

function isIosWebKit(): boolean {
  if (typeof navigator === "undefined") {
    return false;
  }

  const userAgent = navigator.userAgent;
  const platform = navigator.platform;
  const maxTouchPoints = navigator.maxTouchPoints ?? 0;
  const isAppleTouchDevice =
    /iPhone|iPad|iPod/i.test(userAgent) ||
    (platform === "MacIntel" && maxTouchPoints > 1);
  const isWebKit = /WebKit/i.test(userAgent) && !/CriOS|FxiOS|EdgiOS/i.test(userAgent);

  return isAppleTouchDevice && isWebKit;
}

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
    <div className="parse-result notranslate" data-track-state="parse-success" translate="no">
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
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [isIosSafari, setIsIosSafari] = useState(false);
  const guideCopy = iosGuideCopy[locale];

  const selected = group.variants.find((item) => item.url === selectedUrl) ?? group.variants[0];

  useEffect(() => {
    setIsIosSafari(isIosWebKit());
  }, []);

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

    if (isIosSafari) {
      setShowIosGuide(true);
      return;
    }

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

      {showIosGuide ? (
        <div
          aria-modal="true"
          className="ios-guide"
          onClick={() => setShowIosGuide(false)}
          role="dialog"
        >
          <div className="ios-guide__card" onClick={(event) => event.stopPropagation()}>
            <div className="ios-guide__header">
              <div>
                <strong>{guideCopy.title}</strong>
                <p className="meta-copy">{guideCopy.body}</p>
              </div>
              <button
                aria-label={guideCopy.close}
                className="ios-guide__close"
                onClick={() => setShowIosGuide(false)}
                type="button"
              >
                x
              </button>
            </div>
            <ol className="ios-guide__steps">
              {guideCopy.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="ios-guide__actions">
              <button
                className="button"
                onClick={() => window.open(selected.url, "_blank", "noopener,noreferrer")}
                type="button"
              >
                {guideCopy.open}
              </button>
              <button
                className="ghost-button"
                onClick={() => setShowIosGuide(false)}
                type="button"
              >
                {guideCopy.close}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}
