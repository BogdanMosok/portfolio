import Footer from '../../components/Foooter/Footer'
import Header from '../../components/Header/Header'
import HeroHome from '../../section/HomeSection/HeroHome/HeroHome'
import HomeAbout from '../../section/HomeSection/HomeAbout/HomeAbout'
import HomeAvail from '../../section/HomeSection/HomeAvail/HomeAvail'
import HomeBlog from '../../section/HomeSection/HomeBlog/HomeBlog'
import HomePopular from '../../section/HomeSection/HomePopular/HomePopular'
import HomeTestimonials from '../../section/HomeSection/HomeTestimonials/HomeTestimonials'

export default function Home() {
  return (
    <>
      <div className="home__bg">
        <Header/>
        <HeroHome/>
        </div>
        <HomeAvail/>
        <HomeAbout/>
        <HomePopular/>
        <HomeTestimonials/>
        <HomeBlog/>
        <Footer/>
    </>
  )
}
