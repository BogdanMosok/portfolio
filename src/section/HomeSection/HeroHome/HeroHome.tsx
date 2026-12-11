import Button from '../../../components/Button/Buttons';
import hhavatar from '../../../assets/herohomeavatar.png'
import hhi from '../../../assets/herohomeimg.png'
import gp from '../../../assets/gp.png'
import as from '../../../assets/as.png'

export default function HeroHome() {
  return (
    <section className="herohome">
        <div className="herohome__container container">
            <div className="herohome__left">
                <h2 className="herohome__subtitle">
                    Welcome to Fofood
                </h2>
                <h1 className="herohome__title">Super Delicious Food Special for You</h1>
                <p className="herohome__descr">Order your favorites food from anywhere and get delivery at your door</p>
                <div className="herohome__btn-block">
                    <Button
                    variant="PinkBgbtn"
                    className="herohome__order"
                    element="a"
                    href="#popular"
                    >Order Now</Button>
                    <Button
                    variant="Pinkbtn"
                    className="herohome__learnmore"
                    element="a"
                    href="/about"
                    >Learn More</Button>
                    </div>
                    <div className="herohome__customers">
                        <img src={hhavatar} alt="Happy Fofood customers" />
                        <div className="herohome__customers-info">
                        <p className="herohome__customers-subtitle">
                            Our Happy Customers
                        </p>
                        <p className="herohome__customers-star">
                            ⭐<span className='herohome__customers-number'>4.9</span> (12.8k reviews)
                        </p>
                        </div>
                    </div>
                    <div className="herohome__download">
                        <p className="herohome__download-descr">
                            For Better Service Download Our Mobile App Now
                        </p>
                        <div className="herohome__download-img">
                            <img src={gp} alt="Google Play" />
                            <img src={as} alt="Apple Store" />
                        </div>
                    </div>
            </div>
            <div className="herohome__right">
                <img src={hhi} alt="Pink strawberry cupcake and donut" className='herohome__right-img'/>
            </div>
        </div>
    </section>
  )
}
