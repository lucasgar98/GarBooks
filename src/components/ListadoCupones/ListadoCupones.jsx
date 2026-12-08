// ======= LISTADO CUPONES =======
/* Componente para listar los cupones en la sección de gestión de cupones */
import styles from "./ListadoCupones.module.css";

function ListadoCupones({ cupones, onEliminar }) {
    // Si no hay cupones, mostramos un mensaje
    if (cupones.length === 0) {
        return <p>No hay cupones cargados.</p>;
    }
    // Mostramos todos los cupones en forma de lista
    return (
        <div className={styles.lista_container}>
            <ul className={styles.lista}>
                {cupones.map((cupon) => (
                    <li key={cupon.id} className={styles.item}>
                        <span>Código: {cupon.codigo}</span>
                        <span>Descuento: {cupon.porcentaje}%</span>
                        <button type="button" onClick={() => onEliminar(cupon.id)}>Eliminar</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ListadoCupones;