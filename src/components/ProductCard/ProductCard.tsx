import Button from "../../components/Button/Button";
import bag2 from '../../assets/bag-2.svg';
import gsap from "gsap";
import { useRef } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  imageUrl: string;
  cartIcon: string;
  stars: number;
  loveIcon: string;
  badge?: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onAddToHeart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToHeart
}: ProductCardProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  const handleAddToCart = () => {
    if (!imageRef.current) return;

    const image = imageRef.current;
    const imageRect = image.getBoundingClientRect();
    const cart = document.querySelector(".header__cart-img");

    if (!cart) return;

    const cartRect = cart.getBoundingClientRect();
    const clone = image.cloneNode(true) as HTMLImageElement;

    document.body.appendChild(clone);

    gsap.set(clone, {
      position: "fixed",
      left: imageRect.left,
      top: imageRect.top,
      width: imageRect.width,
      height: imageRect.height,
      zIndex: 9999,
      pointerEvents: "none",
    });

    gsap.to(cart, {
      scale: 1.2,
      duration: 0.15,
      yoyo: true,
      repeat: 1,
    });

    gsap.to(clone, {
      left: cartRect.left,
      top: cartRect.top,
      width: 30,
      height: 30,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        clone.remove();
        onAddToCart(product);
      },
    });
  };

  return (
    <article className="ProductCard">
      <div className="ProductCard__topbg">
        <div className="ProductCard__top">
          <div className="ProductCard__info">
            {product.badge && (
              <span className="ProductCard__badge">
                {product.badge}
              </span>
            )}
            <div className="ProductCard__rating">
              {[...Array(5)].map((_, i) => (
                <span key={i}>
                  {i < product.stars ? "★" : "☆"}
                </span>
              ))}
            </div>
          </div>
          <div className="ProductCard__loveicon">
            <button 
              className="ProductCard__love btn-reset"
              type="button"
              onClick={() => onAddToHeart(product)}
            >
              <img src={product.loveIcon} alt="Add to favorites" />
            </button>
          </div>
        </div>
        <div className="ProductCard__imageblock">
          <img
            ref={imageRef}
            className="ProductCard__image"
            src={product.imageUrl}
            alt={product.name}
          />
        </div>
      </div>
      <div className="ProductCard__bottom">
        <div className="ProductCard__main-info">
          <h3 className="ProductCard__name">
            {product.name}
          </h3>
          <div className="ProductCard__binfo">
            {product.oldPrice && (
              <p className="ProductCard__old-price">
                ₦{product.oldPrice.toLocaleString()}
              </p>
            )}
            <p className="ProductCard__price">
              ₦{product.price.toLocaleString()}
            </p>
          </div>
        </div>
        <Button
          variant="Blackbtn"
          size="md"
          img={<img src={bag2} alt="Add to cart" />}
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </article>
  );
}