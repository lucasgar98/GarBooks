// ====== PRODUCTO-DETALLE ======
/* Componente que muestra el detalle de un libro al hacer clic sobre el mismo. Se muestran las características
principales exhibidas en la página principal (nombre, precio, stock) junto con características secundarias
como la cantidad de páginas, el año de publicación, las dimensiones, el autor, etc. */

import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function ProductoDetalle() {
    // Obtenemos el ID del producto, el cual es pasado como parámetro de consulta en la URL
    const {id} = useParams();
    // Estado para guardar el producto encontrado
    const [producto, setProducto] = useState(null);

    // Realizamos una consulta a la API para obtener el producto con el ID pasado en la URL
    useEffect(() => {
        fetch("/data/productos.json")
        .then(r => r.json())
        .then(d => {
            // Buscamos el producto
            const prodEncontrado = d.find(p => p.id === parseInt(id));
            // Actualizamos el estado
            setProducto(prodEncontrado);
        })
        .catch(error => console.log("Error al buscar el producto: ", error));
    }, [id]);

    if(!producto) {
        // Si el producto todavía no se encontró, mostramos un mensaje de cargando
        return <h2>Cargando detalle de libro...</h2>;
    }
    if(!producto.id) {
        // Si el producto no existe, mostramos un mensaje indicando que el producto no se encontró
        return <h2>Libro no encontrado.</h2>
    }
    
    return (
        <div>
            <h2>{producto.nombre}</h2>
            <img src={producto.imagen} style={{maxWidth: "400px"}} />
            <h3>${producto.precio}</h3>
            <p>{producto.detalles}</p>
        </div>
    );
}

export default ProductoDetalle;