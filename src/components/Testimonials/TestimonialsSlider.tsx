
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";



import avatar1 from "../../assets/avatar1.png";
import avatar2 from "../../assets/avatar2.png";
import avatar3 from "../../assets/avatar3.png";

interface Testimonial {
  id: number;
  avatar: string;
  title: string;
  description: string;
  name: string;
  star:string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    avatar: avatar1,
    title: "It's very delicious!",
    description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Amet venenatis a vel id tincidunt volutpat faucibus scelerisque. Morbi eget turpis aliquet nunc, varius aliquam ipsum. ",
    name: "Trojan Fox",
    star: "★★★★★"
  },
  {
    id: 2,
    avatar: avatar2,
    title: "Amazing food!",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. The food is fresh, delicious and full of flavor.",
    name: "John Smith",
    star: "★★★"
  },
  {
    id: 3,
    avatar: avatar3,
    title: "Absolutely perfect!",
    description:
      "I really enjoyed the food and the service. Everything was amazing and I will definitely come back again.",
    name: "Emily Watson",
    star: "★"
  },
];

const TestimonialsSlider = () => {
  return (
    <section className="testimonials">
      <div className="testimonials__container">
        <Swiper
          modules={[Pagination]}
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          pagination={{
            clickable: true,
          }}
          className="testimonials__swiper"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="testimonials__card">
                <img
                  className="testimonials__avatar"
                  src={testimonial.avatar}
                  alt={testimonial.name}
                />

                <h3 className="testimonials__title">
                  {testimonial.title}
                </h3>

                <div className="testimonials__stars">

                    <span >{testimonial.star}</span>

                </div>

                <p className="testimonials__description">
                  {testimonial.description}
                </p>

                <span className="testimonials__name">
                  {testimonial.name}
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsSlider;
