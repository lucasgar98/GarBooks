// ======= GESTION-CUPONES =======
/* Componente que se encarga de gestionar los cupones de descuento. Se renderiza al acceder a la sección
de gestión de cupones, la cual sólo estará disponible para los usuarios administradores. Se pueden
crear o eliminar cupones.
Al igual que el componente Gestion, muestra un formulario para agregar un nuevo cupón, y debajo una lista
de todos los cupones disponibles */
import styles from "./GestionCupones.module.css";
import { useEffect, useState } from "react";
import { eliminarCupon, leerCupones, crearCupon } from "../../services/cuponesServices";
import FormularioCupon from "../FormularioCupon/FormularioCupon";
import ListadoCupones from "../ListadoCupones/ListadoCupones";

function GestionCupones() {
    // Estado inicial del formulario (todos los campos inicialmente están vacíos)
    const estadoInicialForm = {
        codigo: "",
        porcentaje: 0.0,
    };
    // Estado para guardar la lista de cupones
    const [cupones, setCupones] = useState([]);
    // Creamos un estado para guardar el error
    const [error, setError] = useState(null);
    // Creamos un estado para guardar el tiempo que tarda el fetch en obtener la respuesta
    const [cargando, setCargando] = useState(true);
    // Estado que guarda los datos del formulario
    const [datosForm, setDatosForm] = useState(estadoInicialForm);

    // Llamamos a useEffect para hacer la consulta a Firebase
    useEffect(() => {
        // Obtenemos los cupones de la base de datos
        leerCupones()
            .then((cupon) => {
                // Actualizamos el estado que guarda los cupones
                setCupones(cupon);
            })
            .catch((error) => {
                console.error("Error al obtener los cupones: ", error);
                setError(error);
            })
            .finally(() => {
                // Ponemos en false el estado cargando, para indicar que ya se recibió la respuesta
                setCargando(false);
            });
    }, []);
    // ====== CALLBACKS PARA MANEJAR EVENTOS ======
    // Callback que se ejecuta cuando cambian alguno de los campos del formulario
    const manejarCambio = (evento) => {
        // Extraemos los atributos name (nombre que identifica al campo), value (valor del campo),
        // type (tipo de campo) y checked (atributo del checkbox)
        const { name, value } = evento.target;
        // Actualizamos el estado del formulario a partir del estado anterior
        setDatosForm((formAnt) => (
            {
                ...formAnt,
                [name]: value
            }
        ));
    }
    // Callback que se ejecuta cuando se presiona el botón de eliminar cupón
    const manejarEliminar = async (id) => {
        // Abrimos un modal de confirmación en la ventana del navegador
        const confirmar = window.confirm("¿Está seguro que desea eliminar este cupon?");

        if (!confirmar) {
            return;
        }

        try {
            // Borramos el libro
            await eliminarCupon(id);
            // Actualizamos el array de cupones, quitando el libro eliminado
            setCupones((cuponAnt) => cuponAnt.filter((cupon) => cupon.id !== id));

            alert("Cupón eliminado correctamente");
        }
        catch (error) {
            console.error(error);
            alert("No se pudo eliminar el cupón");
        }
    }
    // Callback que se ejecuta al enviar el formulario para agregar un nuevo producto
    const manejarEnvio = async (evento) => {
        // Evitamos la acción por defecto (recargar toda la página)
        evento.preventDefault();
        // Creamos un objeto para guardar los campos del formulario
        const cupon = {
            codigo: datosForm.codigo.trim(),
            porcentaje: Number(datosForm.porcentaje)
        }
        // Validamos los campos del formulario
        if (cupon.codigo === "" || cupon.porcentaje > 100 || cupon.porcentaje < 0) {
            alert("Verifique los datos ingresados");
            return;
        }
        try {
            // Creamos el cupón
            const nuevoCupon = await crearCupon(cupon);
            // Actualizamos el estado de cupones, pasándole a la función setCupones
            // una función que actualiza el estado a partir del estado anterior (crea un array con
            // los cupones anteriores más el nuevo cupón con su ID)
            setCupones((cuponAnt) => [...cuponAnt, nuevoCupon]);
            alert("Cupón creado correctamente");
            // Volvemos el formulario a su estado inicial
            setDatosForm(estadoInicialForm);
        }
        catch (error) {
            console.error(error);
            alert("No se pudo guardar el cupón");
        }
    }

    return (
        <>
            <section>
                <h1>Gestión de cupones</h1>
                <FormularioCupon
                    datosForm={datosForm}
                    manejarCambioEnt={manejarCambio}
                    manejarEnvioForm={manejarEnvio}
                />
            </section>
            <section className={styles.lista_cupones}>
                <h2>Listado de cupones</h2>
                {
                    cargando ? (
                        <p>Cargando cupones, por favor espere...</p>
                    ) : error ? (
                        <p>Error al obtener los cupones: {error}</p>
                    ) : (
                        <ListadoCupones
                            cupones={cupones}
                            onEliminar={manejarEliminar}
                        />
                    )
                }
            </section>
        </>
    );
}

export default GestionCupones;