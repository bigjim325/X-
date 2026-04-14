import Link from "next/link";

type ResourceHubSectionProps = {
  eyebrow: string;
  title: string;
  lead: string;
  cards: Array<{ title: string; description: string; href: string; label: string }>;
};

export function ResourceHubSection({ eyebrow, title, lead, cards }: ResourceHubSectionProps) {
  return (
    <section className="section-grid resource-hub">
      <div className="section-intro">
        <span className="section-tag">{eyebrow}</span>
        <h2 className="section-heading">{title}</h2>
        <p className="meta-copy section-intro__copy">{lead}</p>
      </div>

      <div className="resource-grid">
        {cards.map((card) => (
          <article className="resource-card" key={card.href}>
            <h3>{card.title}</h3>
            <p className="meta-copy">{card.description}</p>
            <Link className="resource-card__link" href={card.href}>
              {card.label}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
