import style from "./Home.module.css";

import { brands } from "../data/brands";
import { families } from "../data/families";

export default function Home() {
  return (
    <section id="home" className={style.home}>
      <div className={style.slogan}>
        <h1>Bienvenue dans note univers Ecom App </h1>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vero sequi
          quis minus aspernatur ipsa nam non. Dolorem, corporis. Eius,
          reprehenderit maxime. Molestias culpa dolorem placeat earum incidunt
          atque consequuntur qui autem, cupiditate natus fugiat! Excepturi
          numquam debitis facilis aut dolores, nihil cum voluptatem voluptatum
          voluptatibus quae consequuntur magnam illo odio.
        </p>
      </div>

      <div className={style.news}>
        <div>
          <h3>Meilleures marques</h3>
          <div className={style.grid}>
            {brands.slice(0, 3).map((brand) => (
              <div className={style.card}>
                <img src={brand.image} alt="" />
                <h4>{brand.name}</h4>
              </div>
            ))}
          </div>
        </div>
        {/* duplicate  */}
        <div>
          <h3>Meilleures familles</h3>
          <div className={style.grid}>
            {families.slice(0, 3).map((fam) => (
              <div className={style.card}>
                <img src={fam.image} alt="" />
                <h4>{fam.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
