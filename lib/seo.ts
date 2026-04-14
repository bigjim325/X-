import { siteConfig } from "@/lib/config/site";
import { discoverableLocales, type Locale } from "@/lib/i18n/shared";

type Question = {
  question: string;
  answer: string;
};

export function buildHomeJsonLd(pageUrl: string, locale: Locale, description: string, faqs: Question[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: pageUrl,
      description,
      inLanguage: locale
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: siteConfig.name,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web",
      url: pageUrl,
      description,
      inLanguage: locale,
      availableLanguage: [...discoverableLocales],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer
        }
      }))
    }
  ];
}
