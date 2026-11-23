// ======= HEADER =======
/* Componente que representa el encabezado de la página, donde se encuentran los enlaces a cada una de
las secciones de la página. Este componente es invocado por Layout */
import { Link } from "react-router-dom";
// Importamos el hook useCart para acceder al contexto
import { useCart } from "../../context/CarritoContext";

function Header() {
    // Obtenemos del contexto la función para obtener la cantidad de productos
    const {getCartQuantity} = useCart();
    const totalLibros = getCartQuantity();
    
    return (
        <header style={{backgroundColor: "#eeb845cf"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <h1>GarBooks</h1>
                <nav style={{display: "flex", gap: "20px"}}>
                    {/* Enlaces a diferentes secciones de la página, definidas con el componente
                    <Link>, el cual reemplaza a la etiqueta*/}
                    <strong><Link to="/" style={{textDecoration: "none", color: "var(--text)" }}>Inicio</Link></strong>
                    <strong><Link to="/libros" style={{textDecoration: "none", color: "var(--text)"}}>Nuestros libros</Link></strong>
                    <strong><Link to="/alta" style={{textDecoration: "none", color: "var(--text)"}}>Agregar libro</Link></strong>
                    <strong><Link to="/nosotros" style={{textDecoration: "none", color: "var(--text)"}}>Quiénes somos</Link></strong>
                    <strong><Link to="/contacto" style={{textDecoration: "none", color: "var(--text)"}}>Contacto</Link></strong>
                    <strong><Link to="/carrito" style={{textDecoration: "none", color: "var(--text)"}}>Carrito 🛒<span>{totalLibros}</span></Link></strong>
                </nav>
            </div>
        </header>
    );
}

export default Header;