// ====== CAPA DE SERVICIOS ======
/* Este archivo contendrá la función para leer los datos de los integrantes del equipo en
Firestore, para evitar que el componente Equipo acceda directamente a la base de datos */

import { getDocs, collection } from "firebase/firestore";
import {db} from "../firebase/config.js";

// Función que lee todos los miembros del equipo
export async function leerEquipo() {
    // Obtenemos la referencia a la colección de equipo   
    const colRef = collection(db, "equipo");
    // Realizamos la consulta a la API de Firebase para obtener los miembros del equipo
    const resp = await getDocs(colRef);
    // Retornamos un array que contendrá los campos de los documentos de la colección
    // equipo, junto con el ID
    return resp.docs.map(doc => (
        {...doc.data(), id: doc.id}
    ));
}