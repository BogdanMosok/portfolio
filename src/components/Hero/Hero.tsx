type HeroProps = {
  subtitle: string;
  title: string;
  mark: string;
};

export default function Hero({
  subtitle,
  title,
  mark,
}: HeroProps) {
  return (
    <article className="HeroCard">
      <div className="HeroCard__container container">
        <h2 className="HeroCard__title">
          {title} <span className="HeroCard__mark">{mark}</span>
        </h2>

        <h3 className="HeroCard__subtitle">{subtitle}</h3>
      </div>
    </article>
  );
}