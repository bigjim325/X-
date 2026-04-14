"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { trackAnalyticsEvent } from "@/lib/analytics/mock";
import { getLocalePath } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/shared";
import type { Messages } from "@/lib/i18n/messages";

type UrlSubmitFormProps = {
  initialUrl?: string;
  mode?: "default" | "hero";
  locale: Locale;
  messages: Messages["form"];
};

const formActionCopy: Record<
  Locale,
  {
    paste: string;
    pasting: string;
    clear: string;
    clipboardEmpty: string;
    clipboardUnavailable: string;
  }
> = {
  en: {
    paste: "Paste",
    pasting: "Pasting...",
    clear: "Clear",
    clipboardEmpty: "Your clipboard is empty.",
    clipboardUnavailable: "Clipboard access is blocked. Paste the link manually."
  },
  de: {
    paste: "Einfugen",
    pasting: "Wird eingefugt...",
    clear: "Leeren",
    clipboardEmpty: "Die Zwischenablage ist leer.",
    clipboardUnavailable: "Kein Zugriff auf die Zwischenablage. Fuge den Link manuell ein."
  },
  zh: {
    paste: "粘贴",
    pasting: "粘贴中...",
    clear: "清除",
    clipboardEmpty: "剪贴板为空。",
    clipboardUnavailable: "无法读取剪贴板，请手动粘贴链接。"
  },
  es: {
    paste: "Pegar",
    pasting: "Pegando...",
    clear: "Borrar",
    clipboardEmpty: "El portapapeles esta vacio.",
    clipboardUnavailable: "No se puede acceder al portapapeles. Pega el enlace manualmente."
  },
  ko: {
    paste: "붙여넣기",
    pasting: "붙여넣는 중...",
    clear: "지우기",
    clipboardEmpty: "클립보드가 비어 있습니다.",
    clipboardUnavailable: "클립보드에 접근할 수 없습니다. 링크를 직접 붙여넣어 주세요."
  },
  fr: {
    paste: "Coller",
    pasting: "Collage...",
    clear: "Effacer",
    clipboardEmpty: "Le presse-papiers est vide.",
    clipboardUnavailable: "Acces au presse-papiers impossible. Collez le lien manuellement."
  },
  ja: {
    paste: "貼り付け",
    pasting: "貼り付け中...",
    clear: "クリア",
    clipboardEmpty: "クリップボードが空です。",
    clipboardUnavailable: "クリップボードにアクセスできません。URLを手動で貼り付けてください。"
  }
};

export function UrlSubmitForm({
  initialUrl = "",
  mode = "default",
  locale,
  messages
}: UrlSubmitFormProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(initialUrl);
  const [localError, setLocalError] = useState("");
  const [isPasting, setIsPasting] = useState(false);
  const [isPending, startTransition] = useTransition();
  const heroMode = mode === "hero";
  const actionCopy = formActionCopy[locale];
  const inputId = heroMode ? "hero-post-url" : "post-url";

  useEffect(() => {
    setUrl(initialUrl);
  }, [initialUrl]);

  function submitUrl(nextUrl: string) {
    trackAnalyticsEvent("parse_submit", {
      locale,
      mode,
      hasInitialUrl: Boolean(initialUrl),
      urlLength: nextUrl.length
    });

    startTransition(() => {
      router.push(`${getLocalePath(locale, "/parse")}?url=${encodeURIComponent(nextUrl)}`);
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextUrl = url.trim();

    if (!nextUrl) {
      setLocalError(messages.emptyUrl);
      return;
    }

    setLocalError("");
    submitUrl(nextUrl);
  }

  async function handlePaste() {
    if (isPasting) {
      return;
    }

    if (!window.isSecureContext || !navigator.clipboard?.readText) {
      setLocalError(actionCopy.clipboardUnavailable);
      inputRef.current?.focus();
      return;
    }

    setIsPasting(true);

    try {
      const nextUrl = (await navigator.clipboard.readText()).trim();

      if (!nextUrl) {
        setLocalError(actionCopy.clipboardEmpty);
        inputRef.current?.focus();
        return;
      }

      setUrl(nextUrl);
      setLocalError("");
      inputRef.current?.focus();
    } catch {
      setLocalError(actionCopy.clipboardUnavailable);
      inputRef.current?.focus();
    } finally {
      setIsPasting(false);
    }
  }

  function handleClear() {
    setUrl("");
    setLocalError("");
    inputRef.current?.focus();
  }

  const resultPath = `${getLocalePath(locale, "/parse")}?url=...`;
  const hasUrl = url.trim().length > 0;

  return (
    <form
      className={`form-shell${heroMode ? " form-shell--hero" : ""}`}
      data-track-form={heroMode ? "hero-parse-submit" : "parse-submit"}
      onSubmit={handleSubmit}
    >
      <div className={`form-row${heroMode ? " form-row--hero" : ""}`}>
        <label className="form-field" htmlFor={inputId}>
          <span className={`meta-copy${heroMode ? " sr-only" : ""}`}>{messages.label}</span>
          <input
            autoComplete="off"
            className={`input mono${heroMode ? " input--hero" : ""}`}
            id={inputId}
            inputMode="url"
            name="url"
            onChange={(event) => {
              setUrl(event.target.value);
              if (localError) {
                setLocalError("");
              }
            }}
            onPaste={(event) => {
              const pasted = event.clipboardData.getData("text").trim();

              if (!pasted) {
                return;
              }

              window.setTimeout(() => {
                setUrl(pasted);
                if (localError) {
                  setLocalError("");
                }
              }, 0);
            }}
            placeholder={
              heroMode ? messages.placeholderHero : messages.placeholderDefault
            }
            ref={inputRef}
            spellCheck={false}
            type="url"
            value={url}
          />
        </label>
        <div className={`form-actions${heroMode ? " form-actions--hero" : ""}`}>
          <button
            className="ghost-button form-utility-button"
            data-track-click="paste-link"
            disabled={isPending || isPasting}
            onClick={handlePaste}
            type="button"
          >
            {isPasting ? actionCopy.pasting : actionCopy.paste}
          </button>
          <button
            className="ghost-button form-utility-button"
            data-track-click="clear-link"
            disabled={!hasUrl || isPending || isPasting}
            onClick={handleClear}
            type="button"
          >
            {actionCopy.clear}
          </button>
          <button
            className={`button${heroMode ? " button--hero" : ""}`}
            data-track-click={heroMode ? "hero-parse-submit" : "parse-submit"}
            disabled={isPending}
            type="submit"
          >
            {isPending ? messages.parsing : heroMode ? messages.parseNow : messages.parse}
          </button>
        </div>
      </div>
      <div className={`helper-row${heroMode ? " helper-row--hero" : ""}`}>
        <span className="meta-copy">
          {heroMode ? (
            messages.supportsPublicOnly
          ) : (
            <>
              {messages.resultPath} <span className="mono">{resultPath}</span>
            </>
          )}
        </span>
        <span aria-live="polite" className="inline-error">
          {localError}
        </span>
      </div>
    </form>
  );
}
