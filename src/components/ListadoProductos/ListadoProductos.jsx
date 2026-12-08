// ======= LISTADO PRODUCTOS =======
/* Componente para listar los productos en la sección de gestión de productos */
import styles from "./ListadoProductos.module.css";

function ListadoProductos({productos, onEditar, onEliminar}) {
    // Si no hay productos, mostramos un mensaje
    if(productos.length === 0) {
        return <p>No hay productos cargados.</p>;
    }
    // Mostramos todos los productos en forma de lista
    return (
        <ul className={styles.lista}>
            {productos.map((prod) => (
                <li key={prod.id} className={styles.item}>
                    <span>{prod.nombre}</span>
                    <span>${prod.precio}</span>
                    <span>Stock: {prod.stock}</span>
                    <span>{prod.descripcion}</span>
                    <span>{prod.oferta}</span>
                    <button type="button" onClick={() => onEditar(prod)}>Editar</button>
                    <button type="button" onClick={() => onEliminar(prod.id)}>Eliminar</button>
                </li>
            ))}
        </ul>
    );
}

export default ListadoProductos;