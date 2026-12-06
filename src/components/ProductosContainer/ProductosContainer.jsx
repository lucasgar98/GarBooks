// ======= PRODUCTOS-CONTAINER =======
/* Componente contenedor o cerebro. Se encarga de ir a buscar la lista de productos a una API (inicialmente,
para simular una consulta a una API, leemos datos de una archivo json). Le pasa la lista de productos
al componente organizador */
import { useEffect, useState } from "react";
import ProductosList from "../ProductosList/ProductosList.jsx";
import { leerLibros } from "../../services/productServices.js"

function ProductosContainer({ soloOferta = false }) {
    // Creamos un estado para guardar los productos
    const [productos, setProductos] = useState([]);
    // Creamos un estado para guardar el error
    const [error, setError] = useState(null);
    // Creamos un estado para indicar si la página está a la espera de una respuesta.
    // Esta variable arranca en true y se pone en false cuando se recibe la respuesta
    const [cargando, setCargando] = useState(true);

    // Llamamos a useEffect para hacer una consulta a Firebase, la cual es una operación externa al componente
    useEffect(() => {
        async function obtenerLibros() {
            try {
                // Obtenemos los libros de la base de datos
                const libros = await leerLibros();
                // Actualizamos el estado de productos
                setProductos(libros);
            }
            catch (error) {
                console.error("Error al obtener los libros: ", error);
                setError(error.message);
            }
            finally {
                // Ponemos en false el estado cargando, para indicar que ya se recibió la respuesta
                setCargando(false);
            }
        }
        obtenerLibros();
    }, []);

    if (cargando) {
        // Si todavía no terminó la consulta, mostramos un mensaje de cargando
        return <p>Cargando los libros, por favor espere...</p>;
    }
    if (error) {
        // Si hubo un error, mostramos un mensaje de error
        return <p>Error al obtener los libros: {error}</p>;
    }
    // Se mostrarán los libros en oferta en la página de inicio y todos los libros en la sección
    // de "Nuestros libros". Para ello pasamos al componente una prop soloOfertas, que valdrá true
    // cuando el componente sea invocado desde la página de inicio, y false cuando el componente sea
    // invocado desde la página de Nuesteos Libros
    const librosVisibles = soloOferta == true ? productos.filter((prod) => prod.oferta == true) : productos;

    return (
        <ProductosList productos={librosVisibles} />
    );
}

export default ProductosContainer;