import type { Locale } from "@/lib/i18n/shared";

export const languageLabels: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  zh: "中文",
  ja: "日本語",
  ko: "한국어"
};

export const languageMenuCopy: Record<
  Locale,
  {
    menuLabel: string;
    systemLabel: string;
  }
> = {
  en: {
    menuLabel: "Language",
    systemLabel: "Follow system"
  },
  de: {
    menuLabel: "Sprache",
    systemLabel: "Systemsprache"
  },
  fr: {
    menuLabel: "Langue",
    systemLabel: "Suivre le système"
  },
  es: {
    menuLabel: "Idioma",
    systemLabel: "Seguir el sistema"
  },
  zh: {
    menuLabel: "语言",
    systemLabel: "跟随系统"
  },
  ja: {
    menuLabel: "言語",
    systemLabel: "システムに合わせる"
  },
  ko: {
    menuLabel: "언어",
    systemLabel: "시스템 설정 따름"
  }
};

export const localizedKeywords: Record<Locale, string[]> = {
  en: [
    "x video downloader",
    "twitter video downloader",
    "download x video online",
    "twitter mp4 downloader",
    "download twitter video from link",
    "save x video mp4"
  ],
  de: [
    "x video downloader",
    "twitter video downloader",
    "twitter video herunterladen",
    "mp4 downloader",
    "x video link herunterladen"
  ],
  fr: [
    "telecharger video x",
    "telecharger video twitter",
    "telecharger mp4 twitter",
    "video x mp4",
    "lien video twitter"
  ],
  es: [
    "descargar video x",
    "descargar video twitter",
    "descargar mp4 twitter",
    "video x mp4",
    "guardar video de x"
  ],
  zh: ["X 视频下载", "Twitter 视频下载", "X 帖子视频下载", "MP4 下载", "公开推文视频下载"],
  ja: ["X 動画 ダウンロード", "Twitter 動画 ダウンロード", "X 投稿 動画", "MP4 ダウンロード", "公開投稿 動画"],
  ko: ["X 동영상 다운로드", "트위터 동영상 다운로드", "X 게시물 동영상", "MP4 다운로드", "공개 게시물 동영상"]
};

export const openGraphLocaleByLocale: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  zh: "zh_CN",
  ja: "ja_JP",
  ko: "ko_KR"
};
