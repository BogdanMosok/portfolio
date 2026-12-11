import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/Logo.svg';
import love from '../../assets/love.svg';
import cart from '../../assets/cart.svg';
import Button from '../Button/Buttons';
import { ChevronDown, Menu, X } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header__container container">
        <Link className="header__logo" to="/" aria-label="Fofood home" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Fofood" />
        </Link>
        <button className="header__menu-toggle btn-reset" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`} aria-label="Main navigation">
          <ul className="header__nav-list list-reset">
            <li><Link className="header__nav-link" to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
            <li><Link className="header__nav-link" to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
            <li className="header__pages">
              <details>
                <summary className="header__nav-link">Pages <ChevronDown size={16} aria-hidden="true" /></summary>
                <ul className="header__dropdown list-reset">
                  <li><Link to="/about" onClick={() => setMenuOpen(false)}>About us</Link></li>
                  <li><Link to="/menu" onClick={() => setMenuOpen(false)}>Our menu</Link></li>
                  <li><Link to="/blog" onClick={() => setMenuOpen(false)}>Our blog</Link></li>
                </ul>
              </details>
            </li>
            <li><Link className="header__nav-link" to="/menu" onClick={() => setMenuOpen(false)}>Menu</Link></li>
            <li><Link className="header__nav-link" to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link></li>
          </ul>
        </nav>
        <div className="header__actions">
          <Link className="header__action" to="/favorites" aria-label="My Favorites"><img src={love} alt="" /><span>My Favorites</span></Link>
          <Link className="header__action" to="/cart" aria-label="My Cart"><img src={cart} alt="" /><span>My Cart</span></Link>
        </div>
        <Button variant="Blackbtn" className="header__contact" element="a" href="/contact">Contact us</Button>
      </div>
    </header>
  );
}
