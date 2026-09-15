import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import footerlogo from '../../assets/footerlogo.svg';

gsap.registerPlugin(ScrollTrigger);

const footerItem1 = [
  { id: 1, title: "Home", link: '#Home' },
  { id: 2, title: "Shop", link: '#shop' },
  { id: 3, title: "Spa", link: '#spa' },
  { id: 4, title: "About", link: '#About' },
  { id: 5, title: "Contact us", link: '#Contact us' },
  { id: 6, title: "Career", link: '#Career' },
];

const footerItem2 = [
  { id: 1, title: "Privacy Policy", link: "#Privacy Policy" },
  { id: 2, title: "Terms of Service", link: "#TermsofService" },
  { id: 3, title: "Legal", link: "#Legal" },
];

export default function Footer() {
  const footerRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer__top > *', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%', 
          toggleActions: 'play none none reverse', 
        },
      });

      gsap.from('.footer__bootom', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer__container container">
        <div className="footer__wrapper">
          <div className="footer__top">
            <a href="#/" className="footer__logo">
              <img src={footerlogo} alt="xtragleam logo" />
            </a>

            <div className="footer__quickblock">
              <h3 className="footer__quickblock-menu">Quick Link</h3>
              <ul className="footer__quickblock-list list-reset">
                {footerItem1.map(item => (
                  <li key={item.id} className="footer__quickblock-item">
                    <a href={item.link} className="footer__quickblock-link">{item.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__companyblock">
              <h3 className="footer__companyblock-menu">Company</h3>
              <ul className="footer__companyblock-list list-reset">
                {footerItem2.map(item => (
                  <li key={item.id} className="footer__companyblock-item">
                    <a href={item.link} className="footer__companyblock-link">{item.title}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__formblock">
              <h3 className="footer__formblock-title">Be the first to get notification about our upcoming event</h3>
              <form className="footer__formblock-form" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Email" className="footer__formblock-text" />
                <input type="submit" value="Submit" className="footer__formblock-btn" />
              </form>
            </div>
          </div>

          <div className="footer__bootom">
            <span className="footer__copyright">© 2024, Xtragleam Skincare. All Right Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}