// ======= LOGIN =======
/* Componente para el inicio de sesión. Muestra un formulario para ingresar el nombre de usuario 
y la contraseña */
import styles from "./Login.module.css";
import { useState } from "react";
import {getAuth, signInWithEmailAndPassword} from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Login () {
    // Estado para guardar el email
    const [email, setEmail] = useState("");
    // Estado para guardar la contraseña
    const [password, setPassword] = useState("");
    // Obtenemos una instancia de autenticación asociada con la aplicación de Firebase provista
    const auth = getAuth()
    // Función que permite navegar a una ruta determinada
    const navigate = useNavigate();
    // Manejador de inicio de sesión. Se ejecuta cada vez que se envía el formulario de inicio de sesión
    async function manejarLogin(evento) {
        // Evitamos la acción por defecto
        evento.preventDefault();
        try {
            // Obtenemos las credenciales del usuario
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            // Obtenemos el usuario
            const user = userCredential.user;
            console.log("Usuario logueado: ", user);
            // Navegamos a la página de inicio
            navigate("/");
        }
        catch(error) {
            console.error("Error al iniciar sesión: ", error.code);
            alert("No se pudo iniciar sesión");
        }
    }
    // Retornamos el formulario de inicio de sesión
    return (
        <section className={styles.login_section}>
                    <div className={styles.login_card}>
            <h2>Iniciar sesión</h2>
            <form className={styles.form_login} onSubmit={manejarLogin}>
                <input 
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input 
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit" className={styles.btn_login}>
                    Iniciar sesión
                </button>
            </form>
        </div>
        </section>

    );
}

export default Login;