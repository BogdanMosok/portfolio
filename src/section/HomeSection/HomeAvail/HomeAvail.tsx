import AvailProductCard from '../../../components/ProductCard/AvailProductCard/AvailProductCard'
import cake from '../../../assets/cake.png'
import cupcakes from '../../../assets/cupcakes.png'
import donut from  '../../../assets/donut.png'
import cookies from  '../../../assets/cookies.png'
import macarons from  '../../../assets/macarons.png'
import drinks from  '../../../assets/drinks.png'

export default function HomeAvail() {
  return (
    <section className="homeavail">
        <div className="homeavail__container container" id="menu">
            <h3 className="homeavail__explore">Explore</h3>
            <h2 className="homeavail__dmenu">Our Delicious Menu</h2>
            <ul className="homeavail__list list-reset">
                <li className="homeavail__item">
                    <AvailProductCard title="Cakes" avail="24 Menu"  image={cake}/>
                    <AvailProductCard title="Cupcakes" avail="25 Menu"  image={cupcakes}/>
                    <AvailProductCard title="Donuts" avail="35 Menu"  image={donut}/>
                    <AvailProductCard title="Cookies" avail="24 Menu"  image={cookies}/>
                    <AvailProductCard title="Macarons" avail="25 Menu"  image={macarons}/>
                    <AvailProductCard title="Drinks" avail="22 Menu"  image={drinks}/>
                </li>
            </ul>
        </div>
    </section>
  )
}
