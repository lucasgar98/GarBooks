// ======= HEADER =======
/* Componente que representa el encabezado de la página, donde se encuentran los enlaces a cada una de
las secciones de la página. Este componente es invocado por Layout */
import { Link } from "react-router-dom";
// Importamos el hook useCart para acceder al contexto
import { useCart } from "../../context/CarritoContext";
import styles from "./Header.module.css";
import { useAuth } from "../../context/AuthContext";

function Header() {
    // Obtenemos del contexto la función para obtener la cantidad de productos
    const {getCartQuantity} = useCart();
    const totalLibros = getCartQuantity();
    // Traemos del contexto el estado del usuario (user) y la función para cerrar sesión (logout)
    const { usuario, logout } = useAuth();
    
    return (
        <header className={styles.header}>
            <div>
                <h1 className={styles.titulo}>GarBooks</h1>
                <nav>
                    {/* Enlaces a diferentes secciones de la página, definidas con el componente
                    <Link>, el cual reemplaza a la etiqueta*/}
                    <Link to="/" className={styles.header_links}>Inicio</Link>
                    <Link to="/libros" className={styles.header_links}>Nuestros libros</Link>
                    <Link to="/nosotros" className={styles.header_links}>Quiénes somos</Link>
                    <Link to="/carrito" className={styles.link_carrito}>
                        <span className={styles.icono_carrito}>🛒</span>
                        <span className={styles.total_libros}>{totalLibros}</span>
                    </Link>
                    {/* Hacemos un renderizado condicional, de manera que si el usuario inició sesión, se
                    muestra su nombre en el header junto con la opción de cerrar sesión. En cambio, si no inició
                    sesión, mostramos sólo la opción de iniciar sesión */}
                    {
                        usuario ? (
                            <>
                                <span className={styles.texto_user}>¡Hola, {usuario.nombre}!</span>
                                {usuario.rol === "administrador" && (
                                    <> 
                                        <Link to="/gestion" className={styles.header_links}>
                                            Gestionar libros
                                        </Link>
                                        <Link to="/cupones" className={styles.header_links}>
                                            Gestionar cupones
                                        </Link>
                                    </>
                                )}
                                <button className={styles.btn_logout} onClick={logout}>Cerrar sesión</button>
                            </>
                        ) : (
                            <Link to="/login" className={styles.header_links}>
                                Iniciar sesión
                            </Link>
                        )
                    }   
                </nav>
            </div>
        </header>
    );
}

export default Header;