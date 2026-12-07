// ======= RUTA PROTEGIDA =======
/* Componente para proteger una ruta, evitando que sea accedida por todos los usuarios. Recibe
como prop los roles que tienen permitido acceder a tal ruta */
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function RutaProtegida({children, rolesPermitidos = []}) {
    // Traemos de AuthContext el estado de usuario y el estado de cargando
    const {usuario, cargando} = useAuth();

    if(cargando) {
        // Si está cargando la página, mostramos un mensaje
        return <p>Verificando sesión...</p>
    }
    if(!usuario) {
        // Si no hay usuario registrado, vamos a la página de inicio de sesión
        return <Navigate to="/login" replace />
    }
    if(rolesPermitidos.length > 0 && !rolesPermitidos.includes(usuario.rol)) {
        // Si el rol del usuario no coincide con alguno de los roles permitidos,
        // vamos a la página de inicio de sesión
        return <Navigate to="/login" replace />;
    }
    // Si el usuario existe y tiene un rol, retornamos el children (la ruta a proteger)
    return children;
}

export default RutaProtegida;