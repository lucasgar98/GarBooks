// ======= LAYOUT =======
/* Componente contenedor que va a permitir incluir componentes hijos (children), cada uno con su propia
función. Estos componentes hijos representan el contenido principal de la página, por lo que van dentro
de la etiqueta main. Este componente será invocado por el componente App, y a su vez invocará al
header (encabezado) y al footer (pie de página) */
import Header from "../Header/Header.jsx";
import Footer from "../Footer/Footer.jsx";
// Importamos el componente Outlet, el cual reemplaza al children y renderiza aquellos componentes que
// estén relacionados con la URL  a través del sistema de rutas
import { Outlet } from "react-router-dom";

function Layout({children}) {
    
    return (
        <>
            <Header /> {/* Header*/}
            <main>
                {/* Renderizamos el contenido principal de la ruta activa a través del Outlet */}
                <Outlet />
            </main>
            <Footer /> {/*Footer */}
        </>
    );
}

export default Layout;