// ======= PRODUCTOS-CONTAINER =======
/* Componente contenedor o cerebro. Se encarga de ir a buscar la lista de productos a una API (inicialmente,
para simular una consulta a una API, leemos datos de una archivo json). Le pasa la lista de productos
al componente organizador */
import styles from "./ProductosContainer.module.css";
import { useEffect, useState } from "react";
import ProductosList from "../ProductosList/ProductosList.jsx";
import { leerLibros } from "../../services/productServices.js"

function ProductosContainer({soloOferta}) {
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
    // Se mostrarán los libros en oferta en la página de inicio y todos los libros en la sección
    // de "Nuestros libros". Para ello pasamos al componente una prop soloOfertas, que valdrá true
    // cuando el componente sea invocado desde la página de inicio, y false cuando el componente sea
    // invocado desde la página de Nuesteos Libros
    const librosVisibles = soloOferta == true ? productos.filter((prod) => prod.oferta == true) : productos;
    return (
        <>
        {
            soloOferta ? (
                <> 
                <section>
                    <h1>Bienvenidos a GarBooks</h1>
                    <p>La mejor tienda de libros online. Libros usados en excelente estado a precios increíbles.</p>
                </section>
                <section className={styles.book_cards_section}>
                    {/* Acá van las tarjetas de productos */}
                    <h2>Destacados de hoy</h2>
                    {
                        cargando ? (
                            /* Si todavía no terminó la consulta, mostramos un mensaje de cargando */
                            <p>Cargando los libros, por favor espere...</p>
                        ) : error ? (
                            /* Si hubo un error, mostramos un mensaje de error */
                            <p>Error al obtener los libros: {error}</p>
                        ) : (
                            <ProductosList productos={librosVisibles} />
                        )
                    }
                </section>
                </>
            ) : (
                <section className={styles.book_cards_section}>
                    <h1>Nuestros libros</h1>
                    <p className={styles.texto_libros}>Contamos con más de 50 títulos disponibles sobre distintos géneros. </p>
                    {/* Acá van las tarjetas de productos */}
                    {
                        cargando ? (
                            /* Si todavía no terminó la consulta, mostramos un mensaje de cargando */
                            <p>Cargando los libros, por favor espere...</p>
                        ) : error ? (
                            /* Si hubo un error, mostramos un mensaje de error */
                            <p>Error al obtener los libros: {error}</p>
                        ) : (
                            <ProductosList productos={librosVisibles} />
                        )
                    }
                </section>
            )
        }
        </>

    );
}

export default ProductosContainer;