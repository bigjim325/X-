import Link from "next/link";

import { getMarketingContent } from "@/lib/content/marketing";
import type { Locale } from "@/lib/i18n/shared";

export function SiteFooter({ locale }: { locale: Locale }) {
  const content = getMarketingContent(locale);

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner site-footer__inner--stack">
        <div className="site-footer__copy">
          <p>{content.footer.primary}</p>
          <p>{content.footer.secondary}</p>
        </div>

        <div className="site-footer__grid">
          {content.footer.sections.map((section) => (
            <div className="site-footer__column" key={section.title}>
              <strong className="site-footer__heading">{section.title}</strong>
              <div className="site-footer__links">
                {section.links.map((link) => (
                  <Link className="site-footer__link" href={link.href} key={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
