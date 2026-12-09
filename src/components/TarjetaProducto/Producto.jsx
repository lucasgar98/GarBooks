// ======= PRODUCTOS =======
/* Componente presentacional asociado a las tarjetas de productos, cuya función es recibir datos de
un producto y mostrarlos en pantalla. Los datos los recibirá del organizador, el cual recorrerá la lista
de productos, invocando a este componente en cada iteración.
Los datos recibidos son: nombre, precio e imagen. A su vez, se recibe el ID para que, al hacer
clic sobre un producto, se abra una página con los detalles del mismo */
import { Link } from "react-router-dom";
import styles from "./Producto.module.css";

function Producto({id, nombre, precio, imagen}) {

    return(
        <article className={styles.book_card}>
            <Link to={`/libro/${id}`} className={styles.link_detalle}>
                <div className={styles.img_wrapper}>
                    {imagen ? (
                        <img src={imagen} alt={nombre} className={styles.book_img} />
                    ) : (
                        <div className={styles.img_placeholder} aria-hidden="true">
                            📚
                        </div>
                    )}                    
                </div>
                <h3 className={styles.book_title}>{nombre}</h3>
                <p className={styles.book_price}>
                    ${precio}
                </p>
            </Link>
        </article>
    );
}

export default Producto;