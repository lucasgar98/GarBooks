// ====== CAPA DE SERVICIOS ======
/* Este archivo contendrá las funciones para crear o eliminar cupones en la base de datos
de Firestore */
import { getDocs, collection, addDoc, deleteDoc, doc } from "firebase/firestore";
import {db} from "../firebase/config.js";

// Función que lee todos los cupones
async function leerCupones() {
    // Obtenemos la referencia a la colección de cupones  
    const colRef = collection(db, "cupones");
    // Realizamos la consulta a la API de Firebase para obtener todos los cupones
    const resp = await getDocs(colRef);
    // Retornamos un array que contendrá los campos de los documentos de la colección
    // cupones, junto con el ID
    return resp.docs.map(doc => (
        {...doc.data(), id: doc.id}
    ));
}

// Función para crear un nuevo cupón
async function crearCupon(cupon) {
    // Obtenemos la referencia a la colección de cupones  
    const colRef = collection(db, "cupones");
    // Creamos el documento
    await addDoc(colRef, cupon);
}

// Función para eliminar un cupón
async function eliminarCupon(id) {
    // Quitamos los espacios en blanco al comienzo y al final del ID
    const idLimpio = id.trim();
    // Creamos una referencia al documento
    const docRef = doc(db, "cupones", idLimpio);
    // Eliminamos el documento
    await deleteDoc(docRef);
}

export {leerCupones, crearCupon, eliminarCupon};