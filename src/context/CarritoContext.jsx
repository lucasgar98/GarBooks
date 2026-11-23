// ====== CARRITO-CONTEXT ======
/* Componente para crear un contexto asociado al carrito, lo que nos va a permitir guardar de
forma global la cantidad de productos en el carrito para que pueda ser accedido por varios componentes */
import { useState, useContext, createContext } from "react";

// Creamos el contexto asociado al carrito llamando a la función createContext
// Debemos exportar esta variable para que el contexto esté disponible para otros componentes
const CarritoContext = createContext();

// Consumidor (usa el contexto creado anteriormente)
// Creamos un hook personalizado para facilitar el consumo del contexto en cualquier componente.
// De esta manera, evitamos tener que llamar a useContext cada vez que utilizamos el contexto
function useCart() {
    const context = useContext(CarritoContext);
    if(!context) {
        // Si se intenta usar el contexto fuera del proveedor (CarritoProvider) saltará un error
        throw new Error("Error: useCart no puede usarse fuera del proveedor");
    }
    return context;
}

// Proveedor (etiqueta que va a envolver el App)
// Incluye el estado global del carrito y funciones para realizar modificaciones a ese carrito
function CarritoProvider({children}) {
    // Estado para guardar los productos que se van agregando al carrito
    const [carrito, setCarrito] = useState([]);
    // Función para agregar un producto al carrito. Recibe como parámetros el producto y la cantidad
    function addToCart(producto, cantidad) {
        // Buscamos el ítem en el carrito, para verificar si ya existe
        const itemEnCarrito = carrito.find(item => item.id === producto.id);
        if(itemEnCarrito) {
            // Si el producto ya existe en el carrito, agregamos un nuevo campo llamado cantidad,
            // para indicar cuántos productos hay en el carrito
            const carritoActualizado = carrito.map(item => {
                if(item.id === producto.id) {
                    item.cantidad += cantidad;
                }
                return item;
                }
            );
            // Guardamos el producto actualizado
            setCarrito(carritoActualizado);
        }
        else {
            // En caso que el producto no exista, le pasamos a setCart una función que recibe como
            // parámetro el estado anterior del carrito. Dicha función agrega un nuevo producto al
            // estado anterior del carrito
            setCarrito(carritoPrevio => [...carritoPrevio, { ...producto, cantidad }]);
        }
    }
    // Función para vaciar el carrito
    function clearCart () {
        setCarrito([]);
    }
    // Función para eliminar un ítem específico del carrito
    function removeItem (prodId) {
        // Actualizamos el carrito, quitando el producto con el ID pasado como argumento
        const carritoActualizado = carrito.filter(item => item.id !== prodId);
        setCarrito(carritoActualizado);
    }
    // Función que verifica si un producto ya está en el carrito
    function isInCart(prodId) {
        return carrito.some(item => item.id === prodId);
    }
    // Función que devuelve la cantidad de un producto específico. Recibe como argumento el ID
    // del producto específico
    function getItemQuantity (prodId) {
        const itemEnCarrito = carrito.find(item => item.id === prodId);
        return itemEnCarrito ? itemEnCarrito.cantidad : 0;
    }
    // Función que devuelve la cantidad total de productos
    function getCartQuantity () {
        const totalProductos = carrito.reduce((total, item) => total + item.cantidad, 0);
        return totalProductos;
    }
    // Función que calcula el precio total de todos los productos
    function getCartTotal () {
        const totalCarrito = carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);
        return totalCarrito;
    }

    // El proveedor retorna un componente que contiene el estado del carrito junto
    // con las funciones para realizar operaciones sobre ese carrito
    return (
    <CarritoContext.Provider
        value={{
            carrito,
            addToCart,
            clearCart,
            removeItem,
            isInCart,
            getItemQuantity,
            getCartQuantity,
            getCartTotal
        }}
    >
        {children} {/* Aseguramos que todo lo que envuelva CarritoProvider pueda acceder al carrito */}
    </CarritoContext.Provider>
    );   
}

export {CarritoContext, useCart, CarritoProvider};