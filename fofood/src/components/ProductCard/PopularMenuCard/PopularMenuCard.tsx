type PopularProductCardProps = {
  title: string;
  price: number;
  image?: string;
};

export default function PopularMenuCard({
  title,
  price,
  image,
}: PopularProductCardProps) {
  return (
    <article className="popularmenucard">
      {image && <img src={image} alt={title} className="popularmenucard__img" />}
      <h3 className="popularmenucard__title">{title}</h3>
      <p className="popularmenucard__price">{price}</p>
    </article>
  );
}