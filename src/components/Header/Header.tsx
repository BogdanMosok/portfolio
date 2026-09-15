import logo from "./../../assets/logo.svg";
import mobileburger from "../../assets/mobileburger.svg";
import NavBar from '../NavBar/NavBar';
import cart from '../../assets/cart.svg';
import heart from '../../assets/heart.svg';
import profile from '../../assets/profile.svg';
import search from '../../assets/search.svg';
import { useEffect, useState } from 'react';
import gsap from 'gsap';

const popularItem = [
    { id: 1, title: 'Women' },
    { id: 2, title: 'Men' },
    { id: 3, title: 'Kiddies' },
    { id: 4, title: 'New' },
    { id: 5, title: 'Popular' }
];

interface HeaderProps {
  cartCount: number;
  heartCount: number;
}

export default function Header({ cartCount, heartCount }: HeaderProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.header', {
                x: -30,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            });

            gsap.from('.header__popular', {
                x: -20,
                opacity: 0,
                duration: 0.8,
                delay: 0.4,
                ease: 'power3.out',
            });
        });

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    return (
        <header className='header'>
            <div className="header__container container">
                <a href="#home" className="header__logo">
                    <img src={logo} alt="Xtragleam logo" />
                </a>
                <NavBar 
                    isOpen={isMenuOpen} 
                    onClose={() => setIsMenuOpen(false)} 
                    cartCount={cartCount}
                    heartCount={heartCount}
                />
                <div className="header__actions">
                    <div className="header__actions-cart">
                        <button className="btn-reset header__cart-button" type="button">
                            <img src={cart} alt="cart" className='header__cart-img' />
                            <span className="header__cart-count">{cartCount}</span>
                        </button>
                    </div>
                    <div className="header__actions-heart">
                        <button className="btn-reset header__heart-button" type="button">
                            <img src={heart} alt="heart" /> 
                            <span className="header__heart-count">{heartCount}</span>
                        </button>
                    </div>
                    <button className="btn-reset" type="button">
                        <img src={profile} alt="profile" className='header__actions-img' />
                    </button>
                    <button 
                        className="btn-reset header__burger" 
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <img src={mobileburger} alt="menu" />
                    </button>
                </div>
            </div>
            <div className="header__popular container">
                <ul className="header__popular-list list-reset">
                    {popularItem.map(item => (
                        <li key={item.id} className="header__popular-item">
                            <h4 className="header__popular-title">
                                {item.title}
                            </h4>
                        </li>
                    ))}
                </ul>
                <button className="btn-reset" type="button">
                    <img src={search} alt="search" className='header__popular-search' />
                </button>
            </div>
        </header>
    );
}
