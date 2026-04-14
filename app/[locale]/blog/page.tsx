import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { buildStaticPageJsonLd, buildStaticPageMetadata, getBlogIndexContent } from "@/lib/content/marketing";
import { isLocale } from "@/lib/i18n/routing";
import { supportedLocales, type Locale } from "@/lib/i18n/shared";

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const blog = getBlogIndexContent(locale);

  return buildStaticPageMetadata(locale, "/blog", {
    eyebrow: blog.eyebrow,
    title: blog.title,
    description: blog.description,
    sections: []
  });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const blog = getBlogIndexContent(locale as Locale);
  const jsonLd = buildStaticPageJsonLd(locale as Locale, "/blog", {
    eyebrow: blog.eyebrow,
    title: blog.title,
    description: blog.description,
    sections: []
  });

  return (
    <div className="page">
      <div className="container content-page">
        <section className="content-hero panel hero-panel">
          <span className="section-tag">{blog.eyebrow}</span>
          <h1 className="content-hero__title">{blog.title}</h1>
          <p className="lead content-hero__lead">{blog.lead}</p>
        </section>

        <section className="blog-grid">
          {blog.articles.map((article) => (
            <article className="blog-card" key={article.slug}>
              <div className="blog-card__meta">
                <span className="pill">{article.category}</span>
                <span className="meta-copy">{article.readTime}</span>
              </div>
              <h2>{article.title}</h2>
              <p className="meta-copy">{article.description}</p>
              <Link className="resource-card__link" href={`/${locale}/blog/${article.slug}`}>
                {locale === "zh" ? "阅读文章" : "Read article"}
              </Link>
            </article>
          ))}
        </section>

        <script dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} type="application/ld+json" />
      </div>
    </div>
  );
}
