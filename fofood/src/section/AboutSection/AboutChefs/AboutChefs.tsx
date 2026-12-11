import chef1 from '../../../assets/chef1.png'
import chef2 from '../../../assets/chef2.png'
import chef3 from '../../../assets/chef3.png'

type ChefItemType = {
  id: number;
  name: string;
  role: string;
  image: string;
  isFeatured?: boolean;
};

const chefsData: ChefItemType[] = [
  {
    id: 1,
    name: "Chef Ethan Mitchell",
    role: "Executive Chef",
    image: chef1,
  },
  {
    id: 2,
    name: "Chef Marcus Thompson",
    role: "Head Chef",
    image: chef2,
    isFeatured: true,
  },
  {
    id: 3,
    name: "Chef Alexander Scott",
    role: "Food Advocate",
    image: chef3,
  },
];

export default function AboutChefs() {
  return (
    <section className="aboutchefs">
      <div className="aboutchefs__container container">
        <div className="aboutchefs__header">
          <span className="aboutchefs__subtitle">Our Chef</span>
          <h2 className="aboutchefs__title">Meet Our Talented Chef</h2>
        </div>

        <ul className="aboutchefs__list list-reset">
          {chefsData.map((chef) => (
            <li
              className={`aboutchefs__item ${chef.isFeatured ? "aboutchefs__item--featured" : ""}`}
              key={chef.id}
            >
              <div className="aboutchefs__image-wrapper">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="aboutchefs__img"
                />
              </div>
              <h3 className="aboutchefs__name">{chef.name}</h3>
              <p className="aboutchefs__role">{chef.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}