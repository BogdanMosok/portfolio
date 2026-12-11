import TestimonialsSlider from "../../../components/Testimonials/TestimonialsSlider";

export default function AboutTestimonials() {
  return (
    <section className='abouttestimonials'>
        <div className="abouttestimonials__container container">
            <p className="abouttestimonials__subtitle">Testimonial</p>
            <h2 className="abouttestimonials__title">What People Say</h2>
            <TestimonialsSlider/>
        </div>
    </section>
  )
}
