
import boy from '../../../assets/homeaboutboy.png';
import girl from '../../../assets/homeaboutgirl.png';


export default function AboutUs() {
  return (
    <section className="aboutus">
      <div className="aboutus__container container">

        <div className="aboutus__left">
          <img
            src={boy}
            alt="Chef holding a cake"
            className="aboutus__boy"
          />

          <img
            src={girl}
            alt="Girl holding donuts"
            className="aboutus__girl"
          />
        </div>

        <div className="aboutus__right">
          <p className="aboutus__subtitle">
            About us
          </p>

          <h2 className="aboutus__title">
            Our History
          </h2>

          <p className="aboutus__descr">
          Founded with a commitment to addressing food deserts, Fofood has been empowering communities since its inception. Our journey began with a deep understanding of the challenges faced by people living in areas without accessible, nutritious food. We create sustainable solutions that help everyone access fresh, healthy, and affordable meals.
          </p>


        </div>

      </div>
    </section>
  );
}
