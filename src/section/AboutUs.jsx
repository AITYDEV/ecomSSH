import style from "./AboutUs.module.css";
import styleHome from "./Home.module.css";

import { families } from "../data/families";
import { brands } from "../data/brands";

export default function AboutUs() {
  return (
    <section id="aboutUs" className={style.about}>
      <h2>About Us</h2>
      <p className={style.text}>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Culpa id
        nesciunt, nemo delectus obcaecati placeat similique earum deserunt
        dolorem dicta esse rerum voluptates? Cumque ipsam nostrum, beatae
        suscipit ipsa architecto, perspiciatis enim et harum nisi ducimus illum
        eligendi aspernatur dolor voluptatem magni recusandae porro commodi
        quas! Provident, vitae voluptatibus quasi in rem eveniet suscipit esse
        culpa deserunt vel odit pariatur hic perspiciatis cumque quo,
        reiciendis, quae veritatis natus quidem ea fugiat excepturi tenetur.
        Quos quia quo officia, consectetur accusantium ipsa? Mollitia animi id,
        consectetur tempora harum pariatur provident quas eaque maxime
        consequatur magni facere, ratione itaque a nemo modi fugiat.
      </p>
      <h3>Nos marques</h3>
      <div className={styleHome.grid}>
        {brands.map((brand) => (
          <div className={styleHome.card}>
            <img src={brand.image} alt="" />
            <h4>{brand.name}</h4>
          </div>
        ))}
      </div>
      <h3>Nos Familles</h3>
      <div className={styleHome.grid}>
        {families.map((brand) => (
          <div className={styleHome.card}>
            <img src={brand.image} alt="" />
            <h4>{brand.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
