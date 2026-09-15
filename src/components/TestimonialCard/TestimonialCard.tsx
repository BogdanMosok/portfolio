
interface Testimonial{
    id: number;
    testimonialicon: string;
    role: string;
    content: string;
}
interface TestimonialCardProps {
    testimonial: Testimonial;
}



export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="testimonialcard">
        <div className="testimonialcard__wrapper">
            <div className="testimonialcard__iconblock">
            <img src={testimonial.testimonialicon} alt="testimonial icon" className="testimonialcard__icon"/>
            </div>
            <h3 className="testimonialcard__role">{testimonial.role}</h3>
            <p className="testimonialcard__content">{testimonial.content}</p>
        </div>
    </article>
  )
}
