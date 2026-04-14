import type { Locale } from "@/lib/i18n/shared";

export type Messages = {
  layout: {
    navLabel: string;
    workflow: string;
    faq: string;
    parse: string;
    publicOnly: string;
    directLinks: string;
    footerPrimary: string;
    footerSecondary: string;
  };
  form: {
    label: string;
    placeholderDefault: string;
    placeholderHero: string;
    parse: string;
    parseNow: string;
    parsing: string;
    resultPath: string;
    supportsPublicOnly: string;
    emptyUrl: string;
  };
  home: {
    metadataTitle: string;
    metadataDescription: string;
    ogTitle: string;
    ogDescription: string;
    eyebrow: string;
    title: string;
    lead: string;
    disclaimer: string;
    exampleTitle: string;
    exampleOpen: string;
    howItWorksTag: string;
    howItWorksTitle: string;
    howItWorksCopy: string;
    steps: Array<{ title: string; body: string }>;
    speedTag: string;
    speedTitle: string;
    speedBodyA: string;
    speedBodyB: string;
    outputTag: string;
    outputTitle: string;
    outputBody: string;
    accessTag: string;
    accessTitle: string;
    accessBody: string;
    overviewTag: string;
    overviewTitle: string;
    overviewBodyA: string;
    overviewBodyB: string;
    faqTag: string;
    faqTitle: string;
    faqLead: string;
    faqs: Array<{ question: string; answer: string }>;
  };
  parsePage: {
    metadataTitle: string;
    metadataDescription: string;
    parsedDescription: string;
    parseResultSuffix: string;
    backHome: string;
    emptyKicker: string;
    emptyTitle: string;
    emptyLead: string;
    errorTitle: string;
    acceptedFormats: string;
    errorHandled: string;
    tryAnother: string;
  };
  parseResult: {
    parseComplete: string;
    viewOriginalPost: string;
    mediaGroups: string;
    mp4Variants: string;
    video: string;
    choosePreset: string;
    selectQuality: string;
    directHint: string;
    download: string;
    copyDirectUrl: string;
    copiedLink: string;
    copyFailed: string;
    unknownSize: string;
    untitledPost: string;
  };
  errors: Record<
    | "invalid_url"
    | "unsupported_domain"
    | "invalid_post_url"
    | "parse_failed"
    | "no_video"
    | "protected_or_unavailable"
    | "upstream_timeout"
    | "unknown",
    string
  >;
};

export const messages: Record<Locale, Messages> = {
  en: {
    layout: {
      navLabel: "Main navigation",
      workflow: "How It Works",
      faq: "FAQ",
      parse: "Paste Link",
      publicOnly: "Public posts only",
      directLinks: "Direct media links",
      footerPrimary: "This site extracts publicly available media links from X/Twitter posts.",
      footerSecondary: "Use it only for content you are allowed to access and download."
    },
    form: {
      label: "Public X/Twitter post URL",
      placeholderDefault: "https://x.com/username/status/1234567890123456789",
      placeholderHero: "Paste a public X or Twitter post link",
      parse: "View options",
      parseNow: "Get video",
      parsing: "Checking...",
      resultPath: "Result page:",
      supportsPublicOnly: "Public post links only.",
      emptyUrl: "Paste a public X or Twitter post URL first."
    },
    home: {
      metadataTitle: "X Video Downloader for Public Posts",
      metadataDescription:
        "Paste a public X or Twitter post URL to get direct MP4 download links, video previews, and file sizes in one place.",
      ogTitle: "X Video Downloader for Public Posts",
      ogDescription: "Download Twitter and X videos from public posts with clear MP4 options and direct links.",
      eyebrow: "Download Twitter and X videos",
      title: "X Video Downloader for Public Posts",
      lead: "Paste a post URL to get clear MP4 options, preview the video, and open the original media link directly.",
      disclaimer: "Fast, direct, and built for public posts only. No login, no video hosting, and no download proxy.",
      exampleTitle: "Example link",
      exampleOpen: "Try it",
      howItWorksTag: "How It Works",
      howItWorksTitle: "Three quick steps",
      howItWorksCopy:
        "Paste a public post URL and we will list the available MP4 versions without proxying the download through this site.",
      steps: [
        {
          title: "Paste a public URL",
          body: "Supports public `x.com` and `twitter.com` post links, including common status URL formats."
        },
        {
          title: "Fetch available MP4 versions",
          body: "We look up the available files, group them by media item, and sort them by quality."
        },
        {
          title: "Preview before downloading",
          body: "Review the preview, file size, and bitrate before opening the original media file."
        },
        {
          title: "Download from the original source",
          body: "The site shows direct media links. The video file is not streamed through this server."
        }
      ],
      speedTag: "Why it feels fast",
      speedTitle: "Fast, direct, and lightweight",
      speedBodyA: "The site only requests public metadata, media variants, and lightweight file-size headers.",
      speedBodyB: "No video relay, no browser automation, and no transcoding in the middle.",
      outputTag: "What you get",
      outputTitle: "Clear download options",
      outputBody: "Each result shows quality, bitrate, file size, preview, and a direct media link.",
      accessTag: "Availability",
      accessTitle: "Public posts only",
      accessBody: "Posts without video, deleted posts, protected posts, and unavailable posts return a clear message.",
      overviewTag: "About this tool",
      overviewTitle: "What this site does",
      overviewBodyA: "It parses public X/Twitter posts and lists the available MP4 download options in one place.",
      overviewBodyB: "When you click download, your browser opens the original media file. This site does not host it.",
      faqTag: "FAQ",
      faqTitle: "Common questions",
      faqLead: "Everything most users want to know before downloading.",
      faqs: [
        {
          question: "Which links work?",
          answer: "Public `x.com` and `twitter.com` post URLs are supported, including common `i/status` formats."
        },
        {
          question: "Does this site host or re-upload the video?",
          answer: "No. It only extracts the available media links and opens the original file in your browser."
        },
        {
          question: "How do I download Twitter video in the quality I want?",
          answer: "If a post exposes multiple MP4 versions, you can compare quality and file size before opening the one you want."
        },
        {
          question: "Why can file size be unavailable?",
          answer: "Some media endpoints do not return `Content-Length` for lightweight requests, so size may be unknown."
        }
      ]
    },
    parsePage: {
      metadataTitle: "X Video Downloader",
      metadataDescription: "Paste a public X or Twitter post URL to view direct MP4 download options.",
      parsedDescription: "Available MP4 download options for {url}.",
      parseResultSuffix: "Download options",
      backHome: "Back home",
      emptyKicker: "Parse a public post",
      emptyTitle: "Paste a public X or Twitter post URL",
      emptyLead: "We'll show the available MP4 versions, preview, file size, and direct media links.",
      errorTitle: "We couldn't parse this link",
      acceptedFormats: "Use a public `x.com` or `twitter.com` post URL.",
      errorHandled: "Checked on the server",
      tryAnother: "Retry with another link"
    },
    parseResult: {
      parseComplete: "Links ready",
      viewOriginalPost: "Open original post",
      mediaGroups: "media items",
      mp4Variants: "MP4 options",
      video: "Video",
      choosePreset: "Choose a quality and open the original media file.",
      selectQuality: "Quality",
      directHint: "Download opens the original media URL.",
      download: "Download",
      copyDirectUrl: "Copy link",
      copiedLink: "Link copied",
      copyFailed: "Couldn't copy",
      unknownSize: "Size unavailable",
      untitledPost: "X post {id}"
    },
    errors: {
      invalid_url: "That does not look like a valid URL.",
      unsupported_domain: "Only public `x.com` and `twitter.com` post URLs are supported.",
      invalid_post_url: "The link must point to a specific X or Twitter post.",
      parse_failed: "We couldn't get video details from the upstream source for this post.",
      no_video: "This post does not include a downloadable MP4 video.",
      protected_or_unavailable: "This post is protected, deleted, unavailable, or not publicly accessible.",
      upstream_timeout: "The upstream source took too long to respond. Please try again in a moment.",
      unknown: "An unexpected error occurred while reading this post."
    }
  },
  de: {
    layout: {
      navLabel: "Hauptnavigation",
      workflow: "So funktioniert es",
      faq: "FAQ",
      parse: "Link einfügen",
      publicOnly: "Nur öffentliche Beiträge",
      directLinks: "Direkte Medienlinks",
      footerPrimary: "Diese Website extrahiert nur öffentlich verfügbare Medienlinks aus X/Twitter-Beiträgen.",
      footerSecondary: "Bitte nutze sie nur für Inhalte, auf die du zugreifen und die du herunterladen darfst."
    },
    form: {
      label: "Öffentliche X/Twitter-Beitrags-URL",
      placeholderDefault: "https://x.com/username/status/1234567890123456789",
      placeholderHero: "Füge einen öffentlichen X- oder Twitter-Beitragslink ein",
      parse: "Optionen anzeigen",
      parseNow: "Video laden",
      parsing: "Wird geprüft...",
      resultPath: "Ergebnisseite:",
      supportsPublicOnly: "Nur Links zu öffentlichen Beiträgen.",
      emptyUrl: "Füge zuerst eine öffentliche X- oder Twitter-Beitrags-URL ein."
    },
    home: {
      metadataTitle: "X Video Downloader für öffentliche Beiträge",
      metadataDescription:
        "Füge eine öffentliche X- oder Twitter-Beitrags-URL ein, um MP4-Downloadlinks, Dateigrößen und eine Videovorschau zu sehen.",
      ogTitle: "X Video Downloader für öffentliche Beiträge",
      ogDescription: "Direkte MP4-Downloadoptionen für öffentliche Video-Beiträge auf X und Twitter.",
      eyebrow: "X / Twitter Video Downloader",
      title: "X Video Downloader für öffentliche Beiträge",
      lead: "Füge einen Beitragslink ein, vergleiche MP4-Versionen und öffne die originale Mediendatei direkt.",
      disclaimer: "Schnell, direkt und nur für öffentliche Beiträge. Kein Login, kein Video-Hosting und kein Download-Proxy.",
      exampleTitle: "Beispiellink",
      exampleOpen: "Ausprobieren",
      howItWorksTag: "So funktioniert es",
      howItWorksTitle: "In drei schnellen Schritten",
      howItWorksCopy:
        "Füge einen öffentlichen Beitragslink ein und wir zeigen die verfügbaren MP4-Versionen, ohne den Download über diese Seite weiterzuleiten.",
      steps: [
        {
          title: "Öffentlichen Link einfügen",
          body: "Unterstützt öffentliche `x.com`- und `twitter.com`-Beitragslinks, inklusive gängiger Status-Formate."
        },
        {
          title: "Verfügbare MP4-Versionen finden",
          body: "Die verfügbaren Dateien werden gesammelt, pro Medium gruppiert und nach Qualität sortiert."
        },
        {
          title: "Vor dem Download prüfen",
          body: "Sieh dir Vorschau, Bitrate und Dateigröße an, bevor du die originale Datei öffnest."
        },
        {
          title: "Direkt von der Quelle öffnen",
          body: "Die Seite zeigt nur direkte Medienlinks. Die Videodatei läuft nicht über diesen Server."
        }
      ],
      speedTag: "Warum es schnell wirkt",
      speedTitle: "Schnell, direkt und leichtgewichtig",
      speedBodyA: "Die Website ruft nur öffentliche Metadaten, Medienvarianten und leichte Header für die Dateigröße ab.",
      speedBodyB: "Kein Video-Proxy, keine Browser-Automatisierung und keine Transkodierung.",
      outputTag: "Was du bekommst",
      outputTitle: "Klare Downloadoptionen",
      outputBody: "Jedes Ergebnis zeigt Qualität, Bitrate, Dateigröße, Vorschau und einen direkten Medienlink.",
      accessTag: "Verfügbarkeit",
      accessTitle: "Nur öffentliche Beiträge",
      accessBody: "Beiträge ohne Video, gelöschte Beiträge, geschützte Beiträge oder nicht verfügbare Beiträge liefern eine klare Meldung.",
      overviewTag: "Über das Tool",
      overviewTitle: "Was diese Seite macht",
      overviewBodyA: "Sie analysiert öffentliche X/Twitter-Beiträge und listet verfügbare MP4-Downloadoptionen an einem Ort auf.",
      overviewBodyB: "Wenn du auf Download klickst, öffnet dein Browser die originale Mediendatei direkt. Diese Seite hostet sie nicht.",
      faqTag: "FAQ",
      faqTitle: "Häufige Fragen",
      faqLead: "Das Wichtigste vor dem ersten Download.",
      faqs: [
        {
          question: "Welche Links funktionieren?",
          answer: "Öffentliche `x.com`- und `twitter.com`-Beitrags-URLs werden unterstützt, einschließlich gängiger `i/status`-Formate."
        },
        {
          question: "Läuft das Video über diese Seite?",
          answer: "Nein. Die Seite extrahiert nur verfügbare Medienlinks und öffnet die originale Datei im Browser."
        },
        {
          question: "Wie lade ich ein Twitter-Video in der gewünschten Qualität herunter?",
          answer: "Wenn mehrere MP4-Versionen verfügbar sind, kannst du Qualität und Dateigröße vergleichen und dann die passende öffnen."
        },
        {
          question: "Warum fehlt manchmal die Dateigröße?",
          answer: "Einige Medienendpunkte liefern bei leichten Anfragen kein `Content-Length`, daher kann die Größe unbekannt bleiben."
        }
      ]
    },
    parsePage: {
      metadataTitle: "X Video Downloader",
      metadataDescription: "Füge eine öffentliche X- oder Twitter-Beitrags-URL ein, um direkte MP4-Downloadoptionen zu sehen.",
      parsedDescription: "Verfügbare MP4-Downloadoptionen für {url}.",
      parseResultSuffix: "Downloadoptionen",
      backHome: "Zur Startseite",
      emptyKicker: "Öffentlichen Beitrag analysieren",
      emptyTitle: "Füge eine öffentliche X- oder Twitter-Beitrags-URL ein",
      emptyLead: "Wir zeigen verfügbare MP4-Versionen, Vorschau, Dateigröße und direkte Medienlinks an.",
      errorTitle: "Dieser Link konnte nicht analysiert werden",
      acceptedFormats: "Verwende eine öffentliche Beitrags-URL von `x.com` oder `twitter.com`.",
      errorHandled: "Auf dem Server geprüft",
      tryAnother: "Mit einem anderen Link erneut versuchen"
    },
    parseResult: {
      parseComplete: "Links bereit",
      viewOriginalPost: "Originalbeitrag öffnen",
      mediaGroups: "Medienelemente",
      mp4Variants: "MP4-Optionen",
      video: "Video",
      choosePreset: "Wähle eine Qualität und öffne die originale Mediendatei.",
      selectQuality: "Qualität",
      directHint: "Download öffnet die originale Medien-URL.",
      download: "Download",
      copyDirectUrl: "Link kopieren",
      copiedLink: "Link kopiert",
      copyFailed: "Kopieren fehlgeschlagen",
      unknownSize: "Größe nicht verfügbar",
      untitledPost: "X-Beitrag {id}"
    },
    errors: {
      invalid_url: "Das sieht nicht wie eine gültige URL aus.",
      unsupported_domain: "Nur öffentliche Beitrags-URLs von `x.com` und `twitter.com` werden unterstützt.",
      invalid_post_url: "Der Link muss auf einen bestimmten X- oder Twitter-Beitrag verweisen.",
      parse_failed: "Die Videodetails dieses Beitrags konnten von der Quelle nicht geladen werden.",
      no_video: "Dieser Beitrag enthält kein herunterladbares MP4-Video.",
      protected_or_unavailable: "Dieser Beitrag ist geschützt, gelöscht, nicht verfügbar oder nicht öffentlich zugänglich.",
      upstream_timeout: "Die Quelle hat zu lange zum Antworten gebraucht. Bitte versuche es gleich noch einmal.",
      unknown: "Beim Laden dieses Beitrags ist ein unerwarteter Fehler aufgetreten."
    }
  },
  zh: {
    layout: {
      navLabel: "主导航",
      workflow: "使用说明",
      faq: "常见问题",
      parse: "粘贴链接",
      publicOnly: "仅支持公开帖子",
      directLinks: "直达原始媒体",
      footerPrimary: "本网站仅帮助解析公开 X/Twitter 帖子中的媒体直链。",
      footerSecondary: "请仅在你有权访问和下载内容的前提下使用。"
    },
    form: {
      label: "公开 X/Twitter 帖子链接",
      placeholderDefault: "https://x.com/username/status/1234567890123456789",
      placeholderHero: "粘贴公开的 X 或 Twitter 帖子链接",
      parse: "查看结果",
      parseNow: "获取视频",
      parsing: "正在解析...",
      resultPath: "结果页地址：",
      supportsPublicOnly: "仅支持公开帖子链接。",
      emptyUrl: "请先粘贴公开的 X 或 Twitter 帖子链接。"
    },
    home: {
      metadataTitle: "X/Twitter 视频下载",
      metadataDescription: "粘贴公开的 X 或 Twitter 帖子链接，查看可用的 MP4 下载链接、文件大小和视频预览。",
      ogTitle: "X/Twitter 视频下载",
      ogDescription: "快速解析公开 X/Twitter 帖子中的视频并获取可下载直链。",
      eyebrow: "X / Twitter 视频下载",
      title: "粘贴帖子链接，直接查看可下载视频",
      lead: "在一个页面里查看可用 MP4 版本、清晰度、文件大小和预览。",
      disclaimer: "仅支持公开帖子。私密、受保护、已删除或需要登录的内容无法解析。",
      exampleTitle: "示例链接",
      exampleOpen: "试一下",
      howItWorksTag: "使用说明",
      howItWorksTitle: "三步完成",
      howItWorksCopy: "粘贴公开帖子链接后，页面会列出可用 MP4 版本，并直接跳转到原始媒体地址。",
      steps: [
        {
          title: "粘贴公开链接",
          body: "支持公开的 `x.com` 和 `twitter.com` 帖子链接，包括常见的状态页格式。"
        },
        {
          title: "解析可用视频版本",
          body: "系统会提取可用 MP4 文件，按媒体分组，并按清晰度排序。"
        },
        {
          title: "先预览再下载",
          body: "下载前可以先查看预览、码率和文件大小，再决定使用哪个版本。"
        },
        {
          title: "从原始来源打开",
          body: "本网站只展示媒体直链，不中转视频文件，也不保存视频内容。"
        }
      ],
      speedTag: "为什么这么快",
      speedTitle: "不转存，不中转",
      speedBodyA: "网站只请求公开元数据、视频版本信息和轻量级的文件大小响应头。",
      speedBodyB: "不代理视频流，不做浏览器自动化，也不进行转码。",
      outputTag: "你会看到",
      outputTitle: "下载选项一目了然",
      outputBody: "每个视频版本都会显示清晰度、码率、大小、预览和直链。",
      accessTag: "适用范围",
      accessTitle: "仅限公开内容",
      accessBody: "无视频、已删除、受保护或不可访问的帖子都会给出明确提示。",
      overviewTag: "关于工具",
      overviewTitle: "这个网站做什么",
      overviewBodyA: "它会解析公开 X/Twitter 帖子里的视频，并列出可下载的 MP4 版本。",
      overviewBodyB: "点击下载后，浏览器会直接打开原始媒体文件，本网站不托管视频。",
      faqTag: "常见问题",
      faqTitle: "常见问题",
      faqLead: "在开始使用前，你大概率会关心这些问题。",
      faqs: [
        {
          question: "支持哪些链接？",
          answer: "支持公开的 `x.com` 和 `twitter.com` 帖子链接，包括常见的 `i/status` 形式。"
        },
        {
          question: "视频会经过这个网站吗？",
          answer: "不会。网站只负责解析并展示可用媒体链接，视频文件仍然来自原始来源。"
        },
        {
          question: "为什么有多个清晰度可选？",
          answer: "部分帖子会提供多个 MP4 版本，你可以根据画质和大小选择更合适的版本。"
        },
        {
          question: "为什么有时看不到文件大小？",
          answer: "部分媒体地址不会在轻量请求中返回 `Content-Length`，因此大小可能显示为未知。"
        }
      ]
    },
    parsePage: {
      metadataTitle: "解析 X/Twitter 视频链接",
      metadataDescription: "粘贴公开的 X 或 Twitter 帖子链接，查看可用的 MP4 下载选项。",
      parsedDescription: "{url} 的可用 MP4 下载选项。",
      parseResultSuffix: "下载选项",
      backHome: "返回首页",
      emptyKicker: "解析公开帖子",
      emptyTitle: "粘贴帖子链接",
      emptyLead: "我们会展示可用视频版本、预览、文件大小和媒体直链。",
      errorTitle: "这个帖子暂时无法解析",
      acceptedFormats: "请输入公开的 `x.com` 或 `twitter.com` 帖子链接。",
      errorHandled: "服务端已校验",
      tryAnother: "换一个链接"
    },
    parseResult: {
      parseComplete: "直链已准备好",
      viewOriginalPost: "打开原帖",
      mediaGroups: "媒体项",
      mp4Variants: "MP4 选项",
      video: "视频",
      choosePreset: "选择一个清晰度，直接打开原始媒体文件。",
      selectQuality: "清晰度",
      directHint: "下载会直接打开原始媒体链接。",
      download: "下载",
      copyDirectUrl: "复制链接",
      copiedLink: "链接已复制",
      copyFailed: "复制失败",
      unknownSize: "大小未知",
      untitledPost: "X 帖子 {id}"
    },
    errors: {
      invalid_url: "输入的内容不是有效链接。",
      unsupported_domain: "仅支持公开的 `x.com` 和 `twitter.com` 帖子链接。",
      invalid_post_url: "链接必须指向具体的 X 或 Twitter 帖子。",
      parse_failed: "暂时无法从上游来源获取这个帖子的可下载视频信息。",
      no_video: "这个帖子里没有可下载的 MP4 视频。",
      protected_or_unavailable: "这个帖子可能受保护、已删除、不可用，或当前无法公开访问。",
      upstream_timeout: "上游响应超时，请稍后再试。",
      unknown: "解析这个帖子时发生了意外错误。"
    }
  },
  es: {
    layout: {
      navLabel: "Navegación principal",
      workflow: "Cómo funciona",
      faq: "FAQ",
      parse: "Pegar enlace",
      publicOnly: "Solo publicaciones públicas",
      directLinks: "Enlaces directos",
      footerPrimary: "Este sitio solo extrae enlaces de medios disponibles públicamente en publicaciones de X/Twitter.",
      footerSecondary: "Úsalo solo con contenido al que tengas derecho de acceder y descargar."
    },
    form: {
      label: "URL pública de una publicación de X/Twitter",
      placeholderDefault: "https://x.com/username/status/1234567890123456789",
      placeholderHero: "Pega una URL pública de X o Twitter",
      parse: "Ver opciones",
      parseNow: "Obtener video",
      parsing: "Analizando...",
      resultPath: "Página de resultados:",
      supportsPublicOnly: "Solo enlaces de publicaciones públicas.",
      emptyUrl: "Primero pega una URL pública de X o Twitter."
    },
    home: {
      metadataTitle: "Descargador de video X/Twitter",
      metadataDescription:
        "Pega una URL pública de X o Twitter para ver enlaces MP4, tamaños de archivo y vista previa del video.",
      ogTitle: "Descargador de video X/Twitter",
      ogDescription: "Opciones MP4 rápidas para publicaciones públicas con video en X y Twitter.",
      eyebrow: "Descargador de video X / Twitter",
      title: "Pega el enlace de la publicación y obtén el video",
      lead: "Compara versiones MP4, calidad, tamaño y vista previa en una sola página.",
      disclaimer:
        "Funciona solo con publicaciones públicas. No procesa contenido privado, protegido, eliminado o con inicio de sesión.",
      exampleTitle: "Enlace de ejemplo",
      exampleOpen: "Probar",
      howItWorksTag: "Cómo funciona",
      howItWorksTitle: "Tres pasos rápidos",
      howItWorksCopy:
        "Pega una URL pública y mostraremos las versiones MP4 disponibles sin pasar la descarga por este sitio.",
      steps: [
        {
          title: "Pega una URL pública",
          body: "Acepta enlaces públicos de `x.com` y `twitter.com`, incluidas las rutas de estado más comunes."
        },
        {
          title: "Busca las versiones MP4",
          body: "El sistema reúne los archivos disponibles, los agrupa por medio y los ordena por calidad."
        },
        {
          title: "Revisa antes de descargar",
          body: "Puedes comprobar la vista previa, el bitrate y el tamaño antes de abrir el archivo original."
        },
        {
          title: "Abre el archivo original",
          body: "Mostramos enlaces directos al medio. El video no se transmite a través de este servidor."
        }
      ],
      speedTag: "Por qué va rápido",
      speedTitle: "Sin proxy y sin pasos extra",
      speedBodyA: "El sitio solo consulta metadatos públicos, variantes de video y encabezados ligeros para el tamaño.",
      speedBodyB: "No hay retransmisión de video, automatización del navegador ni transcodificación.",
      outputTag: "Qué obtienes",
      outputTitle: "Opciones claras de descarga",
      outputBody: "Cada resultado muestra calidad, bitrate, tamaño, vista previa y enlace directo.",
      accessTag: "Disponibilidad",
      accessTitle: "Solo publicaciones públicas",
      accessBody: "Las publicaciones sin video, eliminadas, protegidas o no disponibles muestran un mensaje claro.",
      overviewTag: "Sobre la herramienta",
      overviewTitle: "Qué hace este sitio",
      overviewBodyA: "Analiza publicaciones públicas de X/Twitter y reúne en una sola página las opciones MP4 disponibles.",
      overviewBodyB: "Al pulsar descargar, tu navegador abre el archivo original. Este sitio no lo aloja.",
      faqTag: "FAQ",
      faqTitle: "Preguntas frecuentes",
      faqLead: "Lo básico que conviene saber antes de pegar un enlace.",
      faqs: [
        {
          question: "¿Qué enlaces funcionan?",
          answer: "Se admiten URLs públicas de `x.com` y `twitter.com`, incluidas las formas habituales de `i/status`."
        },
        {
          question: "¿El video pasa por este sitio?",
          answer: "No. El sitio solo extrae los enlaces disponibles y abre el archivo original en tu navegador."
        },
        {
          question: "¿Por qué hay varias calidades?",
          answer: "Algunas publicaciones ofrecen más de una versión MP4 para que elijas la que mejor te convenga."
        },
        {
          question: "¿Por qué a veces no aparece el tamaño?",
          answer: "Algunos endpoints no devuelven `Content-Length` en solicitudes ligeras, así que el tamaño puede faltar."
        }
      ]
    },
    parsePage: {
      metadataTitle: "Analizar un enlace de video de X/Twitter",
      metadataDescription: "Pega una URL pública de X o Twitter para ver las opciones MP4 disponibles.",
      parsedDescription: "Opciones MP4 disponibles para {url}.",
      parseResultSuffix: "Opciones de descarga",
      backHome: "Volver al inicio",
      emptyKicker: "Analiza una publicación pública",
      emptyTitle: "Pega la URL de una publicación",
      emptyLead: "Mostraremos las versiones de video, la vista previa, el tamaño y los enlaces directos al medio.",
      errorTitle: "No pudimos leer esta publicación",
      acceptedFormats: "Usa una URL pública de publicación en `x.com` o `twitter.com`.",
      errorHandled: "Comprobado en el servidor",
      tryAnother: "Probar otro enlace"
    },
    parseResult: {
      parseComplete: "Enlaces listos",
      viewOriginalPost: "Abrir publicación original",
      mediaGroups: "elementos",
      mp4Variants: "opciones MP4",
      video: "Video",
      choosePreset: "Elige una calidad y abre el archivo de origen.",
      selectQuality: "Calidad",
      directHint: "La descarga abre la URL original del medio.",
      download: "Descargar",
      copyDirectUrl: "Copiar enlace",
      copiedLink: "Enlace copiado",
      copyFailed: "No se pudo copiar",
      unknownSize: "Tamaño no disponible",
      untitledPost: "Publicación de X {id}"
    },
    errors: {
      invalid_url: "El valor introducido no parece una URL válida.",
      unsupported_domain: "Solo se admiten URLs públicas de publicaciones de `x.com` y `twitter.com`.",
      invalid_post_url: "El enlace debe apuntar a una publicación concreta de X o Twitter.",
      parse_failed: "No pudimos obtener los detalles del video desde la fuente original de esta publicación.",
      no_video: "Esta publicación no incluye un video MP4 descargable.",
      protected_or_unavailable: "La publicación está protegida, eliminada, no está disponible o no es pública.",
      upstream_timeout: "La fuente original tardó demasiado en responder. Inténtalo de nuevo en un momento.",
      unknown: "Se produjo un error inesperado al leer esta publicación."
    }
  },
  ko: {
    layout: {
      navLabel: "기본 탐색",
      workflow: "이용 방법",
      faq: "FAQ",
      parse: "링크 붙여넣기",
      publicOnly: "공개 게시물만 지원",
      directLinks: "원본 미디어 링크",
      footerPrimary: "이 사이트는 공개된 X/Twitter 게시물의 미디어 링크만 추출합니다.",
      footerSecondary: "접근 및 다운로드 권한이 있는 콘텐츠에만 사용하세요."
    },
    form: {
      label: "공개 X/Twitter 게시물 링크",
      placeholderDefault: "https://x.com/username/status/1234567890123456789",
      placeholderHero: "공개 X 또는 Twitter 게시물 링크를 붙여넣으세요",
      parse: "결과 보기",
      parseNow: "영상 찾기",
      parsing: "분석 중...",
      resultPath: "결과 페이지:",
      supportsPublicOnly: "공개 게시물 링크만 지원합니다.",
      emptyUrl: "먼저 공개 X 또는 Twitter 게시물 링크를 붙여넣으세요."
    },
    home: {
      metadataTitle: "X/Twitter 동영상 다운로드",
      metadataDescription: "공개 X 또는 Twitter 게시물 링크를 붙여넣어 MP4 다운로드 링크, 파일 크기, 미리보기를 확인하세요.",
      ogTitle: "X/Twitter 동영상 다운로드",
      ogDescription: "공개 X/Twitter 동영상 게시물의 MP4 링크를 빠르게 확인하세요.",
      eyebrow: "X / Twitter 동영상 다운로드",
      title: "게시물 링크를 붙여넣고 바로 영상을 확인하세요",
      lead: "가능한 MP4 버전, 화질, 파일 크기, 미리보기를 한 화면에서 볼 수 있습니다.",
      disclaimer: "공개 게시물만 지원합니다. 비공개, 보호됨, 삭제됨, 로그인 필요 콘텐츠는 처리할 수 없습니다.",
      exampleTitle: "예시 링크",
      exampleOpen: "시험해보기",
      howItWorksTag: "이용 방법",
      howItWorksTitle: "세 단계면 충분합니다",
      howItWorksCopy: "공개 게시물 링크를 붙여넣으면 다운로드를 중계하지 않고 사용 가능한 MP4 버전을 정리해 보여줍니다.",
      steps: [
        {
          title: "공개 링크 붙여넣기",
          body: "일반적인 상태 URL 형식을 포함한 공개 `x.com`, `twitter.com` 게시물 링크를 지원합니다."
        },
        {
          title: "사용 가능한 MP4 찾기",
          body: "시스템이 미디어별로 파일을 묶고 화질 순으로 정렬해 보여줍니다."
        },
        {
          title: "미리 보고 선택하기",
          body: "원본 파일을 열기 전에 미리보기, 비트레이트, 파일 크기를 확인할 수 있습니다."
        },
        {
          title: "원본 파일 직접 열기",
          body: "이 사이트는 직접 링크만 제공합니다. 영상 파일은 이 서버를 거치지 않습니다."
        }
      ],
      speedTag: "왜 빠른가요",
      speedTitle: "프록시 없이 바로 확인",
      speedBodyA: "이 사이트는 공개 메타데이터, 영상 버전 정보, 가벼운 파일 크기 헤더만 확인합니다.",
      speedBodyB: "영상 중계도 없고, 브라우저 자동화나 트랜스코딩도 하지 않습니다.",
      outputTag: "무엇을 볼 수 있나요",
      outputTitle: "다운로드 옵션을 한눈에",
      outputBody: "각 결과에 화질, 비트레이트, 파일 크기, 미리보기, 직접 링크가 함께 표시됩니다.",
      accessTag: "지원 범위",
      accessTitle: "공개 게시물 전용",
      accessBody: "영상이 없거나, 삭제되었거나, 보호되었거나, 접근할 수 없는 게시물은 명확한 안내를 보여줍니다.",
      overviewTag: "도구 소개",
      overviewTitle: "이 사이트가 하는 일",
      overviewBodyA: "공개 X/Twitter 게시물을 분석해 사용 가능한 MP4 다운로드 옵션을 한곳에 모아 보여줍니다.",
      overviewBodyB: "다운로드를 누르면 브라우저가 원본 미디어 파일을 직접 엽니다. 이 사이트는 영상을 저장하지 않습니다.",
      faqTag: "FAQ",
      faqTitle: "자주 묻는 질문",
      faqLead: "링크를 붙여넣기 전에 알아두면 좋은 내용입니다.",
      faqs: [
        {
          question: "어떤 링크를 지원하나요?",
          answer: "공개 `x.com`, `twitter.com` 게시물 URL과 일반적인 `i/status` 형식을 지원합니다."
        },
        {
          question: "영상이 이 사이트를 거치나요?",
          answer: "아니요. 사용 가능한 미디어 링크만 추출해 주며, 원본 파일은 브라우저에서 직접 열립니다."
        },
        {
          question: "왜 화질이 여러 개 보이나요?",
          answer: "일부 게시물은 여러 MP4 버전을 제공하므로 원하는 화질과 용량을 선택할 수 있습니다."
        },
        {
          question: "파일 크기가 안 보일 때는 왜 그런가요?",
          answer: "일부 미디어 주소는 가벼운 요청에 `Content-Length`를 반환하지 않아 크기를 알 수 없을 수 있습니다."
        }
      ]
    },
    parsePage: {
      metadataTitle: "X/Twitter 영상 링크 분석",
      metadataDescription: "공개 X 또는 Twitter 게시물 링크를 붙여넣어 사용 가능한 MP4 옵션을 확인하세요.",
      parsedDescription: "{url}에서 확인된 MP4 옵션입니다.",
      parseResultSuffix: "다운로드 옵션",
      backHome: "홈으로 돌아가기",
      emptyKicker: "공개 게시물 분석",
      emptyTitle: "게시물 링크를 붙여넣으세요",
      emptyLead: "사용 가능한 영상 버전, 미리보기, 파일 크기, 직접 링크를 보여드립니다.",
      errorTitle: "이 게시물을 읽을 수 없습니다",
      acceptedFormats: "`x.com` 또는 `twitter.com`의 공개 게시물 링크를 사용하세요.",
      errorHandled: "서버에서 확인됨",
      tryAnother: "다른 링크 시도"
    },
    parseResult: {
      parseComplete: "링크 준비 완료",
      viewOriginalPost: "원본 게시물 열기",
      mediaGroups: "미디어 항목",
      mp4Variants: "MP4 옵션",
      video: "영상",
      choosePreset: "화질을 선택하고 원본 미디어 파일을 직접 여세요.",
      selectQuality: "화질",
      directHint: "다운로드를 누르면 원본 미디어 URL이 열립니다.",
      download: "다운로드",
      copyDirectUrl: "링크 복사",
      copiedLink: "링크가 복사되었습니다",
      copyFailed: "복사하지 못했습니다",
      unknownSize: "크기 정보 없음",
      untitledPost: "X 게시물 {id}"
    },
    errors: {
      invalid_url: "올바른 URL 형식이 아닙니다.",
      unsupported_domain: "공개 `x.com`, `twitter.com` 게시물 링크만 지원합니다.",
      invalid_post_url: "링크는 특정 X 또는 Twitter 게시물을 가리켜야 합니다.",
      parse_failed: "이 게시물의 영상 정보를 원본 서비스에서 가져오지 못했습니다.",
      no_video: "이 게시물에는 다운로드 가능한 MP4 영상이 없습니다.",
      protected_or_unavailable: "이 게시물은 보호됨, 삭제됨, 비공개이거나 현재 접근할 수 없습니다.",
      upstream_timeout: "원본 서비스 응답이 너무 오래 걸렸습니다. 잠시 후 다시 시도해 주세요.",
      unknown: "이 게시물을 읽는 중 예상치 못한 오류가 발생했습니다."
    }
  },
  fr: {
    layout: {
      navLabel: "Navigation principale",
      workflow: "Comment ça marche",
      faq: "FAQ",
      parse: "Coller un lien",
      publicOnly: "Publications publiques uniquement",
      directLinks: "Liens directs",
      footerPrimary: "Ce site extrait uniquement des liens media accessibles publiquement depuis des publications X/Twitter.",
      footerSecondary: "Utilisez-le seulement pour du contenu auquel vous avez le droit d'accéder et de télécharger."
    },
    form: {
      label: "URL publique d'une publication X/Twitter",
      placeholderDefault: "https://x.com/username/status/1234567890123456789",
      placeholderHero: "Collez une URL publique X ou Twitter",
      parse: "Voir les options",
      parseNow: "Obtenir la vidéo",
      parsing: "Analyse en cours...",
      resultPath: "Page de résultat :",
      supportsPublicOnly: "Liens de publications publiques uniquement.",
      emptyUrl: "Collez d'abord une URL publique X ou Twitter."
    },
    home: {
      metadataTitle: "Téléchargeur vidéo X/Twitter",
      metadataDescription:
        "Collez une URL publique X ou Twitter pour voir les liens MP4 disponibles, la taille du fichier et l'aperçu vidéo.",
      ogTitle: "Téléchargeur vidéo X/Twitter",
      ogDescription: "Options MP4 rapides pour les publications vidéo publiques sur X et Twitter.",
      eyebrow: "Téléchargeur vidéo X / Twitter",
      title: "Collez le lien de la publication et récupérez la vidéo",
      lead: "Comparez les versions MP4, la qualité, la taille et l'aperçu sur une seule page.",
      disclaimer: "Fonctionne uniquement avec les publications publiques. Le contenu privé, protégé, supprimé ou réservé à la connexion n'est pas pris en charge.",
      exampleTitle: "Lien d'exemple",
      exampleOpen: "Essayer",
      howItWorksTag: "Comment ça marche",
      howItWorksTitle: "Trois étapes rapides",
      howItWorksCopy:
        "Collez une URL publique et nous affichons les versions MP4 disponibles sans faire transiter le téléchargement par ce site.",
      steps: [
        {
          title: "Collez une URL publique",
          body: "Fonctionne avec les liens publics `x.com` et `twitter.com`, y compris les formats de statut les plus courants."
        },
        {
          title: "Repérez les versions MP4",
          body: "Le service regroupe les fichiers par media puis les trie par qualité."
        },
        {
          title: "Vérifiez avant de télécharger",
          body: "Consultez l'aperçu, le débit et la taille du fichier avant d'ouvrir la source originale."
        },
        {
          title: "Ouvrez le fichier original",
          body: "Le site affiche des liens directs. La vidéo n'est pas relayée par ce serveur."
        }
      ],
      speedTag: "Pourquoi c'est rapide",
      speedTitle: "Pas de proxy, pas d'étape inutile",
      speedBodyA: "Le site ne demande que les métadonnées publiques, les variantes vidéo et des en-têtes légers pour la taille.",
      speedBodyB: "Aucun relais vidéo, aucune automatisation du navigateur et aucun transcodage.",
      outputTag: "Ce que vous obtenez",
      outputTitle: "Des options de téléchargement claires",
      outputBody: "Chaque résultat affiche qualité, débit, taille, aperçu et lien direct.",
      accessTag: "Disponibilité",
      accessTitle: "Public uniquement",
      accessBody: "Les publications sans vidéo, supprimées, protégées ou indisponibles renvoient un message clair.",
      overviewTag: "À propos de l'outil",
      overviewTitle: "Ce que fait ce site",
      overviewBodyA: "Il analyse les publications publiques X/Twitter et rassemble les options MP4 disponibles sur une seule page.",
      overviewBodyB: "Quand vous cliquez sur télécharger, votre navigateur ouvre le fichier original. Ce site ne l'héberge pas.",
      faqTag: "FAQ",
      faqTitle: "Questions fréquentes",
      faqLead: "L'essentiel à savoir avant de coller un lien.",
      faqs: [
        {
          question: "Quels liens fonctionnent ?",
          answer: "Les URLs publiques de `x.com` et `twitter.com` sont prises en charge, y compris les formats `i/status`."
        },
        {
          question: "La vidéo passe-t-elle par ce site ?",
          answer: "Non. Le site extrait simplement les liens disponibles et ouvre le fichier original dans votre navigateur."
        },
        {
          question: "Pourquoi plusieurs qualités sont-elles proposées ?",
          answer: "Certaines publications exposent plusieurs versions MP4 afin que vous puissiez choisir celle qui vous convient."
        },
        {
          question: "Pourquoi la taille peut-elle manquer ?",
          answer: "Certains endpoints ne renvoient pas `Content-Length` sur les requêtes légères, donc la taille peut être inconnue."
        }
      ]
    },
    parsePage: {
      metadataTitle: "Analyser un lien vidéo X/Twitter",
      metadataDescription: "Collez une URL publique X ou Twitter pour voir les options MP4 disponibles.",
      parsedDescription: "Options MP4 disponibles pour {url}.",
      parseResultSuffix: "Options de téléchargement",
      backHome: "Retour à l'accueil",
      emptyKicker: "Analyser une publication publique",
      emptyTitle: "Collez l'URL d'une publication",
      emptyLead: "Nous afficherons les versions vidéo disponibles, l'aperçu, la taille du fichier et les liens directs.",
      errorTitle: "Nous n'avons pas pu lire cette publication",
      acceptedFormats: "Utilisez une URL publique de publication `x.com` ou `twitter.com`.",
      errorHandled: "Vérifié côté serveur",
      tryAnother: "Essayer un autre lien"
    },
    parseResult: {
      parseComplete: "Liens prêts",
      viewOriginalPost: "Ouvrir la publication",
      mediaGroups: "éléments",
      mp4Variants: "options MP4",
      video: "Vidéo",
      choosePreset: "Choisissez une qualité puis ouvrez le fichier media d'origine.",
      selectQuality: "Qualité",
      directHint: "Le téléchargement ouvre l'URL media d'origine.",
      download: "Télécharger",
      copyDirectUrl: "Copier le lien",
      copiedLink: "Lien copié",
      copyFailed: "Copie impossible",
      unknownSize: "Taille indisponible",
      untitledPost: "Publication X {id}"
    },
    errors: {
      invalid_url: "La valeur saisie ne ressemble pas à une URL valide.",
      unsupported_domain: "Seules les URLs publiques de publications `x.com` et `twitter.com` sont prises en charge.",
      invalid_post_url: "Le lien doit pointer vers une publication X ou Twitter précise.",
      parse_failed: "Nous n'avons pas pu récupérer les détails vidéo de cette publication depuis la source d'origine.",
      no_video: "Cette publication ne contient pas de vidéo MP4 téléchargeable.",
      protected_or_unavailable: "Cette publication est protégée, supprimée, indisponible ou non accessible publiquement.",
      upstream_timeout: "La source d'origine a mis trop de temps à répondre. Réessayez dans un instant.",
      unknown: "Une erreur inattendue est survenue lors de la lecture de cette publication."
    }
  },
  ja: {
    layout: {
      navLabel: "メインナビゲーション",
      workflow: "使い方",
      faq: "FAQ",
      parse: "リンクを貼る",
      publicOnly: "公開投稿のみ",
      directLinks: "元のメディアを直接開く",
      footerPrimary: "このサイトは、公開された X/Twitter 投稿から利用可能なメディアリンクを抽出するためのツールです。",
      footerSecondary: "アクセスと保存の権利があるコンテンツにのみご利用ください。"
    },
    form: {
      label: "公開 X/Twitter 投稿のURL",
      placeholderDefault: "https://x.com/username/status/1234567890123456789",
      placeholderHero: "公開された X または Twitter 投稿のURLを貼り付けてください",
      parse: "結果を見る",
      parseNow: "動画を取得",
      parsing: "解析中...",
      resultPath: "結果ページ：",
      supportsPublicOnly: "公開投稿のリンクのみ対応しています。",
      emptyUrl: "最初に公開された X または Twitter 投稿のURLを貼り付けてください。"
    },
    home: {
      metadataTitle: "X/Twitter 動画ダウンローダー",
      metadataDescription: "公開された X または Twitter 投稿のURLを貼り付けると、利用可能なMP4リンク、ファイルサイズ、動画プレビューを確認できます。",
      ogTitle: "X/Twitter 動画ダウンローダー",
      ogDescription: "公開された X/Twitter 動画投稿のMP4リンクをすばやく確認できます。",
      eyebrow: "X / Twitter 動画ダウンローダー",
      title: "投稿リンクを貼るだけで動画を確認",
      lead: "利用可能なMP4版、画質、ファイルサイズ、プレビューを1ページで見比べられます。",
      disclaimer: "公開投稿のみ対応しています。非公開、保護中、削除済み、ログイン必須の投稿には対応していません。",
      exampleTitle: "サンプルリンク",
      exampleOpen: "試す",
      howItWorksTag: "使い方",
      howItWorksTitle: "3ステップで完了",
      howItWorksCopy: "公開投稿のURLを貼り付けると、ダウンロードを中継せずに利用可能なMP4版を一覧表示します。",
      steps: [
        {
          title: "公開リンクを貼り付ける",
          body: "一般的なステータスURLを含む、公開 `x.com` と `twitter.com` 投稿リンクに対応しています。"
        },
        {
          title: "利用可能なMP4を探す",
          body: "メディアごとにファイルをまとめ、画質順に並べて表示します。"
        },
        {
          title: "確認してから開く",
          body: "元ファイルを開く前に、プレビュー、ビットレート、ファイルサイズを確認できます。"
        },
        {
          title: "元のファイルを直接開く",
          body: "このサイトは直接リンクだけを表示します。動画ファイル自体はこのサーバーを経由しません。"
        }
      ],
      speedTag: "なぜ速いのか",
      speedTitle: "プロキシなしでシンプル",
      speedBodyA: "取得するのは公開メタデータ、動画バリエーション、軽量なサイズ確認ヘッダーだけです。",
      speedBodyB: "動画中継も、ブラウザ自動化も、トランスコードも行いません。",
      outputTag: "表示内容",
      outputTitle: "比較しやすいダウンロード候補",
      outputBody: "各結果に画質、ビットレート、サイズ、プレビュー、直接リンクが表示されます。",
      accessTag: "対応範囲",
      accessTitle: "公開投稿のみ",
      accessBody: "動画がない投稿、削除済み投稿、保護された投稿、利用できない投稿には分かりやすい案内を表示します。",
      overviewTag: "このツールについて",
      overviewTitle: "このサイトでできること",
      overviewBodyA: "公開 X/Twitter 投稿を解析し、利用可能なMP4ダウンロード候補を1か所にまとめて表示します。",
      overviewBodyB: "ダウンロードを押すと、ブラウザが元のメディアファイルを直接開きます。このサイトは動画を保存しません。",
      faqTag: "FAQ",
      faqTitle: "よくある質問",
      faqLead: "リンクを貼る前に知っておきたいポイントです。",
      faqs: [
        {
          question: "どのリンクに対応していますか？",
          answer: "公開された `x.com` と `twitter.com` の投稿URLに対応しており、一般的な `i/status` 形式も含まれます。"
        },
        {
          question: "動画はこのサイトを経由しますか？",
          answer: "いいえ。利用可能なメディアリンクを抽出するだけで、元ファイルはブラウザで直接開かれます。"
        },
        {
          question: "なぜ画質が複数あるのですか？",
          answer: "投稿によっては複数のMP4版が用意されているため、用途に合ったものを選べます。"
        },
        {
          question: "サイズが表示されないことがあるのはなぜですか？",
          answer: "軽量リクエストに対して `Content-Length` を返さないメディアURLもあるため、サイズ不明になる場合があります。"
        }
      ]
    },
    parsePage: {
      metadataTitle: "X/Twitter 動画リンクを解析",
      metadataDescription: "公開された X または Twitter 投稿のURLを貼り付けて、利用可能なMP4候補を確認してください。",
      parsedDescription: "{url} で利用可能なMP4候補です。",
      parseResultSuffix: "ダウンロード候補",
      backHome: "ホームへ戻る",
      emptyKicker: "公開投稿を解析",
      emptyTitle: "投稿URLを貼り付けてください",
      emptyLead: "利用可能な動画版、プレビュー、ファイルサイズ、直接リンクを表示します。",
      errorTitle: "この投稿を読み取れませんでした",
      acceptedFormats: "`x.com` または `twitter.com` の公開投稿URLを入力してください。",
      errorHandled: "サーバーで確認済み",
      tryAnother: "別のリンクを試す"
    },
    parseResult: {
      parseComplete: "リンクの準備ができました",
      viewOriginalPost: "元の投稿を開く",
      mediaGroups: "メディア項目",
      mp4Variants: "MP4候補",
      video: "動画",
      choosePreset: "画質を選んで、元のメディアファイルを直接開いてください。",
      selectQuality: "画質",
      directHint: "ダウンロードを押すと元のメディアURLが開きます。",
      download: "ダウンロード",
      copyDirectUrl: "リンクをコピー",
      copiedLink: "リンクをコピーしました",
      copyFailed: "コピーできませんでした",
      unknownSize: "サイズ不明",
      untitledPost: "X投稿 {id}"
    },
    errors: {
      invalid_url: "有効なURLではありません。",
      unsupported_domain: "公開された `x.com` と `twitter.com` の投稿URLのみ対応しています。",
      invalid_post_url: "リンクは特定の X または Twitter 投稿を指している必要があります。",
      parse_failed: "元のサービスからこの投稿の動画情報を取得できませんでした。",
      no_video: "この投稿にはダウンロード可能なMP4動画が含まれていません。",
      protected_or_unavailable: "この投稿は保護中、削除済み、利用不可、または公開されていません。",
      upstream_timeout: "元のサービスの応答に時間がかかりすぎています。少し待ってからもう一度お試しください。",
      unknown: "この投稿の読み取り中に予期しないエラーが発生しました。"
    }
  }
};

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
