import type { Metadata } from "next";

import { englishSeoArticles } from "@/lib/content/seo-articles";
import { siteConfig } from "@/lib/config/site";
import { buildLocaleAlternates, getLocaleAbsoluteUrl, getLocalePath } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/shared";

type Section = { title: string; paragraphs: string[]; bullets?: string[] };
type Cta = { label: string; href: string };

export type PageContent = {
  eyebrow: string;
  title: string;
  description: string;
  sections: Section[];
  primaryCta?: Cta;
  secondaryCta?: Cta;
};

export type Article = {
  slug: string;
  category: string;
  title: string;
  description: string;
  publishedAt: string;
  readTime: string;
  sections: Section[];
};

type MarketingContent = {
  nav: { guide: string; blog: string };
  resourceHub: {
    eyebrow: string;
    title: string;
    lead: string;
    cards: Array<{ title: string; description: string; href: string; label: string }>;
  };
  footer: {
    primary: string;
    secondary: string;
    sections: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
  };
  guide: PageContent;
  faq: PageContent;
  about: PageContent;
  contact: PageContent;
  privacy: PageContent;
  terms: PageContent;
  dmca: PageContent;
  blog: { eyebrow: string; title: string; description: string; lead: string };
  articles: Article[];
};

function resolveMarketingLocale(locale: Locale): "en" | "zh" {
  return locale === "zh" ? "zh" : "en";
}

function localizeHref(locale: Locale, href: string) {
  return href.startsWith("mailto:") ? href : getLocalePath(locale, href);
}

function localizePage(locale: Locale, page: PageContent): PageContent {
  return {
    ...page,
    primaryCta: page.primaryCta ? { ...page.primaryCta, href: localizeHref(locale, page.primaryCta.href) } : undefined,
    secondaryCta: page.secondaryCta
      ? { ...page.secondaryCta, href: localizeHref(locale, page.secondaryCta.href) }
      : undefined
  };
}

const englishPages = {
  guide: {
    eyebrow: "Tutorial",
    title: "How to use the X video downloader",
    description: "Copy a public post URL, inspect the available MP4 variants, and open the original media file.",
    sections: [
      {
        title: "Copy a public post URL",
        paragraphs: ["Use a direct x.com or twitter.com post link.", "Protected, deleted, or profile-only links will not work."]
      },
      {
        title: "Paste and compare MP4 options",
        paragraphs: ["Submit the URL on the homepage or parse page.", "Compare quality, bitrate, and file size before opening a direct media file."],
        bullets: ["Preview first.", "Choose a smaller file when speed matters."]
      },
      {
        title: "Know the product boundary",
        paragraphs: ["The site does not host or transcode video.", "It simply exposes publicly available media URLs from the original post."]
      }
    ],
    primaryCta: { label: "Paste a link now", href: "/parse" },
    secondaryCta: { label: "Browse common questions", href: "/faq" }
  } satisfies PageContent,
  faq: {
    eyebrow: "FAQ",
    title: "Questions users ask before downloading",
    description: "Supported links, unavailable posts, no-video results, and file-size behavior explained.",
    sections: [
      {
        title: "Which links are supported?",
        paragraphs: ["Public x.com and twitter.com post URLs are supported.", "The link must point to a specific post."]
      },
      {
        title: "Why does parsing fail?",
        paragraphs: ["The post may be protected, deleted, unavailable, or missing a supported MP4 variant.", "Temporary upstream timeouts can also cause failures."]
      },
      {
        title: "Does the site store video?",
        paragraphs: ["No. Your browser opens the original media file.", "That keeps the service lightweight and cheaper to run."]
      }
    ],
    primaryCta: { label: "Try the parser", href: "/parse" },
    secondaryCta: { label: "Read tutorials", href: "/blog" }
  } satisfies PageContent,
  about: {
    eyebrow: "About",
    title: "What this site is built to do",
    description: "A lightweight parser for public X/Twitter post media, focused on direct MP4 links.",
    sections: [
      {
        title: "Public-post utility",
        paragraphs: ["This product is intentionally narrow: paste a public post URL and inspect the available MP4 options.", "It is not a hosting platform or archive."]
      },
      {
        title: "Fast and low overhead",
        paragraphs: ["The service requests public metadata and media variants without relaying video through this server.", "That improves speed and keeps hosting cost down."]
      }
    ],
    primaryCta: { label: "Read the guide", href: "/guide" },
    secondaryCta: { label: "Open contact details", href: "/contact" }
  } satisfies PageContent,
  contact: {
    eyebrow: "Contact",
    title: "Support and copyright contact",
    description: "Use the addresses below for support, policy, or copyright-related messages.",
    sections: [
      {
        title: "General support",
        paragraphs: [`Product and business inquiries: ${siteConfig.supportEmail}.`, "Include the page URL and the post link when reporting an issue."]
      },
      {
        title: "DMCA notices",
        paragraphs: [`Copyright notices and takedown requests: ${siteConfig.dmcaEmail}.`, "Please include the exact page URL and your claim details."]
      }
    ],
    primaryCta: { label: "Read the DMCA policy", href: "/dmca" },
    secondaryCta: { label: "Return home", href: "/" }
  } satisfies PageContent,
  privacy: {
    eyebrow: "Privacy",
    title: "Privacy policy",
    description: "How this site handles URLs, technical logs, cookies, analytics events, and future ad integrations.",
    sections: [
      {
        title: "What the service processes",
        paragraphs: ["When you paste a public post URL, the server processes that URL to fetch public media metadata.", "Basic technical logs may be retained for security and troubleshooting."]
      },
      {
        title: "Cookies and analytics",
        paragraphs: ["The site stores a locale preference cookie.", "Analytics and ad providers may add their own cookies if enabled in production."]
      },
      {
        title: "Sharing and retention",
        paragraphs: ["The site may rely on hosting, CDN, analytics, and ad vendors to operate the service.", "Operational logs are retained only as long as reasonably needed."]
      }
    ],
    primaryCta: { label: "View terms", href: "/terms" },
    secondaryCta: { label: "Contact support", href: "/contact" }
  } satisfies PageContent,
  terms: {
    eyebrow: "Terms",
    title: "Terms of use",
    description: "Rules for using the service, user responsibility, and disclaimers around third-party content.",
    sections: [
      {
        title: "Permitted use",
        paragraphs: ["You may use the site to inspect supported public post media links.", "You remain responsible for legal and compliant use of any media you open or save."]
      },
      {
        title: "Service limits",
        paragraphs: ["Access may be limited to protect site stability or respond to abuse and legal concerns.", "Some posts may stop working if upstream endpoints change."]
      },
      {
        title: "No warranty",
        paragraphs: ["The service is provided as-is.", "Availability and uninterrupted operation are not guaranteed."]
      }
    ],
    primaryCta: { label: "Review privacy policy", href: "/privacy" },
    secondaryCta: { label: "Open contact details", href: "/contact" }
  } satisfies PageContent,
  dmca: {
    eyebrow: "DMCA",
    title: "DMCA policy and takedown process",
    description: "How to submit a copyright notice and what information to include.",
    sections: [
      {
        title: "Send a notice",
        paragraphs: [`Email copyright notices to ${siteConfig.dmcaEmail}.`, "Include the page URL, the copyrighted work, and your rights claim."]
      },
      {
        title: "Review flow",
        paragraphs: ["Incomplete notices may require clarification.", "Valid notices may lead to removal, restriction, or further review."]
      }
    ],
    primaryCta: { label: "Contact policy team", href: "/contact" },
    secondaryCta: { label: "Read terms", href: "/terms" }
  } satisfies PageContent
};

const en: MarketingContent = {
  nav: { guide: "Guide", blog: "Blog" },
  resourceHub: {
    eyebrow: "Helpful content",
    title: "Make the site look like a real product",
    lead: "Tutorials, FAQ, blog posts, and policy pages improve trust, SEO coverage, and ad readiness.",
    cards: [
      { title: "Guide", description: "Show users how to paste a URL and choose the right MP4.", href: "/guide", label: "Read guide" },
      { title: "FAQ", description: "Answer public-post, no-video, and file-size questions clearly.", href: "/faq", label: "Open FAQ" },
      { title: "Blog", description: "Browse 20 English SEO article skeletons around downloader intent.", href: "/blog", label: "Browse blog" }
    ]
  },
  footer: {
    primary: "This site lists direct media links from publicly accessible X/Twitter posts and does not re-host video files.",
    secondary: "Use it only for content you have the right to access and download.",
    sections: [
      { title: "Tool", links: [{ label: "Home", href: "/" }, { label: "Parse", href: "/parse" }, { label: "Guide", href: "/guide" }, { label: "FAQ", href: "/faq" }, { label: "Blog", href: "/blog" }] },
      { title: "Legal", links: [{ label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }, { label: "DMCA", href: "/dmca" }] },
      { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }] }
    ]
  },
  guide: englishPages.guide,
  faq: englishPages.faq,
  about: englishPages.about,
  contact: englishPages.contact,
  privacy: englishPages.privacy,
  terms: englishPages.terms,
  dmca: englishPages.dmca,
  blog: {
    eyebrow: "Blog",
    title: "Guides, fixes, and long-tail search content",
    description: "Twenty English SEO article skeletons around downloading public X/Twitter videos, choosing MP4 quality, and troubleshooting.",
    lead: "These pages broaden your search coverage beyond the tool itself and give you a ready-made content pipeline."
  },
  articles: englishSeoArticles
};

const zh: MarketingContent = {
  nav: { guide: "教程", blog: "博客" },
  resourceHub: {
    eyebrow: "内容中心",
    title: "把站点做成完整产品，而不只是工具页",
    lead: "教程、FAQ、博客和政策页可以提升信任感，也更适合后续做欧美搜索流量。",
    cards: [
      { title: "教程", description: "说明如何粘贴 URL 并选择合适的 MP4。", href: "/guide", label: "查看教程" },
      { title: "FAQ", description: "回答公开帖子、无视频和文件大小等问题。", href: "/faq", label: "打开 FAQ" },
      { title: "博客", description: "浏览 20 篇英文 SEO 文章骨架。", href: "/blog", label: "浏览博客" }
    ]
  },
  footer: {
    primary: "本网站仅展示公开 X/Twitter 帖子中的媒体直链，不重新托管视频文件。",
    secondary: "请仅在你有权访问和下载相关内容的前提下使用。",
    sections: [
      { title: "工具", links: [{ label: "首页", href: "/" }, { label: "解析", href: "/parse" }, { label: "教程", href: "/guide" }, { label: "FAQ", href: "/faq" }, { label: "博客", href: "/blog" }] },
      { title: "政策", links: [{ label: "隐私政策", href: "/privacy" }, { label: "使用条款", href: "/terms" }, { label: "DMCA", href: "/dmca" }] },
      { title: "信息", links: [{ label: "关于", href: "/about" }, { label: "联系", href: "/contact" }] }
    ]
  },
  guide: {
    ...englishPages.guide,
    eyebrow: "教程",
    title: "如何使用这个 X 视频下载站",
    description: "复制公开帖子链接，查看可用 MP4 版本，然后打开原始媒体文件。"
  },
  faq: {
    ...englishPages.faq,
    eyebrow: "FAQ",
    title: "下载前最常见的问题",
    description: "支持哪些链接、为什么解析失败、为什么没有文件大小等问题说明。"
  },
  about: {
    ...englishPages.about,
    eyebrow: "关于",
    title: "这个站点到底做什么",
    description: "一个专注于公开 X/Twitter 帖子媒体解析的轻量工具。"
  },
  contact: {
    ...englishPages.contact,
    eyebrow: "联系",
    title: "支持与版权联系信息",
    description: "站点支持、政策通知和版权相关请求的联系入口。"
  },
  privacy: {
    ...englishPages.privacy,
    eyebrow: "隐私政策",
    title: "隐私政策",
    description: "说明站点如何处理链接、日志、Cookie、埋点和未来广告集成。"
  },
  terms: {
    ...englishPages.terms,
    eyebrow: "使用条款",
    title: "使用条款",
    description: "说明允许的使用方式、服务限制和免责声明。"
  },
  dmca: {
    ...englishPages.dmca,
    eyebrow: "DMCA",
    title: "DMCA 政策与下架流程",
    description: "说明如何提交通知以及需要包含哪些信息。"
  },
  blog: {
    eyebrow: "博客",
    title: "教程、排错和长尾搜索内容",
    description: "这里收录 20 篇英文 SEO 文章骨架，围绕公开 X/Twitter 视频下载和常见问题。",
    lead: "这些文章主要服务欧美搜索流量，中文界面下也可以直接浏览。"
  },
  articles: englishSeoArticles
};

const contentByLocale = { en, zh } as const;

export function getMarketingContent(locale: Locale): MarketingContent {
  const base = contentByLocale[resolveMarketingLocale(locale)];

  return {
    ...base,
    resourceHub: {
      ...base.resourceHub,
      cards: base.resourceHub.cards.map((card) => ({ ...card, href: localizeHref(locale, card.href) }))
    },
    footer: {
      ...base.footer,
      sections: base.footer.sections.map((section) => ({
        ...section,
        links: section.links.map((link) => ({ ...link, href: localizeHref(locale, link.href) }))
      }))
    },
    guide: localizePage(locale, base.guide),
    faq: localizePage(locale, base.faq),
    about: localizePage(locale, base.about),
    contact: localizePage(locale, base.contact),
    privacy: localizePage(locale, base.privacy),
    terms: localizePage(locale, base.terms),
    dmca: localizePage(locale, base.dmca)
  };
}

export function getStaticPageContent(
  locale: Locale,
  page: "guide" | "faq" | "about" | "contact" | "privacy" | "terms" | "dmca"
) {
  return getMarketingContent(locale)[page];
}

export function getBlogIndexContent(locale: Locale) {
  const content = getMarketingContent(locale);
  return { ...content.blog, articles: content.articles };
}

export function getArticleBySlug(locale: Locale, slug: string) {
  return (
    getMarketingContent(locale).articles.find((article) => article.slug === slug) ??
    en.articles.find((article) => article.slug === slug) ??
    null
  );
}

export function getAllArticleSlugs() {
  return en.articles.map((article) => article.slug);
}

export function buildStaticPageMetadata(locale: Locale, pathname: string, page: PageContent): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: getLocaleAbsoluteUrl(locale, pathname), languages: buildLocaleAlternates(pathname) },
    openGraph: { title: page.title, description: page.description, url: getLocaleAbsoluteUrl(locale, pathname) },
    twitter: { title: page.title, description: page.description }
  };
}

export function buildArticleMetadata(locale: Locale, article: Article): Metadata {
  const pathname = `/blog/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: getLocaleAbsoluteUrl(locale, pathname), languages: buildLocaleAlternates(pathname) },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: getLocaleAbsoluteUrl(locale, pathname),
      publishedTime: article.publishedAt
    },
    twitter: { title: article.title, description: article.description }
  };
}

export function buildStaticPageJsonLd(locale: Locale, pathname: string, page: PageContent) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: getLocaleAbsoluteUrl(locale, pathname),
    inLanguage: locale
  };
}

export function buildArticleJsonLd(locale: Locale, article: Article) {
  const url = getLocaleAbsoluteUrl(locale, `/blog/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: url,
    url,
    inLanguage: locale,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name }
  };
}

export function getSiteEmailLinks(locale: Locale) {
  const isZh = resolveMarketingLocale(locale) === "zh";
  return {
    support: `mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(isZh ? "站点支持咨询" : "Site support inquiry")}`,
    dmca: `mailto:${siteConfig.dmcaEmail}?subject=${encodeURIComponent(isZh ? "版权通知 / DMCA" : "Copyright notice / DMCA")}`
  };
}
