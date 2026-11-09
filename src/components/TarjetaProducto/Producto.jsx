// ======= PRODUCTOS =======
/* Componente presentacional asociado a las tarjetas de productos, cuya función es recibir datos de
un producto y mostrarlos en pantalla. Los datos los recibirá del organizador, el cual recorrerá la lista
de productos, invocando a este componente en cada iteración.
Los datos recibidos son: nombre, precio, stock e imagen. A su vez, se recibe el ID para que, al hacer
clic sobre un producto, se abra una página con los detalles del mismo */
import Contador from "../Contador/Contador.jsx";
import { Link } from "react-router-dom";

function Producto({id, nombre, precio, stock, imagen}) {

    const productoAgregado = () => {
        alert("Producto agregado al carrito");
    }

    return(
        <div style={{maxWidth: "300px", border: "1px solid #ddd", borderRadius: "8px", padding: "15px"}}>
            <Link to={`/libro/${id}`} style={{textDecoration: "none", color: "var(--text)"}}>
                <img src={imagen} style={{width: "250px", height: "150px"}}></img>
                <h3>{nombre}</h3>
                <strong><p>${precio}</p></strong>
                <span>Stock: {stock}</span> <br />
            </Link>
                <Contador /> <br />
                <button onClick={productoAgregado}>Agregar al carrito</button>
        </div>
    );
}

export default Producto;