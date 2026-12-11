import popularhome1 from '../../../assets/popularhome1.png'
import popularhome2 from '../../../assets/popularhome2.png'
import popularhome3 from '../../../assets/popularhome3.png'
import popularhome4 from '../../../assets/popularhome4.png'
import popularhome5 from '../../../assets/popularhome5.png'
import popularhome6 from '../../../assets/popularhome6.png'
import popularhome7 from '../../../assets/popularhome7.png'
import popularhome8 from '../../../assets/popularhome8.png'
import PopularMenuCard from "../../../components/ProductCard/PopularMenuCard/PopularMenuCard";
import Buttons from '../../../components/Button/Buttons';
import love1 from '../../../assets/love1.svg'
import { useState } from 'react';
import { addToCart, readFavorites, toggleProductFavorite } from '../../../data/catalog';

type PopularItemType = {
    id: number;
    title: string;
    price: number;
    img: string;
};



export default function HomePopular() {
    const [cartItems, setCartItems] = useState(0);
    const [favorites, setFavorites] = useState<number[]>(readFavorites);

    const PopularItem: PopularItemType[] = [
        { id: 1, title: "Chococheese Cake", price: 2.5, img: popularhome1 },
        { id: 2, title: "Pink Donuts", price: 2.8, img: popularhome2 },
        { id: 3, title: "Choco Cake", price: 2.9, img: popularhome3 },
        { id: 4, title: "Sweet Cake", price: 2.3, img: popularhome4 },
        { id: 5, title: "Pink Sweet", price: 2.1, img: popularhome5 },
        { id: 6, title: "Choco Cookies", price: 2.8, img: popularhome6 },
        { id: 7, title: "Sweet Donuts", price: 1.8, img: popularhome7 },
        { id: 8, title: "Sweet Choco", price: 3.6, img: popularhome8 },
    ];

    return (
                <section className="homepopular" id="popular">
            <div className="homepopular__container container">
                <p className="homepopular__subtitle">
                    Popular Menu
                </p>

                <h2 className="homepopular__title">
                    Most Popular Food
                </h2>

                <div className="homepopular__menu">
                    <ul className="homepopular__menu-list list-reset">
                        {PopularItem.map((item) => (
                            <li
                                className="homepopular__menu-item"
                                key={item.id}
                            >
                                <PopularMenuCard
                                    title={item.title}
                                    image={item.img}
                                    price={item.price}
                                />
                                <div className="homepopular__card-actions">
                                    <button
                                        type="button"
                                        className="btn-reset homepopular__favorite"
                                        aria-label={`${favorites.includes(item.id) ? 'Remove' : 'Add'} ${item.title} ${favorites.includes(item.id) ? 'from' : 'to'} favorites`}
                                        aria-pressed={favorites.includes(item.id)}
                                        onClick={() => { toggleProductFavorite(item.id); setFavorites(readFavorites()) }}
                                    >
                                        <img src={love1} alt="" />
                                    </button>
                                    <button type="button" className="button button--PinkBgbtn homepopular__menu-btn" onClick={() => { addToCart(item.id); setCartItems((count) => count + 1) }}>
                                        Add to Cart
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="homepopular__cart-status" role="status" aria-live="polite">{cartItems > 0 ? `${cartItems} ${cartItems === 1 ? 'item' : 'items'} added to cart` : ''}</p>
                <div className="homepopular__seeblock">
                <Buttons variant="Pinkbtn" className="homepopular__seeallbtn" element="a" href="/menu">See All Menu</Buttons>
                     </div>

            </div>
        </section>
    );
}
