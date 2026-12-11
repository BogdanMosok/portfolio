
import boy from '../../../assets/homeaboutboy.png';
import girl from '../../../assets/homeaboutgirl.png';
import Button from '../../../components/Button/Buttons';

export default function HomeAbout() {
  return (
    <section className="homeabout">
      <div className="homeabout__container container">

        <div className="homeabout__left">
          <img
            src={boy}
            alt="Chef holding a cake"
            className="homeabout__boy"
          />

          <img
            src={girl}
            alt="Girl holding donuts"
            className="homeabout__girl"
          />
        </div>

        <div className="homeabout__right">
          <p className="homeabout__subtitle">
            About us
          </p>

          <h2 className="homeabout__title">
            Welcome to Fofood
          </h2>

          <p className="homeabout__descr">
            Welcome to Fofood, where we're committed to combating food
            deserts. Our goal is to ensure everyone has access to fresh,
            healthy, and affordable food, regardless of their location.
            Join us in creating a brighter future for all.
          </p>

          <Button
            variant="Pinkbtn"
            className="homeabout__btn"
            element="a"
            href="/about"
          >
            Read More
          </Button>
        </div>

      </div>
    </section>
  );
}
