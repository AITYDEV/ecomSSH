

import style from "./ProductInfo.module.css"

export default function ProductInfo({infos}){
    return(
        <div className={style.product}>
            <img src={infos.image} alt={infos.ref} />
            <h4>{infos.ref}</h4>
            <p>
                <del>{infos.price} Dgs</del>
                <strong>{infos.promo}</strong>
            </p>
            <ul>
                <li>Brand : {infos.brand}</li>
                <li>Family : {infos.family}</li>
            </ul>
        </div>
    )
}