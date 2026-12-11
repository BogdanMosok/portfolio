type ProductCardProps = {
  title: string;
  avail: string;
  image?: string;
};

export default function AvailProductCard({
  title,
  avail,
  image,
}: ProductCardProps) {
  return (
    <article className="availproduct-card">
      {image && <img src={image} alt={title} className="availproduct-card-img" />}
      <h3 className="availproduct-card-title">{title}</h3>
      <p className="availproduct-card-avail">{avail}</p>
    </article>
  );
}