// ======= GESTION =======
/* Componente que se encarga de la gestión de productos. Permite agregar un nuevo libro, así como
también editar o eliminar un libro ya existente. Dichas operaciones sólo podrán ser realizadas por
el usuario administrador. El componente muestra un formulario que se utilizará tanto para agregar un nuevo libro como para
editar un libro ya existente, y debajo muestra la lista de productos guardados en la base de datos */
import styles from "./Gestion.module.css";
import { useState, useEffect } from "react";
import { leerLibros, crearLibro, actualizarLibros, eliminarLibro } from "../../services/productServices.js";
import FormularioProducto from "../FormularioProducto/FormularioProducto.jsx";
import ListadoProductos from "../ListadoProductos/ListadoProductos.jsx";

function Gestion() {
    // Estado inicial del formulario (todos los campos inicialmente están vacíos)
    const estadoInicialForm = {
        id: "",
        nombre: "",
        precio: "",
        stock: "",
        imagen: "",
        descripcion: "",
        oferta: false
    };
    // Creamos un estado para guardar los productos
    const [productos, setProductos] = useState([]);
    // Creamos un estado para guardar el error
    const [error, setError] = useState(null);
    // Creamos un estado para guardar el tiempo que tarda el fetch en obtener la respuesta
    const [cargando, setCargando] = useState(true);
    // Estado que guarda los datos del formulario
    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    // Estado que guarda el producto que se va a editar
    //const [prodAEditar, setProdAEditar] = useState(null);
    // Estado que indica si se está editando o agregando un producto
    const [modoForm, setModoForm] = useState("agregar");

    // Llamamos a useEffect para hacer la consulta a Firebase
    useEffect(() => {
        // Definimos una función asincrónica que leerá los libros y los guardará en el
        // estado de productos
        async function cargarLibros() {
            try {
                const libros = await leerLibros();
                // Actualizamos el estado de productos con la lista de libros
                setProductos(libros);
            }
            catch (error) {
                console.error("Error al obtener los libros: ", error);
                setError(error.message);
            }
            finally {
                // Ponemos en false el estado cargando, para indicar que ya se recibió la respuesta
                setCargando(false);
            }
        }
        // Llamamos a la función asincrónica definida anteriormente
        cargarLibros();
    });
    // ====== CALLBACKS PARA MANEJAR EVENTOS ======
    // Callback que se ejecuta cuando cambian alguno de los campos del formulario
    const manejarCambio = (evento) => {
        // Extraemos los atributos name (nombre que identifica al campo), value (valor del campo),
        // type (tipo de campo) y checked (atributo del checkbox)
        const { name, value, type, checked } = evento.target;
        // Actualizamos el estado del formulario a partir del estado anterior
        setDatosForm((formAnt) => (
            {
                ...formAnt,
                [name]: type === "checkbox" ? checked : value
            }
        ));
    }
    // Callback que se ejecuta cuando se desea editar un libro
    const manejarEditar = (producto) => {
        //setProdAEditar({...producto});
        setDatosForm({ ...producto });
        setModoForm("editar");
    }
    // Función que se ejecuta cuando decidimos cancelar la edición
    const cancelarEdicion = () => {
        //setProdAEditar(null);
        setDatosForm(estadoInicialForm);
        setModoForm("agregar");
    }
    // Callback que se ejecuta cuando se presiona el botón de eliminar produdcto
    const manejarEliminar = async (id) => {
        // Abrimos un modal de confirmación en la ventana del navegador
        const confirmar = window.confirm("¿Está seguro que desea eliminar este libro?");

        if (!confirmar) {
            return;
        }

        try {
            // Borramos el libro
            await eliminarLibro(id);
            // Actualizamos el array de productos, quitando el libro eliminado
            setProductos((prodAnt) => prodAnt.filter((prod) => prod.id !== id));

            /*if(prodAEditar.id === id) {
                setProdAEditar(null);
            } */
            alert("Libro eliminado correctamente");
        }
        catch (error) {
            console.error(error);
            alert("No se pudo eliminar el libro");
        }
    }
    // Callback que se ejecuta al enviar el formulario para agregar un nuevo producto
    const manejarEnvio = async (evento) => {
        // Evitamos la acción por defecto (recargar toda la página)
        evento.preventDefault();
        // Creamos un objeto para guardar los campos del formulario
        const libro = {
            id: datosForm.id.trim(),
            nombre: datosForm.nombre.trim(),
            precio: Number(datosForm.precio),
            stock: Number(datosForm.stock),
            imagen: datosForm.imagen.trim(),
            descripcion: datosForm.descripcion.trim(),
            oferta: datosForm.oferta
        };
        // Validamos los campos del formulario
        if (!libro.id || !libro.nombre || datosForm.precio.trim() === "" ||
            !Number.isFinite(libro.precio) || libro.precio <= 0 ||
            datosForm.stock.trim() === "" || !Number.isFinite(libro.stock) ||
            !Number.isInteger(libro.stock) || libro.stock < 0) {
            alert("Verifique los datos ingresados");
            return;
        }
        // Creamos el producto
        try {
            if (modoForm === "editar") {
                // Actualizamos el libro en la base de datos
                const libroAct = await actualizarLibros(libro);
                //const prodActualizado = await updateProd(producto);
                // Actualizamos la lista de libros, modificando solamente aquellos productos que
                // fueron actualizados
                setProductos((prodAnt) =>
                    prodAnt.map((prod) =>
                        prod.id === libroAct.id ? libroAct : prod
                    )
                );
                // Cambiamos el modo del formulario a agregar
                setModoForm("agregar");
                // Ponemos en null el producto a editar, porque ya lo actualizamos
                //setProdAEditar(null);
                alert("Libro actualizado correctamente");
            }
            else if (modoForm === "agregar") {
                // Creamos el libro
                const libroCreado = await crearLibro(libro);
                if (!libroCreado) {
                    // Si el libro no fue creado, es porque ya existe
                    alert("Ya existe un libro con ese ID");
                    return;
                }
                // Actualizamos el estado de producto, pasándole a la función setProductos
                // una función que actualiza el estado a partir del estado anterior (crea un array con
                // los libros anteriores más el nuevo libro)
                setProductos((prodAnt) => [...prodAnt, libroCreado]);
                alert("Libro creado correctamente");
            }
            // Volvemos el formulario a su estado inicial
            setDatosForm(estadoInicialForm);
        }
        catch (error) {
            console.error(error);
            alert("No se pudo guardar el libro");
        }
    }

    if (cargando) {
        // Si todavía no terminó la consulta, mostramos un mensaje de cargando
        return <p>Cargando productos, por favor espere...</p>
    }
    if (error) {
        // Si hubo un error, mostramos un mensaje de error
        return <p>Error: {error}</p>
    }
    return (
        <>
            <section className={styles.gestion_container}>
                <h1>Gestión de libros</h1>
                <FormularioProducto
                    datosForm={datosForm}
                    manejarEnvioForm={manejarEnvio}
                    manejarCambioEnt={manejarCambio}
                    modoForm={modoForm}
                    onCancelar={cancelarEdicion}
                />
            </section>
            <section className={styles.lista_libros}>
                <h2>Lista de libros</h2>
                <ListadoProductos
                    productos={productos}
                    onEditar={manejarEditar}
                    onEliminar={manejarEliminar}
                />
            </section>
        </>
    );
}

export default Gestion;