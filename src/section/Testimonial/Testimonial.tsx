import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import TestimonialCard from "../../components/TestimonialCard/TestimonialCard"
import testimonial1 from "../../assets/testimonial1.svg"
import testimonial2 from "../../assets/testimonial2.svg"
import testimonial3 from "../../assets/testimonial3.svg"
import testimonial4 from "../../assets/testimonial4.svg"
import testimonial5 from "../../assets/testimonial5.svg"
import testimonial6 from "../../assets/testimonial6.svg"

gsap.registerPlugin(ScrollTrigger)

const testimonialItem = [
  {
    id: 1,
    testimonialicon: testimonial1,
    role: "2 weeks of using Glow Serum",
    content: "After 2 weeks of using Xtragleam, my skin has never felt smoother. Thank you!” – Lisa, Verified Buyer"
  },
  {
    id: 2,
    testimonialicon: testimonial2,
    role: "Game Changer",
    content: "The Glow Serum is a game-changer. My dark spots faded within weeks, and my skin feels so hydrated!” – Emma L., Verified Buyer"
  },
  {
    id: 3,
    testimonialicon: testimonial3,
    role: "More Confident",
    content: "I’ve struggled with acne for years, but Xtragleam changed everything! My skin is glowing, and I’ve never felt more confident.” – Sarah A., Verified Buyer"
  },
  {
    id: 4,
    testimonialicon: testimonial4,
    role: "More Confident",
    content: "I’ve struggled with acne for years, but Xtragleam changed everything! My skin is glowing, and I’ve never felt more confident.” – Sarah A., Verified Buyer"
  },
  {
    id: 5,
    testimonialicon: testimonial5,
    role: "Dermatologist Recommendation",
    content: "As a dermatologist, I recommend Xtragleam to my clients for its effective, natural ingredients.” – Dr. Jane O., Dermatologist"
  },
  {
    id: 6,
    testimonialicon: testimonial6,
    role: "Beauty Influencer",
    content: "Xtragleam is my go-to for glowing skin before events!” – SkincareGuru, Beauty Influencer",
  }
]

export default function Testimonial() {
  const containerR = useRef(null)

  useGSAP(() => {

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerR.current,
        start: "top 75%", 
        toggleActions: "play none none reverse" 
      }
    })

   
    tl.from(".testimonial__title", {
      x: -40,
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    })
   
    .from(".testimonial__cardcontent-item", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2, 
      ease: "back.out(1.2)"
    }, "-=0.6")

  }, { scope: containerR }) 

  return (
    <section className="testimonial" ref={containerR}>
      <div className="testimonial__container container">
        <div className="testimonial__wrapper">
          <h2 className="testimonial__title">Testimonial</h2>
          <div className="testimonial__cardcontent">
            {testimonialItem.map((testimonial) => (
              <div key={testimonial.id} className="testimonial__cardcontent-item">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}