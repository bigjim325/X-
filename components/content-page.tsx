import Link from "next/link";

type ContentSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type ContentPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: ContentSection[];
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  children?: React.ReactNode;
};

export function ContentPage({
  eyebrow,
  title,
  description,
  sections,
  primaryCta,
  secondaryCta,
  children
}: ContentPageProps) {
  return (
    <div className="page">
      <div className="container content-page">
        <section className="content-hero panel hero-panel">
          <span className="section-tag">{eyebrow}</span>
          <h1 className="content-hero__title">{title}</h1>
          <p className="lead content-hero__lead">{description}</p>
          {primaryCta || secondaryCta ? (
            <div className="content-hero__actions">
              {primaryCta ? (
                <Link className="button content-hero__button" href={primaryCta.href}>
                  {primaryCta.label}
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link className="ghost-button content-hero__ghost" href={secondaryCta.href}>
                  {secondaryCta.label}
                </Link>
              ) : null}
            </div>
          ) : null}
        </section>

        <div className="content-sections">
          {sections.map((section) => (
            <article className="content-card" key={section.title}>
              <h2>{section.title}</h2>
              <div className="content-card__body">
                {section.paragraphs.map((paragraph) => (
                  <p className="meta-copy" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="content-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        {children}
      </div>
    </div>
  );
}
