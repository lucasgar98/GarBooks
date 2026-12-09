// ====== PRODUCTO-DETALLE ======
/* Componente que muestra el detalle de un libro al hacer clic sobre el mismo. Se muestran las características
principales exhibidas en la página principal (nombre, precio, stock) junto con la descripción */
import styles from "./ProductoDetalle.module.css";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { leerLibro } from "../../services/productServices";
import { useCart } from "../../context/CarritoContext";

function ProductoDetalle() {
    // Obtenemos el ID del producto, el cual es pasado como parámetro de consulta en la URL
    const { id } = useParams();
    // Treamos las funciones del contexto
    const { addToCart, getItemQuantity } = useCart();
    // Estado para guardar el producto encontrado
    const [producto, setProducto] = useState(null);
    // Creamos un estado para guardar el error
    const [error, setError] = useState(null);
    // Creamos un estado para guardar el tiempo que tarda el fetch en obtener la respuesta
    const [cargando, setCargando] = useState(true);
    // Estado que almacena la cantidad de productos
    const [cantidad, setCantidad] = useState(1);

    // Realizamos una consulta a Firebase para obtener el producto con el ID pasado en la URL
    useEffect(() => {
        // Leemos el libro de la base de datos
        leerLibro(id)
            .then((libroEncontrado) => {
                setProducto(libroEncontrado);
            })
            .catch((err) => {
                console.error("Error al buscar el libro: ", err);
                setError(err);
            })
            .finally(() => {
                setCargando(false);
            })
    }, [id]);

    if (cargando) {
        // Si el producto todavía no se encontró, mostramos un mensaje de cargando
        return (
            <section>
                <h2>Cargando detalle de libro...</h2>
            </section>
        );
    }
    if (error || !producto) {
        // Si el producto no existe, mostramos un mensaje indicando que el producto no se encontró
        return (
            <section>
                <h2>Error al buscar el libro.</h2>
                <Link to="/libros" className={styles.btn_primario}>
                    Volver al catálogo
                </Link>
            </section>
        );
    }
    // Stock total leído de la base de datos
    const stockTotal = producto.stock || 0;
    // Cantidad del producto mostrado en el carrito
    const cantidadEnCarrito = getItemQuantity(producto.id);
    // Stock disponible, el cual se obtiene restándole al stock total la cantidad agregada en el carrito.
    // De esta manera, al agregar una unidad de un ítem al carrito, se actualiza el stock en el detalle
    const stockDisponible = Math.max(0, stockTotal - cantidadEnCarrito);

    // Función que decrementa la cantidad del libro en el carrito
    function decrementarLibro() {
        if(cantidad > 1) {
            setCantidad((cantAnt) => cantAnt - 1);
        }
    }

    // Función que incrementa el número de unidades del libro en el carrito
    function incrementarLibro() {
        if(cantidad < stockDisponible) {
            setCantidad((cantAnt) => cantAnt + 1); 
        }
    }

    // Función manejadora del evento onClick del botón agregar al carrito
    function manejarAgregar() {
        if(stockDisponible <= 0 || cantidad <= 0 || cantidad > stockDisponible) {
            return;
        }
        // Agregamos el producto al carrito
        addToCart(producto, cantidad);
        // Reseteamos el estado de cantidad
        setCantidad(1);
        alert(`Se agregaron ${cantidad} unidades de ${producto.nombre} al carrito`);
    }
    return (
        <section className={styles.detalle_section}>
            <article className={styles.detalle_card}>
                <div className={styles.img_wrapper}>
                    {producto.imagen ? (
                        <img
                            src={producto.imagen}
                            alt={producto.nombre}
                            className={styles.libro_img}
                        />
                    ) : (
                        <div className={styles.img_placeholder} aria-hidden="true">
                            📚
                        </div>
                    )}
                </div>
                <div className={styles.info_columna}>
                    <div className={styles.badges_fila}>
                        {producto.oferta && (
                            <span className={styles.badge_oferta}>En oferta</span>
                        )}
                        <span className={stockDisponible <= 0 ? styles.badge_sin_stock : styles.badge_stock}>
                            {stockDisponible <= 0 ? "Sin stock" : `Stock disponible: ${stockDisponible}`}
                        </span>
                        {cantidadEnCarrito > 0 && (
                            <span className={styles.badge_carrito}>
                                Ya tenés {cantidadEnCarrito} en el carrito
                            </span>
                        )}
                    </div>
                    <h1 className={styles.libro_titulo}>{producto.nombre}</h1>
                    <p className={styles.libro_precio}>
                        ${producto.precio}
                    </p>
                    <div className={styles.descripcion_box}>
                        <h2 className={styles.subtitulo}>Descripción</h2>
                        <p className={styles.libro_descripcion}>
                            {producto.descripcion || "Este libro aún no cuenta con descripción."}
                        </p>
                    </div>
                    <div className={styles.compra_controles}>
                        <div className={styles.cantidad_grupo}>
                            <span className={styles.cantidad_label}>Cantidad:</span>
                            <div className={styles.cantidad_control}>
                                <button
                                    type="button"
                                    className={styles.btn_cantidad}
                                    onClick={decrementarLibro}
                                    disabled={stockDisponible <= 0 || cantidad <= 1}
                                    aria-label="Disminuir cantidad"
                                >
                                    −
                                </button>
                                <span className={styles.cantidad_valor}>
                                    {stockDisponible <= 0 ? 0 : cantidad}
                                </span>
                                <button
                                    type="button"
                                    className={styles.btn_cantidad}
                                    onClick={incrementarLibro}
                                    disabled={stockDisponible <= 0 || cantidad >= stockDisponible}
                                    aria-label="Aumentar cantidad"
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        <div className={styles.acciones_botones}>
                            <button
                                type="button"
                                className={styles.btn_primario}
                                onClick={manejarAgregar}
                                disabled={stockDisponible <= 0}
                            >
                                {stockDisponible <= 0 ? "Sin stock disponible" : "Agregar al carrito"}
                            </button>
                            <Link to="/carrito" className={styles.btn_secundario}>
                                Ver carrito
                            </Link>
                        </div>
                        {/* {mensajeAgregado && (
                            <p className={styles.mensaje_exito} role="status">
                                {mensajeAgregado}
                            </p>
                        )} */}
                    </div>
                </div>
            </article>
        </section>
    );
}

export default ProductoDetalle;