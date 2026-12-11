import TestimonialsSlider from "../../../components/Testimonials/TestimonialsSlider";

export default function HomeTestimonials() {
  return (
    <section className='hometestimonials'>
        <div className="hometestimonials__container container">
            <p className="hometestimonials__subtitle">Testimonial</p>
            <h2 className="hometestimonials__title">What People Say</h2>
            <TestimonialsSlider/>
        </div>
    </section>
  )
}
