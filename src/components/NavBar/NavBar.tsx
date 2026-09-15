import { useEffect } from 'react';
import gsap from 'gsap';
import cart from '../../assets/cart.svg';
import heart from '../../assets/heart.svg';
import profile from '../../assets/profile.svg';
import search from '../../assets/search.svg';

const NavBarItem = [
  { id: 1, title: 'Home', link: '#home' },
  { id: 2, title: 'Shop', link: '#Shop' },
  { id: 3, title: 'Spa', link: '#Spa' },
  { id: 4, title: 'About', link: '#About' },
  { id: 5, title: 'Contact', link: '#contact' },
];

const popularItem = [
  { id: 1, title: 'Women' },
  { id: 2, title: 'Men' },
  { id: 3, title: 'Kiddies' },
  { id: 4, title: 'New' },
  { id: 5, title: 'Popular' }
];

interface NavBarProps {
  isOpen?: boolean;
  onClose?: () => void;
  cartCount?: number;
  heartCount?: number;
}

export default function NavBar({ isOpen, onClose, cartCount = 0, heartCount = 0 }: NavBarProps) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.header__nav-item', {
        x: -20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        delay: 0.5,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <nav className={`header__nav ${isOpen ? 'header__nav--open' : ''}`}>
      <ul className="header__nav-list list-reset">
        {NavBarItem.map(item => (
          <li key={item.id} className="header__nav-item">
            <a href={item.link} className="header__nav-link" onClick={onClose}>
              {item.title}
            </a>
          </li>
        ))}
      </ul>

      <div className="header__nav-mobile">
        <div className="header__nav-mobile-popular">
          <ul className="header__popular-list list-reset">
            {popularItem.map(item => (
              <li key={item.id} className="header__popular-item" onClick={onClose}>
                <h4 className="header__popular-title">{item.title}</h4>
              </li>
            ))}
          </ul>
        </div>

        <div className="header__nav-mobile-actions">
          <button className="btn-reset header__cart-button" type="button">
            <img src={cart} alt="cart" className="header__cart-img" />
            <span className="header__cart-count">{cartCount}</span>
          </button>
          <button className="btn-reset header__heart-button" type="button">
            <img src={heart} alt="heart" />
            <span className="header__heart-count">{heartCount}</span>
          </button>
          <button className="btn-reset" type="button">
            <img src={profile} alt="profile" className="header__actions-img" />
          </button>
          <button className="btn-reset" type="button">
            <img src={search} alt="search" className="header__popular-search" />
          </button>
        </div>
      </div>
    </nav>
  );
}
