import type { Messages } from "@/lib/i18n/messages";

type FAQSectionProps = {
  homeMessages: Messages["home"];
  footerAd?: React.ReactNode;
  inFeedAd?: React.ReactNode;
};

export function FAQSection({ homeMessages, footerAd, inFeedAd }: FAQSectionProps) {
  return (
    <section className="section-grid home-details">
      <div className="home-details__grid">
        <article className="feature-card feature-card--spotlight">
          <span className="pill">{homeMessages.speedTag}</span>
          <h2>{homeMessages.speedTitle}</h2>
          <p className="meta-copy">{homeMessages.speedBodyA}</p>
          <p className="meta-copy">{homeMessages.speedBodyB}</p>
        </article>

        <div className="feature-stack">
          <article className="feature-card">
            <span className="pill">{homeMessages.outputTag}</span>
            <h2>{homeMessages.outputTitle}</h2>
            <p className="meta-copy">{homeMessages.outputBody}</p>
          </article>
          <article className="feature-card">
            <span className="pill">{homeMessages.accessTag}</span>
            <h2>{homeMessages.accessTitle}</h2>
            <p className="meta-copy">{homeMessages.accessBody}</p>
          </article>
        </div>
      </div>

      {inFeedAd}

      <div className="section-intro" id="faq">
        <span className="section-tag">{homeMessages.faqTag}</span>
        <h2 className="section-heading">{homeMessages.faqTitle}</h2>
        <p className="meta-copy section-intro__copy">{homeMessages.faqLead}</p>
      </div>

      <div className="faq-list">
        {homeMessages.faqs.map((item) => (
          <article className="faq-item" key={item.question}>
            <h3>{item.question}</h3>
            <p className="meta-copy">{item.answer}</p>
          </article>
        ))}
      </div>

      {footerAd}

      <article className="feature-card home-copy-block">
        <span className="pill">{homeMessages.overviewTag}</span>
        <h2>{homeMessages.overviewTitle}</h2>
        <p className="meta-copy">{homeMessages.overviewBodyA}</p>
        <p className="meta-copy">{homeMessages.overviewBodyB}</p>
      </article>
    </section>
  );
}
