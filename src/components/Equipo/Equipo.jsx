// ======= EQUIPO =======
/* Componente que muestra los miembros del equipo de desarrollo. Se renderiza cuando se hace click en el
enlace Quiénes somos */
import styles from "./Equipo.module.css";
import { useState, useEffect } from "react";
import { leerEquipo } from "../../services/equipoServices";

function Equipo() {
    // Estado para guardar los integrantes del equipo
    const [equipo, setEquipo] = useState([]);
    // Creamos un estado para guardar el error
    const [error, setError] = useState(null);
    // Creamos un estado para indicar si la página está a la espera de una respuesta.
    // Esta variable arranca en true y se pone en false cuando se recibe la respuesta
    const [cargando, setCargando] = useState(true);

    // Llamamos a useEffect para hacer una consulta a Firebase, la cual es una operación externa al componente
    useEffect(() => {
        // Obtenemos los integrantes del equipo de la base de datos
        leerEquipo()
            .then((eq) => {
                // Actualizamos el estado de equipo
                setEquipo(eq);
            })
            .catch((error) => {
                console.error("Error al obtener el equipo: ", error);
                setError(error);
            })
            .finally(() => {
                // Ponemos en false el estado cargando, para indicar que ya se recibió la respuesta
                setCargando(false);
            });
    }, []);

    return (
        <>
            <section className={styles.sec_nosotros}>
                <h1>Sobre nosotros</h1>
                <p className={styles.p_nosotros}>
                    Somos una tienda de libros usados online que ofrece grandes títulos a precios increíbles. Decidimos poner esta tienda
                    para vender libros que teníamos guardados en casa y que no leíamos hacía tiempo. En lugar de conservar esos libros,
                    consideramos que la mejor opción era sacarles rédito y desprenderse de ellos para que otros puedan aprovecharlos.
                </p>
                <p className={styles.p_nosotros}>
                    En nuestra tienda ofrecemos libros de varios géneros, incluyendo colecciones viejas publicadas por diarios Clarín y La
                    Nación, libros universitarios de medicina, libros de autoayuda, arte, historia, y mucho más. Iremos publicando más libros
                    con el paso del tiempo, por lo que nuestro catálogo se renueva continuamente.
                </p>
            </section>
            <section>
                <h2>Nuestro equipo</h2>
                {/* Hacemos un renderizado condicional, para mostrar mensajes de cargando y error */}
                {
                    cargando ? (
                        <p>Cargando equipo, por favor espere...</p>
                    ) : error ? (
                        <p>Error al obtener el equipo: {error}</p>
                    ) : (
                        <div className={styles.team_card_container}>
                            {equipo.map((persona) => (
                                <div key={persona.id} className={styles.person_card}>
                                    <img src={persona.avatar} alt={`Avatar de ${persona.nombre}`} />
                                    <h3>{persona.nombre}</h3>
                                    <p className={styles.puesto}>{persona.puesto}</p>
                                    <p>{persona.email}</p>
                                </div>
                            ))}
                        </div>
                    )
                }
            </section>
        </>
    );
}

export default Equipo;