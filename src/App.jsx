// ======= APP =======
/* Componente que contiene toda la página web. Es invocado por el componente main para ser renderizado */
import Layout from './components/Layout/Layout.jsx';
import ProductosContainer from './components/ProductosContainer/ProductosContainer.jsx';
import { Routes, Route } from 'react-router-dom';
import ProductoDetalle from './components/ProductoDetalle/ProductoDetalle.jsx';
import Carrito from './components/Carrito/Carrito.jsx';
import Gestion from './components/Gestion/Gestion.jsx';
import Login from './components/Login/Login.jsx';
import RutaProtegida from './components/RutaProtegida/RutaProtegida.jsx';
import Equipo from './components/Equipo/Equipo.jsx';
import GestionCupones from './components/GestionCupones/GestionCupones.jsx';

function App() {

    return (
        <Routes> {/* Componente que va a estar viendo qué pasa con la URL del navegador */}
            {/* Ruta "padre" de todas las otras rutas. Envuelve a todas las rutas de la página */}
            <Route element={<Layout />}>
                {/* Página de inicio */}
                <Route path="/" element={<ProductosContainer soloOferta={true} />} />
                {/* Muestra todos los libros disponibles */}
                <Route path="/libros" element={<ProductosContainer soloOferta={false} />} />
                {/* Permite gestionar los libros que ofrece la página */}
                <Route path="/gestion" element={
                    <RutaProtegida rolesPermitidos={"administrador"}>
                        <Gestion />
                    </RutaProtegida>
                } />
                {/* Permite gestionar los cupones de descuento */}
                <Route path="/cupones" element={
                    <RutaProtegida rolesPermitidos={"administrador"}>
                        <GestionCupones />
                    </RutaProtegida>
                } />
                {/* Muestra de qué trata la página, junto con los integrantes del equipo en tarjetas */}
                <Route path="/nosotros" element={<Equipo />} />
                {/* Muestra el detalle de un libro con un determinado ID */}
                <Route path="/libro/:id" element={<ProductoDetalle />} />
                {/* Permite acceder al carrito de compras */}
                <Route path="/carrito" element={<Carrito />} />
                {/* Ruta para el inicio de sesión */}
                <Route path="/login" element={<Login />} />
            </Route>
        </Routes>
    );
}

export default App;
