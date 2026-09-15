import Button from "../../components/Button/Button";
import sendarrow2 from "../../assets/sendarrow2.svg";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function PromoBanner() {

  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".promobanner__wrapper > *", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%", 
          toggleActions: "play none none reverse",
        },
      });


      gsap.to(".promobanner__btnblock", {
        scale: 1.04,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1, 
      });
    },
    { scope: containerRef } 
  );

  return (
    <section className="promobanner" ref={containerRef}>
        <div className="promobanner__container container">
          <div className="promobanner__wrapper">
            <h2 className="promobanner__title">
                Don’t Miss Out: Limited-Time Offer!
            </h2>
            <h3 className="promobanner__subtitle">
                Enjoy 20% off your first purchase with code <span className="promobanner__submark">GLOW20 </span>
            </h3>
            <p className="promobanner__timer">
                Hurry, offer ends in 12hrs 30mins 56secons
            </p>
            <div className="promobanner__btnblock">
                    <Button
              variant="Whitebtn"
              size="lg"
              img={<img src={sendarrow2} alt="" className="pronmobanner__arrow" />}
          
            >
              Shop the Sale
            </Button>
            </div>
            </div>
        </div>
    </section>
  )
}
