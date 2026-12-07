// ====== AUTH-CONTEXT ======
/* Contexto asociado a la autenticación, el cual permite que todos los componentes verifiquen si se inició sesión 
y accedan a las credenciales de usuario */
import { createContext, useContext, useState, useEffect } from "react";
import { auth, db } from "../firebase/config";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import {doc, getDoc} from "firebase/firestore";

// Creamos el contexto asociado a la autenticación
export const AuthContext = createContext();

// Consumidor (hook personalizado para acceder al contexto)
export function useAuth() {
    const context = useContext(AuthContext);

    if(!context) {
        throw new Error("useAuth debe utilizarse dentro de AuthProvider");
    }
    return context;
}

// Proveedor
export function AuthProvider({children}) {
    // Estado para guardar el usuario autenticado
    const [usuario, setUsuario] = useState(null);
    // Estado correspondiente a la carga de la página
    const [cargando, setCargando] = useState(true);

    // Función para hacer el inicio de sesión
    async function login(usuario, contraseña) {
        return await signInWithEmailAndPassword(auth, usuario, contraseña);
    }
    // Función para registrarse
    async function signup(usuario, contraseña) {
        return await createUserWithEmailAndPassword(auth, usuario, contraseña);
    }
    // Función para cerrar sesión
    async function logout() {
        await signOut(auth);
    }

    useEffect(() => {
        // El proveedor estará observando el cambio de estado de la autorización
        // La llamada a onAuthStateChanged se guarda en una variable (función anónima)
        const unsubscribe = onAuthStateChanged(
            auth,
            async (usuarioActual) => {
                try {
                    if(usuarioActual) {
                        // Si el usuario existe, lo buscamos en la colección usuarios de la base de datos
                        const userRef = doc(
                            db,
                            "usuarios",
                            usuarioActual.uid
                        );
                        // Intentamos obtener el documento asociado al usuario para obtener su rol
                        const userSnap = await getDoc(userRef);
                        let rol, nombre;
                        if(userSnap.exists()) {
                            // Obtenemos el rol y el nombre del usuario
                            rol = userSnap.data().rol;
                            nombre = userSnap.data().nombre;
                        }
                        // Agregamos el rol y el nombre al estado del usuario
                        setUsuario({
                            ...usuarioActual,
                            rol,
                            nombre
                        });
                    }
                    else {
                        setUsuario(null);
                    }
                }
                catch(error) {
                    console.error("Error al obtener el usuario: ", error);
                    setUsuario(null);
                }
                finally {
                    setCargando(false);
                }
            }
        );
        
        return () => unsubscribe();
    }, []);
    // Estados y funciones del contexto
    const value = {
        usuario,
        cargando,
        login,
        signup,
        logout
    };
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}