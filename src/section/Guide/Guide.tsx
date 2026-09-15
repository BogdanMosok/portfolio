import guideimg from '../../assets/guideimg.png';
import Button from "../../components/Button/Button";
import sendarrow2 from "../../assets/sendarrow2.svg";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Guide() {
    const guideRef = useRef<HTMLElement | null>(null);

    useGSAP(
        () => {
            if (!guideRef.current) return;

            gsap.from(".guide__right img", {
                xPercent: 20,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: guideRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
            });

            gsap.from(".guide__left > *", {
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: guideRef.current,
                    start: "top 75%",
                    toggleActions: "play none none reverse",
                },
            });

            const btn = guideRef.current.querySelector<HTMLButtonElement>(".guide__left button");
            const arrow = guideRef.current.querySelector<HTMLImageElement>(".guide__arrow");

            if (btn && arrow) {
                const hoverAnim = gsap.to(arrow, {
                    x: 6,
                    duration: 0.25,
                    paused: true,
                    ease: "power1.inOut",
                });

                const handleMouseEnter = () => hoverAnim.play();
                const handleMouseLeave = () => hoverAnim.reverse();

                btn.addEventListener("mouseenter", handleMouseEnter);
                btn.addEventListener("mouseleave", handleMouseLeave);
            }
        },
        { scope: guideRef }
    );

    return (
        <section className="guide" ref={guideRef}>
            <div className="guide__container container">
                <div className="guide__wrapper">
                    <div className="guide__left">
                        <h2 className="guide__title">
                            Your Guide to Radiant Skin
                        </h2>
                        <h3 className="guide__subtitle">
                            5 Mistakes That Might Be Hurting Your Skin
                        </h3>
                        <p className="guide__descr">
                            Your skincare routine plays a crucial role in maintaining healthy, radiant skin. However, some common habits might be doing more harm than good. Here are five mistakes to avoid:
                            <br /><br />
                            1. Overwashing Your Face: Washing too often or using harsh cleansers can strip... <span className='guide__descrmark'>Continue Reading</span>
                        </p>
                        <Button
                            variant="Whitebtn"
                            size="lg"
                            img={<img src={sendarrow2} alt="" className="guide__arrow" />}
                        >
                            Read More Blog Post
                        </Button>
                    </div>
                    <div className="guide__right">
                        <img src={guideimg} alt="Guide" />
                    </div>
                </div>
            </div>
        </section>
    );
}
