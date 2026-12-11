import Header from "../../components/Header/Header";
import Hero from "../../components/Hero/Hero";
import AboutChefs from "../../section/AboutSection/AboutChefs/AboutChefs";
import AboutStory from "../../section/AboutSection/AboutStory/AboutStory";
import AboutUs from "../../section/AboutSection/AboutUs/AboutUs";
import AboutValues from "../../section/AboutSection/AboutValues/AboutValues";
import AboutTestimonials from '../../section/AboutSection/AboutTestimonials/AboutTestimonials'
import Footer from "../../components/Foooter/Footer";


export default function About() {
  return (
    <>
      <div className="hero__bg">
        <Header/>
        <Hero  title="Home" mark="/ About"  subtitle="About"/>
        </div>
          <AboutUs/>
          <AboutValues/>
          <AboutStory/>
          <AboutChefs/>
          <AboutTestimonials/>
          <Footer/>
    </>
  )
}
