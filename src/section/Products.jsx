import style from "./Products.module.css";

import { products } from "../data/products";
import ProductInfo from "../components/ProductInfo";

export default function Products() {
  return (
    <section id="products" className={style.products}>
        <h2>Nos Produits ...</h2>
      <div className={style.grid}>
        {
            products.map((p) => (
            <ProductInfo key={p.id} infos={p} />
            ))}

      </div>
    </section>
  );
}
