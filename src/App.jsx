// ======= APP =======
/* Componente que contiene toda la página web. Es invocado por el componente main para ser renderizado */

import './App.css';
import Layout from './components/Layout/Layout.jsx';
import ProductosContainer from './components/ProductosContainer/ProductosContainer.jsx';
import { Routes, Route } from 'react-router-dom';
import ProductoDetalle from './components/ProductoDetalle/ProductoDetalle.jsx';
import Carrito from './components/Carrito/Carrito.jsx';
import Gestion from './components/Gestion/Gestion.jsx';
import Login from './components/Login/Login.jsx';
import RutaProtegida from './components/RutaProtegida/RutaProtegida.jsx';

function App() {

    return (
        <Routes> {/* Componente que va a estar viendo qué pasa con la URL del navegador */}
            {/* Ruta "padre" de todas las otras rutas. Envuelve a todas las rutas de la página */}
            <Route element={<Layout />}>
                {/* Página de inicio */}
                <Route path="/" element={
                    <>
                        <section>
                            <h1>Bienvenidos a GarBooks</h1>
                            <p>La mejor tienda de libros online. Libros usados en excelente estado a precios increíbles.</p>
                        </section>
                        <section className="book_cards_section">
                            {/* Acá van las tarjetas de productos */}
                            <h2>Destacados de hoy</h2>
                            <ProductosContainer soloOferta={true} />
                        </section>
                    </>
                } />
                {/* Muestra todos los libros disponibles */}
                <Route path="/libros" element={
                    <section>
                        <h1>Nuestros libros</h1>
                        <p>Contamos con más de 50 títulos disponibles sobre distintos géneros. </p>
                        <ProductosContainer soloOferta={false} />
                    </section>
                } />
                {/* Permite gestionar los libros que ofrece la página */}
                <Route path="/gestion" element={
                    <RutaProtegida rolesPermitidos={"administrador"}>
                        <Gestion />
                    </RutaProtegida>
                } />
                {/* Muestra de qué trata la página, junto con los integrantes del equipo en tarjetas */}
                <Route path="/nosotros" element={
                    <section>
                        <h1>Sobre nosotros</h1>
                        <p>Somos una tienda de libros usados online que ofrece grandes títulos a precios increíbles.</p>
                    </section>
                } />
                {/* Permite enviar un formulario de contacto */}
                <Route path="/contacto" element={
                    <section>
                        <h1>Contactanos</h1>
                        <p>Comunicate con nosotros y te responderemos a la brevedad.</p>
                    </section>
                } />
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
