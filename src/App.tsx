import { useState } from 'react';

import Header from './components/Header/Header';
import Hero from './section/Hero/Hero';
import About from './section/About/About';
import BestSeller from './section/BestSeller/BestSeller';
import Testimonial from './section/Testimonial/Testimonial';

import './main.scss';
import PromoBanner from './section/PromoBanner/PromoBanner';
import Guide from './section/Guide/Guide';
import Footer from './components/Footer/Footer';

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

function App() {
  const [cart, setCart] = useState<Product[]>([]);
  const [ heart,setHeart] = useState<Product[]>([]);

  const addToCart = (product: Product) => {
    setCart((prevCart) => [...prevCart, product]);
  };
  const addToHeart = ( product: Product) => {
    setHeart((prevHeart) => [...prevHeart, product]);
  }

  return (
    <>
      <Header cartCount={cart.length}  heartCount={heart.length}/>

      <main>
        <Hero />
        <About />
        <BestSeller onAddToCart={addToCart  } onAddToHeart={addToHeart} />
        <Testimonial />
        <PromoBanner/>
        <Guide/>
      </main>
      <Footer/>
    </>
  );
}

export default App;