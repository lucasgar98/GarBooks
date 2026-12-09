// ====== CAPA DE SERVICIOS ======
/* Este archivo contendrá todas las funciones para hacer las operaciones CRUD sobre la
base de datos de Firestore, para evitar que los componentes tengan vinculación directa
con la base de datos */
import { getDocs, collection, getDoc, setDoc, doc, updateDoc, deleteDoc} from "firebase/firestore";
import {db} from "../firebase/config.js";

// Operación Read (lectura de libros)
async function leerLibros() {
    // Obtenemos la referencia a la colección de libros   
    const colRef = collection(db, "libros");
    // Realizamos la consulta a la API de Firebase para obtener los libros
    const resp = await getDocs(colRef);
    // Retornamos un array que contendrá los campos de los documentos de la colección
    // de libros, junto con el ID
    return resp.docs.map(doc => (
        {...doc.data(), id: doc.id}
    ));
}

// Operación leer (lee un libro con un determinado ID)
async function leerLibro(id) {
    // Quitamos los espacios en blanco al comienzo y al final del ID
    const idLimpio = id.trim();
    // Creamos una referencia al documento
    const docRef = doc(db, "libros", idLimpio);
    // Obtenemos el documento de la base de datos
    const docLibro = await getDoc(docRef);
    if (!docLibro.exists()) {
        return null;
    }
    // Retornamos el libro junto con el ID
    return {...docLibro.data(), id: idLimpio};            
}

// Operación Update (editar o actualizar un libro)
async function actualizarLibros(prod) {
    // Extraemos el ID y los datos del libro
    const {id, ...datosLibro} = prod;
    // Quitamos los espacios en blanco al comienzo y al final del ID
    const idLimpio = id.trim();
    // Creamos una referencia al documento
    const docRef = doc(db, "libros", idLimpio);
    // Actualizamos el documento
    await updateDoc(docRef, datosLibro);
    // Retornamos el documento actualizado, junto con su ID
    return {...datosLibro, id: idLimpio};
}

// Operación Create (crear libro)
async function crearLibro(prod) {
    // Extraemos el ID y los datos del libro
    const {id, ...datosLibro} = prod;
    // Quitamos los espacios en blanco al comienzo y al final del ID
    const idLimpio = id.trim();
    // Creamos una referencia al documento
    const docRef = doc(db, "libros", idLimpio);
    // Obtenemos el documento de la base de datos
    const docLibro = await getDoc(docRef);
    // Verificamos si el documento a crear existe
    if(docLibro.exists()) {
        // Si el documento ya existe, no lo creamos
        return null;
    }
    // Creamos el documento y lo retornamos junto con su ID
    await setDoc(docRef, datosLibro);
    return {...datosLibro, id: idLimpio};
}

// Operación Delete (eliminar)
async function eliminarLibro(id) {
    // Quitamos los espacios en blanco al comienzo y al final del ID
    const idLimpio = id.trim();
    // Creamos una referencia al documento
    const docRef = doc(db, "libros", idLimpio);
    // Eliminamos el documento
    await deleteDoc(docRef);
}

export {leerLibros, leerLibro, actualizarLibros, crearLibro, eliminarLibro};