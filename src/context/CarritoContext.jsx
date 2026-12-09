// ====== CARRITO-CONTEXT ======
/* Componente para crear un contexto asociado al carrito, lo que nos va a permitir guardar de
forma global la cantidad de productos en el carrito para que pueda ser accedido por varios componentes */
import { useState, useContext, useEffect, createContext } from "react";

// Variables que se guardan en el localStorage del navegador
const STORAGE_CARRITO_KEY = "garbooks_carrito";
const STORAGE_CUPON_KEY = "garbooks_cupon";

// Creamos el contexto asociado al carrito llamando a la función createContext
// Debemos exportar esta variable para que el contexto esté disponible para otros componentes
const CarritoContext = createContext();

// Consumidor (usa el contexto creado anteriormente)
// Creamos un hook personalizado para facilitar el consumo del contexto en cualquier componente.
// De esta manera, evitamos tener que llamar a useContext cada vez que utilizamos el contexto
function useCart() {
    const context = useContext(CarritoContext);
    if (!context) {
        // Si se intenta usar el contexto fuera del proveedor (CarritoProvider) saltará un error
        throw new Error("Error: useCart no puede usarse fuera del proveedor");
    }
    return context;
}

// Proveedor (etiqueta que va a envolver el App)
// Incluye el estado global del carrito y funciones para realizar modificaciones a ese carrito
function CarritoProvider({ children }) {
    // Estado para guardar los productos que se van agregando al carrito. Se inicializa 
    // leyendo la clave de localStorage que almacena el carrito, de manera que no se pierda el
    // estado del carrito al recargar la página
    const [carrito, setCarrito] = useState(() => {
        try {
            const carritoGuardado = localStorage.getItem(STORAGE_CARRITO_KEY);
            return carritoGuardado ? JSON.parse(carritoGuardado) : [];
        } 
        catch (error) {
            console.error("Error al leer el carrito de localStorage:", error);
            return [];
        }
    });
    // Estado para guardar el cupón de descuento aplicado actualmente (null si no hay ninguno)
    // Al igual que el estado del carrito, se inicializa leyendo la clave de localStorage que almacena
    // el cupón, de manera que no se pierda el estado del cupón al recargar la página
    const [cuponAplicado, setCuponAplicado] = useState(() => {
        try {
            const cuponGuardado = localStorage.getItem(STORAGE_CUPON_KEY);
            return cuponGuardado ? JSON.parse(cuponGuardado) : null;
        } 
        catch (error) {
            console.error("Error al leer el cupón de localStorage:", error);
            return null;
        }
    });

    // Sincronizamos el carrito con localStorage cada vez que cambia mediante useEffect, ya que 
    // se trata de una operación externa al componente
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_CARRITO_KEY, JSON.stringify(carrito));
        } catch (error) {
            console.error("Error al guardar el carrito en localStorage:", error);
        }
    }, [carrito]);

    // Sincronizamos el cupón aplicado con localStorage cada vez que cambia mediante useEffect, ya que
    // se trata de una operación externa al componente
    useEffect(() => {
        try {
            if (cuponAplicado) {
                localStorage.setItem(STORAGE_CUPON_KEY, JSON.stringify(cuponAplicado));
            } else {
                localStorage.removeItem(STORAGE_CUPON_KEY);
            }
        } catch (error) {
            console.error("Error al guardar el cupón en localStorage:", error);
        }
    }, [cuponAplicado]);

    // Función para agregar un producto al carrito. Recibe como parámetros el producto y la cantidad
    function addToCart(producto, cantidad) {
        if (cantidad <= 0) {
            return;
        }
        // Stock máximo leído de la base de datos
        const stockMaximo = producto.stock;
        // Buscamos el ítem en el carrito, para verificar si ya existe
        const itemEnCarrito = carrito.find(item => item.id === producto.id);
        if (itemEnCarrito) {
            // Si el producto ya existe en el carrito, actualizamos su cantidad
            const nuevaCantidad = item.cantidad + cantidad;
            const cantidadValida = stockMaximo > 0 ? Math.min(nuevaCantidad, stockMaximo) : nuevaCantidad;
            const carritoActualizado = carrito.map(item =>
                item.id === producto.id
                    ? { ...item, cantidad: cantidadValida }
                    : item
            );
            setCarrito(carritoActualizado);
        }
        else {
            // En caso que el producto no exista, le pasamos a setCarrito una función actualizadora que 
            // recibe como parámetro el estado anterior del carrito. Dicha función agrega un nuevo 
            // producto al estado anterior del carrito
            setCarrito(carritoPrevio => [...carritoPrevio, { ...producto, cantidad }]);
        }
    }
    // Función para actualizar la cantidad de un ítem directamente desde el carrito
    function updateItemQuantity(prodId, nuevaCantidad) {
        if (nuevaCantidad <= 0) {
            // Si la nueva cantidad es menor a 0, quitamos el libro del carrito
            removeItem(prodId);
            return;
        }
        setCarrito(carritoPrevio =>
            carritoPrevio.map(item => {
                if (item.id !== prodId) {
                    return item;
                }
                const stockMaximo = item.stock;
                const cantidadValida =
                    stockMaximo > 0 ? Math.min(nuevaCantidad, stockMaximo) : nuevaCantidad;
                return { ...item, cantidad: cantidadValida };
            })
        );
    }
    // Función para vaciar el carrito y quitar el cupón aplicado
    function clearCart() {
        setCarrito([]);
        setCuponAplicado(null);
    }
    // Función para eliminar un ítem específico del carrito
    function removeItem(prodId) {
        // Actualizamos el carrito, quitando el producto con el ID pasado como argumento
        const carritoActualizado = carrito.filter(item => item.id !== prodId);
        setCarrito(carritoActualizado);
        if (carritoActualizado.length === 0) {
            setCuponAplicado(null);
        }
    }
    // Función que verifica si un producto ya está en el carrito
    function isInCart(prodId) {
        return carrito.some(item => item.id === prodId);
    }
    // Función que devuelve la cantidad de un producto específico. Recibe como argumento el ID
    // del producto específico
    function getItemQuantity(prodId) {
        const itemEnCarrito = carrito.find(item => item.id === prodId);
        return itemEnCarrito ? itemEnCarrito.cantidad : 0;
    }
    // Función que devuelve la cantidad total de productos
    function getCartQuantity() {
        const totalProductos = carrito.reduce((total, item) => total + item.cantidad, 0);
        return totalProductos;
    }
    // Función que calcula el precio total de todos los productos (sin descuento)
    function getCartTotal() {
        const totalCarrito = carrito.reduce((total, item) => total + Number(item.precio) * item.cantidad, 0);
        return totalCarrito;
    }
    // Funciones para aplicar y quitar cupón de descuento
    function aplicarCupon(cupon) {
        setCuponAplicado(cupon);
    }
    function quitarCupon() {
        setCuponAplicado(null);
    }
    // Calcula el monto descontado según el porcentaje del cupón aplicado
    function getDescuento() {
        if (!cuponAplicado) {
            // Si no hay ningún cupón de descuento, retornamos 0
            return 0;
        }
        // Obtenemos el subtotal sin descuento
        const subtotal = getCartTotal();
        // Obtenemos el porcentaje de descuento
        const porcentaje = Number(cuponAplicado.porcentaje) || 0;
        // Retornamos el monto que se debe descontar al subtotal para obtener el total con descuento
        return Number(((subtotal * porcentaje) / 100).toFixed(2));
    }
    // Calcula el total final luego de aplicar el descuento
    function getTotalConDescuento() {
        // El total con descuento se obtiene restándole al subtotal el monto de descuento
        const totalFinal = getCartTotal() - getDescuento();
        return Math.max(0, Number(totalFinal.toFixed(2)));
    }

    // El proveedor retorna un componente que contiene el estado del carrito junto
    // con las funciones para realizar operaciones sobre ese carrito
    return (
        <CarritoContext.Provider
            value={{
                carrito,
                cuponAplicado,
                addToCart,
                updateItemQuantity,
                clearCart,
                removeItem,
                isInCart,
                getItemQuantity,
                getCartQuantity,
                getCartTotal,
                aplicarCupon,
                quitarCupon,
                getDescuento,
                getTotalConDescuento
            }}
        >
            {children} {/* Aseguramos que todo lo que envuelva CarritoProvider pueda acceder al carrito */}
        </CarritoContext.Provider>
    );
}

export { CarritoContext, useCart, CarritoProvider };