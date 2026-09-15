import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import aboutimg from "../../assets/aboutimg.png";
import Button from "../../components/Button/Button";
import sendarrow2 from "../../assets/sendarrow2.svg";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);

useGSAP(() => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: containerRef.current,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
  });

  tl.from(".about__title", {
    y: 60,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
  })

  .from(".about__img", {
    clipPath: "inset(100% 0% 0% 0%)",
    scale: 1.1,
    duration: 1.2,
    ease: "power4.out",
  }, "-=0.4")

  .from(".about__subtitle", {
    x: 50,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
  }, "-=0.8")

  .from(".about__descr", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  }, "-=0.4")

  .from(".about__btn-wrap", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power3.out",
  }, "-=0.4");

}, { scope: containerRef });

  return (
    <section className="about" ref={containerRef}>
      <div className="about__container container">
        <h2 className="about__title">Why Choose Xtragleam?</h2>
        <div className="about__wrapper">
          <img src={aboutimg} alt="About Xtragleam" className="about__img" />
          
          <div className="about__content">
            <h3 className="about__subtitle">Struggling with acne issues?</h3>
            <p className="about__descr">
              At Xtragleam Skincare, we understand how frustrating acne can be,
              and we’re here to help you regain confidence in your skin. Our carefully
              designed recovery process targets acne at its root while soothing and
              nourishing your skin for long-term health.
            </p>
            <div className="about__btn-wrap">
            <Button
           
              variant="Whitebtn"
              size="lg"
              img={<img src={sendarrow2} alt="" className="about__arrow" />}
            >
              Explore Our Range
            </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}