type aboutvaluesitemType = {
    id: number;
    badge: string;
    title: string;
    descr: string;
}




export default function AboutValues() {

    const aboutValuesItems: aboutvaluesitemType[] = [
  {
    id: 1,
    badge: "01",
    title: "Collective Collaboration",
    descr:
      "We believe that real change happens when we join \n forces. By partnering with local residents, \n organizations, farmers, and businesses, we create a \n network of support, working together to establish \n sustainable solutions that break down barriers to food \n access.",
  },
  {
    id: 2,
    badge: "02",
    title: "Commitment to Community",
    descr:
      "At Fofood, our mission is simple - ensuring equitable \n access to fresh, healthy, and affordable food for all. \n We are dedicated to empowering communities \n affected by food deserts and improving overall well-\nbeing.",
  },
  {
    id: 3,
    badge: "03",
    title: "Technology-driven Impact",
    descr:
      "Embracing the power of technology, we leverage our \n online platform to reach and empower a wider \n audience. Through our website, we provide valuable \n resources, including recipes, tips, and educational \n content, making healthy eating accessible to all and \n fostering positive change.",
  },
];

  return (
    <section className="aboutvalues">
        <div className="aboutvalues__container container">
            <ul className="aboutvalues__list list-reset">
                   {aboutValuesItems.map((item) => (
                            <li className="aboutvalues__item" key={item.id}>
                                <span className="aboutvalues__badge">{item.badge}</span>
                                <h3 className="aboutvalues__title">{item.title}</h3>
                                <p className="aboutvalues__descr">{item.descr}</p>
                            </li>
                        ))}
            </ul>
        </div>
    </section>
  )
}
