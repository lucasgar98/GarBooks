// ======= PRODUCTOS =======
/* Componente presentacional asociado a las tarjetas de productos, cuya función es recibir datos de
un producto y mostrarlos en pantalla. Los datos los recibirá del organizador, el cual recorrerá la lista
de productos, invocando a este componente en cada iteración.
Los datos recibidos son: nombre, precio, stock e imagen. A su vez, se recibe el ID para que, al hacer
clic sobre un producto, se abra una página con los detalles del mismo */
//import Contador from "../Contador/Contador.jsx";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CarritoContext.jsx";
import { useState } from "react";

function Producto({id, nombre, precio, stock, imagen}) {
    // Creamos un objeto producto a partir de las propiedades
    const libro = {id, nombre, precio, stock, imagen};
    // Creamos un estado para guardar la cantidad de productos
    const [cantidad, setCantidad] = useState(0);
    // Traemos del contexto las funciones addToCart (para agregar productos al carrito) y
    // getItemQuantity (para obtener la cantidad de productos de un ítem específico)
    const {addToCart, getItemQuantity} = useCart();
    // Obtenemos la cantidad actual ya existente en el carrito del producto con un determinado ID
    const cantidadActual = getItemQuantity(id);

    // Función para incrementar la cantidad de productos
    const incrementarLibros = () => {
        setCantidad(cantidad+1);
    }
    // Función para decrementar el contador
    const decrementarLibros = () => {
        if(cantidad > 0){
            setCantidad(cantidad-1);
        }
    }
    // Función para agregar un libro al carrito
    const agregarLibro = () => {
        addToCart(libro, cantidad);
        alert(`Se agregaron ${cantidad} unidades de ${nombre} al carrito`);
    }

    return(
        <div style={{maxWidth: "300px", border: "1px solid #ddd", borderRadius: "8px", padding: "15px"}}>
            <Link to={`/libro/${id}`} style={{textDecoration: "none", color: "var(--text)"}}>
                <img src={imagen} style={{width: "250px", height: "150px"}}></img>
                <h3>{nombre}</h3>
                <strong><p>${precio}</p></strong>
                <span>Stock: {stock}</span> <br />
            </Link>
            <div style={{display: "flex", justifyContent: "center", gap: "10px"}}>
                <button onClick={decrementarLibros}>-</button>
                {/* Mostramos la cantidad actual ya existente en el carrito de un determinado 
                producto entre el botón de decrementar y el botón de incrementar */}
                <label>{cantidadActual}</label>
                <button onClick={incrementarLibros}>+</button>
            </div> <br />
            <button onClick={agregarLibro}>Agregar {cantidad} al carrito</button>
        </div>
    );
}

export default Producto;