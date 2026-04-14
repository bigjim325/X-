import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import {
  buildArticleJsonLd,
  buildArticleMetadata,
  getAllArticleSlugs,
  getArticleBySlug
} from "@/lib/content/marketing";
import { isLocale } from "@/lib/i18n/routing";
import { supportedLocales, type Locale } from "@/lib/i18n/shared";

export function generateStaticParams() {
  return supportedLocales.flatMap((locale) => getAllArticleSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const article = getArticleBySlug(locale, slug);
  return article ? buildArticleMetadata(locale, article) : {};
}

export default async function BlogArticlePage({
  params
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const article = getArticleBySlug(locale as Locale, slug);
  if (!article) notFound();

  const jsonLd = buildArticleJsonLd(locale as Locale, article);

  return (
    <div className="page">
      <div className="container content-page">
        <article className="article-shell">
          <header className="content-hero panel hero-panel">
            <div className="blog-card__meta">
              <span className="pill">{article.category}</span>
              <span className="meta-copy">
                {article.publishedAt} · {article.readTime}
              </span>
            </div>
            <h1 className="content-hero__title">{article.title}</h1>
            <p className="lead content-hero__lead">{article.description}</p>
            <div className="content-hero__actions">
              <Link className="ghost-button content-hero__ghost" href={`/${locale}/blog`}>
                {locale === "zh" ? "返回博客" : "Back to blog"}
              </Link>
              <Link className="button content-hero__button" href={`/${locale}/parse`}>
                {locale === "zh" ? "立即解析" : "Try the parser"}
              </Link>
            </div>
          </header>

          <div className="content-sections">
            {article.sections.map((section) => (
              <section className="content-card" key={section.title}>
                <h2>{section.title}</h2>
                <div className="content-card__body">
                  {section.paragraphs.map((paragraph) => (
                    <p className="meta-copy" key={paragraph}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        <script dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} type="application/ld+json" />
      </div>
    </div>
  );
}
