// ====== CARRITO =======
/* Componente presentacional que muestra el carrito de compras con la lista de productos agregados,
permite modificar cantidades, aplicar cupones de descuento definidos en Firestore y finalizar la compra.
Se renderiza este componente cuando se accede a la ruta /carrito */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Carrito.module.css";
import { useCart } from "../../context/CarritoContext";
import { buscarCuponPorCodigo } from "../../services/cuponesServices";
import { actualizarLibros } from "../../services/productServices";

function Carrito() {
    // Obtenemos el estado y funciones del carrito desde el contexto
    const {
        carrito,
        cuponAplicado,
        updateItemQuantity,
        clearCart,
        removeItem,
        getCartQuantity,
        getCartTotal,
        aplicarCupon,
        quitarCupon,
        getDescuento,
        getTotalConDescuento
    } = useCart();
    // Hook para navegar a una sección determinada del sitio
    const navigate = useNavigate();

    // Estados locales para el ingreso y validación de cupones
    const [codigoCupon, setCodigoCupon] = useState("");  // Código del cupón
    const [validandoCupon, setValidandoCupon] = useState(false);
    const [errorCupon, setErrorCupon] = useState("");  // Mensaje de error al obtener el cupón

    const totalUnidades = getCartQuantity();  // Cantidad total de libros en el carrito
    const subtotal = getCartTotal();  // Subtotal sin descuento
    const descuento = getDescuento();  // Monto de descuento
    const totalFinal = getTotalConDescuento();  // Total con descuento

    // Valida el código ingresado contra la colección de cupones en Firestore
    const manejarAplicarCupon = async (evento) => {
        evento.preventDefault();
        const codigoLimpio = codigoCupon.trim();
        if (!codigoLimpio) {
            setErrorCupon("Ingresá un código de cupón.");
            return;
        }
        setValidandoCupon(true);
        setErrorCupon("");

        try {
            // Buscamos el cupón en la base de datos
            const cuponEncontrado = await buscarCuponPorCodigo(codigoLimpio);
            if (!cuponEncontrado) {
                setErrorCupon("El cupón ingresado no existe o no es válido.");
                return;
            }
            // Aplicamos el cupón
            aplicarCupon(cuponEncontrado);
            setCodigoCupon("");
        } catch (error) {
            console.error("Error al validar el cupón:", error);
            setErrorCupon("No se pudo validar el cupón. Intentá nuevamente.");
        } finally {
            setValidandoCupon(false);
        }
    };
    // Función que se ejecuta al presionar el botón para quitar el cupón de descuento
    const manejarQuitarCupon = () => {
        quitarCupon();
        setErrorCupon("");
    };
    // Función que se ejecuta al presionar el botón de finalizar compra
    const finalizarCompra = () => {
        alert(`¡Compra finalizada! Total abonado: $${totalFinal}`);
        // Actualizamos la base de datos quitando los libros que fueron comprados
        carrito.forEach((item) => {
            item.stock -= item.cantidad;
            delete item.cantidad;
            actualizarLibros(item);
        });
        // Limpiamos el carrito y volvemos a la página de inicio
        clearCart();
        navigate("/");
    };

    // Mostramos un mensaje cuando el carrito está vacío
    if (carrito.length === 0) {
        return (
            <section className={styles.vacio_section}>
                <div className={styles.vacio_card}>
                    <div className={styles.vacio_icono}>🛒</div>
                    <h2>El carrito está vacío</h2>
                    <p className={styles.vacio_texto}>
                        Agregá libros de nuestro catálogo para comenzar tu compra.
                    </p>
                    <Link to="/libros" className={styles.btn_primario}>
                        Explorar libros
                    </Link>
                </div>
            </section>
        );
    }

    // Si hay productos, mostramos el listado junto al resumen y la aplicación de cupones
    return (
        <section className={styles.carrito_section}>
            <div className={styles.carrito_header}>
                <div className={styles.titulo_grupo}>
                    <h1>Carrito de compras</h1>
                </div>
            </div>

            <div className={styles.carrito_layout}>
                {/* Columna izquierda: listado de libros en el carrito */}
                <div className={styles.items_lista}>
                    {carrito.map((item) => {
                        const stockMaximo = item.stock;
                        const alcanzoStock = stockMaximo > 0 && item.cantidad >= stockMaximo;
                        const subtotalItem = item.precio * item.cantidad;

                        return (
                            <article key={item.id} className={styles.item_card}>
                                <div className={styles.item_img_wrapper}>
                                    {item.imagen ? (
                                        <img
                                            src={item.imagen}
                                            alt={item.nombre}
                                            className={styles.item_img}
                                        />
                                    ) : (
                                        <div className={styles.item_img_placeholder} aria-hidden="true">
                                            📚
                                        </div>
                                    )}
                                </div>

                                <div className={styles.item_info}>
                                    <h3 className={styles.item_nombre}>{item.nombre}</h3>
                                    <p className={styles.item_precio_unit}>
                                        Precio unitario: <strong>${item.precio}</strong>
                                    </p>
                                    {item.stock !== undefined && item.stock !== null && (
                                        <p className={styles.item_stock}>
                                            Stock disponible: {Math.max(0, item.stock - item.cantidad)}
                                        </p>
                                    )}
                                </div>

                                <div className={styles.item_acciones}>
                                    <div className={styles.cantidad_control} aria-label={`Cantidad de ${item.nombre}`}>
                                        <button
                                            type="button"
                                            className={styles.btn_cantidad}
                                            onClick={() => updateItemQuantity(item.id, item.cantidad - 1)}
                                            disabled={item.cantidad <= 1}
                                            aria-label="Disminuir cantidad"
                                        >
                                            −
                                        </button>
                                        <span className={styles.cantidad_valor}>{item.cantidad}</span>
                                        <button
                                            type="button"
                                            className={styles.btn_cantidad}
                                            onClick={() => updateItemQuantity(item.id, item.cantidad + 1)}
                                            disabled={alcanzoStock}
                                            aria-label="Aumentar cantidad"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <p className={styles.item_subtotal}>
                                        ${subtotalItem}
                                    </p>

                                    <button
                                        type="button"
                                        className={styles.btn_eliminar}
                                        onClick={() => removeItem(item.id)}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Columna derecha: cupón de descuento y resumen de compra */}
                <aside className={styles.resumen_card}>
                    <h2 className={styles.resumen_titulo}>Resumen de compra</h2>

                    <div className={styles.cupon_box}>
                        <form className={styles.cupon_form} onSubmit={manejarAplicarCupon}>
                            <label htmlFor="codigo-cupon" className={styles.cupon_label}>
                                ¿Tenés un cupón de descuento?
                            </label>
                            <div className={styles.cupon_input_row}>
                                <input
                                    id="codigo-cupon"
                                    type="text"
                                    value={codigoCupon}
                                    onChange={(e) => setCodigoCupon(e.target.value)}
                                    placeholder="Ej. A824D"
                                    className={styles.cupon_input}
                                    disabled={validandoCupon}
                                />
                                <button
                                    type="submit"
                                    className={styles.btn_cupon}
                                    disabled={validandoCupon || !codigoCupon.trim()}
                                >
                                    {validandoCupon ? "Validando..." : "Aplicar"}
                                </button>
                            </div>
                        </form>

                        {errorCupon && (
                            <p className={styles.cupon_error} role="alert">
                                {errorCupon}
                            </p>
                        )}

                        {cuponAplicado && (
                            <div className={styles.cupon_activo}>
                                <span>
                                    Cupón <strong>{cuponAplicado.codigo}</strong> ({cuponAplicado.porcentaje}% OFF)
                                </span>
                                <button
                                    type="button"
                                    className={styles.btn_quitar_cupon}
                                    onClick={manejarQuitarCupon}
                                >
                                    Quitar
                                </button>
                            </div>
                        )}
                    </div>

                    <hr className={styles.divisor} />

                    <div className={styles.resumen_filas}>
                        <div className={styles.resumen_fila}>
                            <span>
                                Subtotal ({totalUnidades} {totalUnidades === 1 ? "libro" : "libros"})
                            </span>
                            <span>${subtotal}</span>
                        </div>

                        {cuponAplicado && (
                            <div className={`${styles.resumen_fila} ${styles.fila_descuento}`}>
                                <span>
                                    Descuento ({cuponAplicado.porcentaje}%)
                                </span>
                                <span>−${descuento}</span>
                            </div>
                        )}
                    </div>

                    <hr className={styles.divisor} />

                    <div className={styles.resumen_total}>
                        <span>Total a pagar</span>
                        <span>${totalFinal}</span>
                    </div>

                    <div className={styles.btn_container}>
                        <button
                            type="button"
                            className={styles.btn_primario}
                            onClick={finalizarCompra}
                        >
                            Finalizar compra
                        </button>
                        <button
                            type="button"
                            className={styles.btn_vaciar}
                            onClick={clearCart}
                        >
                            Vaciar carrito
                        </button>
                    </div>
                </aside>
            </div>
        </section>
    );
}

export default Carrito;