import footerlogo from '../../assets/FooterLogo.svg';
import email from '../../assets/Message.svg';
import call from '../../assets/Call.svg';
import timec from '../../assets/Time-Circle.svg';
import facebookIcon from '../../assets/fb.svg';
import instagramIcon from '../../assets/IG.svg';
import whatsappIcon from '../../assets/WA.svg';
import googlePlay from '../../assets/gp.png';
import appStore from '../../assets/as.png';
import { useState } from 'react';

type NavLink = {
  id: number;
  title: string;
  link: string;
};

const quickLinks1: NavLink[] = [
  { id: 1, title: 'Home', link: '/' },
  { id: 2, title: 'About', link: '/about' },
  { id: 3, title: 'Menu', link: '/menu' },
  { id: 4, title: 'Blog', link: '/blog' },
];

const quickLinks2: NavLink[] = [
  { id: 1, title: 'My Favorites', link: '/favorites' },
  { id: 2, title: 'My Cart', link: '/cart' },
  { id: 3, title: 'Contact us', link: '/contact' },
  { id: 4, title: 'About us', link: '/about' },
];

export default function Footer() {
  const [subscribeMessage, setSubscribeMessage] = useState('');
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribeMessage('Newsletter sign-up is currently unavailable. Please contact us by email.');
  };

  return (
    <footer className="footer" id="contact">
      <div className="footer__container container">
        <div className="footer__top">
          <h2 className="footer__top-title">Newsletter Subscribe</h2>
          <form className="footer__top-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              aria-label="Email address for newsletter"
              placeholder="Email Address"
              className="footer__top-input"
              required
            />
            <button type="submit" className="footer__top-btn btn-reset">
              Subscribe Now
            </button>
          </form>
          {subscribeMessage && <p className="footer__status" role="status">{subscribeMessage}</p>}
        </div>

        <hr className="footer__line" />

        <div className="footer__center">
          <div className="footer__info">
            <a href="/" className="footer__logo">
              <img src={footerlogo} alt="Fofood logo" />
            </a>
            <ul className="footer__contacts-list list-reset">
              <li className='footer__contacts-item'>
                <img src={email} alt="" />
                <span className='footer__contacts-descr'>Email us : example@gmail.com</span>
              </li>
              <li className='footer__contacts-item'>
                <img src={call} alt="" />
                <span className='footer__contacts-descr'>Call : +123 45678910</span>
              </li>
              <li className='footer__contacts-item'>
                <img src={timec} alt="" />
                <span className='footer__contacts-descr'>Working Hours : <span className='footer__contacts-wclock'>Monday - Friday, 08 am - 05 pm</span></span>
              </li>
            </ul>
            <div className="footer__socials" aria-label="Social media">
              <span title="Facebook"><img src={facebookIcon} alt="Facebook" /></span>
              <span title="Instagram"><img src={instagramIcon} alt="Instagram" /></span>
              <span title="WhatsApp"><img src={whatsappIcon} alt="WhatsApp" /></span>
            </div>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Quick Links 1</h3>
            <ul className="footer__col-list list-reset">
              {quickLinks1.map((item) => (
                <li key={item.id} className='footer__col-item'>
                  <a href={item.link} className='footer__col-link'>{item.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Quick Links 2</h3>
            <ul className="footer__col-list list-reset">
              {quickLinks2.map((item) => (
                <li key={item.id} className='footer__col-item'>
                  <a href={item.link} className='footer__col-link'>{item.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Download Our App</h3>
            <div className="footer__apps">
              <span><img src={googlePlay} alt="Google Play badge" /></span>
              <span><img src={appStore} alt="App Store badge" /></span>
            </div>
          </div>
        </div>

        <hr className="footer__line" />

        <div className="footer__bottom">
          <p className="footer__copyright">
            Copyright <strong>Banana Studio</strong> 2022 All Right Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
