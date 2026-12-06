// ======= HEADER =======
/* Componente que representa el encabezado de la página, donde se encuentran los enlaces a cada una de
las secciones de la página. Este componente es invocado por Layout */
import { Link } from "react-router-dom";
// Importamos el hook useCart para acceder al contexto
import { useCart } from "../../context/CarritoContext";
import styles from "./Header.module.css";

function Header() {
    // Obtenemos del contexto la función para obtener la cantidad de productos
    const {getCartQuantity} = useCart();
    const totalLibros = getCartQuantity();
    
    return (
        <header className={styles.header}>
            <div>
                <h1>GarBooks</h1>
                <nav>
                    {/* Enlaces a diferentes secciones de la página, definidas con el componente
                    <Link>, el cual reemplaza a la etiqueta*/}
                    <Link to="/" className={styles.header_links}>Inicio</Link>
                    <Link to="/libros" className={styles.header_links}>Nuestros libros</Link>
                    <Link to="/gestion" className={styles.header_links}>Gestionar libros</Link>
                    <Link to="/nosotros" className={styles.header_links}>Quiénes somos</Link>
                    <Link to="/contacto" className={styles.header_links}>Contacto</Link>
                    <Link to="/carrito" className={styles.header_links}>Carrito 🛒<span>{totalLibros}</span></Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;