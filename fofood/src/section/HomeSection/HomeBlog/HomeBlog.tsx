import homeblogimg1 from '../../../assets/homeblog1.png'
import homeblogimg2 from '../../../assets/homeblog2.png'
import homeblogimg3 from '../../../assets/homeblog3.png'


type HomeBlogItemType = {
    id: number;
    title: string;
    btntext: string;
    img: string;
};


export default function HomeBlog() {

    const homeblogitem: HomeBlogItemType[] = [
        { id: 1, title: "How To Cook The Sweet Cupcakes with Strawberry Honey", img: homeblogimg1, btntext: "Read More >>" },
        { id: 2, title: "Donut topping recommendations for donut lovers", img: homeblogimg2, btntext: "Read More >>" },
        { id: 3, title: "How To Cook The Sweet Macarons with Strawberry Cream", img: homeblogimg3, btntext: "Read More >>" },

    ];

    return (
        <section className="homeblog">
            <div className="homeblog__container container" id="blog">
                <p className="homeblog__subtitle">
                    Our Blog
                </p>
                <h2 className="homeblog__title">
                    Latest Post
                </h2>
                <ul className="homeblog__list list-reset">
                    {homeblogitem.map((item) => (
                        <li
                            className="homeblog__item"
                            key={item.id}
                        >
                            <img src={item.img} alt="" className='homeblog__img'/>
                            <h3 className="homeblog__list-title">{item.title}</h3>
                            <a href="#blog" className="homeblog__link">{item.btntext}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
