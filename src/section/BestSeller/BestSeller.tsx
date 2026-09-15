import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import ProductCard from '../../components/ProductCard/ProductCard';
import product1 from '../../assets/product1.png';
import product2 from '../../assets/product2.png';
import product3 from '../../assets/product3.png';
import product4 from '../../assets/product4.png';
import product5 from '../../assets/product5.png';
import product6 from '../../assets/product6.png';
import heart2 from '../../assets/heart2.svg';
import bag2 from '../../assets/bag-2.svg';

gsap.registerPlugin(ScrollTrigger);

const productsItem = [
  {
    id: 1,
    name: "X5 Extreme Body Lotion",
    price: 40.000,
    oldPrice: 30.000,
    stars: 5,
    imageUrl: product1,
    cartIcon: bag2,
    loveIcon: heart2,
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "AHA Face Toner",
    price: 20.000,
    oldPrice: 15.000,
    stars: 4,
    imageUrl: product2,
    cartIcon: bag2,
    loveIcon: heart2,
    badge: "Refined"
  },
  {
    id: 3,
    name: "Anti Strecthmark Oil",
    price: 25.000,
    oldPrice: 20.000,
    stars: 5,
    imageUrl: product3,
    cartIcon: bag2,
    loveIcon: heart2,
    badge: "Top"
  },
  {
    id: 4,
    name: "Acne Serum",
    price: 30.000,
    oldPrice: 25.000,
    stars: 3,
    imageUrl: product4,
    cartIcon: bag2,
    loveIcon: heart2,
    badge: "Best Seller"
  },
  {
    id: 5,
    name: "Luminous Body Lotion",
    price: 35.000,
    oldPrice: 30.000,
    stars: 5,
    imageUrl: product5,
    cartIcon: bag2,
    loveIcon: heart2,
    badge: "Best Seller"
  },
  {
    id: 6,
    name: "Skin Glow Moisturizing Lotion",
    price: 50.000,
    oldPrice: 40.000,
    stars: 5,
    imageUrl: product6,
    cartIcon: bag2,
    loveIcon: heart2,
    badge: "Best Seller"
  }
];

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

interface BestSellerProps {
  onAddToCart: (product: Product) => void;
  onAddToHeart: (product: Product) => void;
}

export default function BestSeller({ onAddToCart, onAddToHeart }: BestSellerProps) {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(".bestseller__wrapper > *", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
      }
    });

    gsap.from(".bestseller__card-item", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".bestseller__cards",
        start: "top 75%",
      }
    });
  }, { scope: containerRef });

  return (
    <section className="bestseller" ref={containerRef}>
      <div className="bestseller__container container">
        <div className="bestseller__wrapper">
          <h2 className="bestseller__title">Discover Our Best-Sellers</h2>
          <a href="#/" className="bestseller__viewall">View All</a>
        </div>
        <div className="bestseller__cards">
          {productsItem.map((product) => (
            <div key={product.id} className="bestseller__card-item">
              <ProductCard
                product={product}
                onAddToCart={onAddToCart}
                onAddToHeart={onAddToHeart}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}