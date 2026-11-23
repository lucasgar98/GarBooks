// ====== CARRITO =======
/* Componente presentacional que muestra el carrito de compras con la lista de productos agregados.
Se renderiza este componente cuando se accede a la ruta /carrito */
import { useCart } from "../../context/CarritoContext";
import { Link } from "react-router-dom";

function Carrito () {
    // Obtenemos el estado que guarda los productos del carrito, junto con las funciones del contexto
    const {carrito, clearCart, getCartTotal, removeItem} = useCart();
    // Mostramos un mensaje cuando el carrito está vacío y un botón para ir a la sección de libros
    if(carrito.length === 0) {
        return (
            <section>
                <h1>El carrito está vacío</h1>
                <p>Agregá productos para continuar con la compra.</p>
                <Link to="/libros"><button>Ver libros</button></Link>
            </section>
        );
    }
    const finalizarCompra = () => {
        alert("Compra finalizada");
    }
    // Si hay productos, los mostramos con las opciones de finalizar compra y vaciar carrito
    return (
        <section>
            <h1>Carrito de compras</h1>
            {
                carrito.map(item => (
                    <div key={item.id}>
                        <h4>{item.nombre}</h4>
                        <p>Cantidad: {item.cantidad}</p>
                        <p>Precio unitario: ${item.precio}</p>
                        <p>Subtotal: ${item.precio * item.cantidad}</p>
                        <button onClick={() => removeItem(item.id)}>Eliminar libro</button>
                    </div>
                ))
            }
            <hr /> {/* Línea horizontal que separa contenido */}
            <h3>Total a pagar: ${getCartTotal()}</h3>
            <div style={{display: "flex", justifyContent: "center", gap: "10px"}}>
                <button onClick={clearCart}>Vaciar carrito</button>
                <button onClick={finalizarCompra}><Link to="/" style={{textDecoration: "none", color: "var(--text-h)"}}>Finalizar compra</Link></button>
            </div>
        </section>
    );
}

export default Carrito;