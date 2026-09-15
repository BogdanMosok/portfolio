import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import Button from "../../components/Button/Button";
import sendarrow from "../../assets/sendarrow.svg";
import send from "../../assets/send.svg";

export default function Hero() {
  const container = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.8 },
      });

      tl.from(".hero__title-line", {
        y: 40,
        opacity: 0,
        stagger: 0.2,
      })
        .from(
          ".hero__title-arrow",
          {
            scale: 0,
            rotation: -45,
            ease: "back.out(1.7)",
            duration: 0.6,
          },
          "-=0.3"
        )
        .from(
          ".hero__descr",
          {
            y: 20,
            opacity: 0,
          },
          "-=0.4"
        )
        .from(
          ".hero__button-wrap",
          {
            y: 20,
            opacity: 0,
          },
          "-=0.4"
        );

      gsap.to(".hero__title-arrow", {
        y: -4,
        x: 3,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.2,
      });
    },
    { scope: container }
  );

  return (
    <section ref={container} className="hero">
      <div className="hero__container container">
        <div className="hero__wrapper">
          <h1 className="hero__title">
            <span className="hero__title-line">
              Glow Beyond
              <img className="hero__title-arrow" src={send} alt="" />
            </span>
            <span className="hero__title-line hero__title-line--right">
              Expectations
            </span>
          </h1>
          <p className="hero__descr">
            Clean, effective, and cruelty-free skincare made to deliver visible
            results.
          </p>
          <div className="hero__button-wrap">
            <Button
              variant="Blackbtn"
              size="md"
              img={<img src={sendarrow} alt="" />}
            >
              Shop Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}