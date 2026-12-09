// ======= FORMULARIO-PRODUCTO =======
/* Componente presentacional que se encargará de mostrar el formulario en la página. Recibe como props las
entradas del formulario así como también los callbacks para manejar los eventos asociados al formulario. Es
invocado por el componente contenedor asociado al formulario */
import styles from "./FormularioProducto.module.css";

function FormularioProducto({ datosForm, manejarCambioEnt, manejarEnvioForm, modoForm, onCancelar }) {

    return (
        <div className={styles.form_container}>
            <form className={styles.form_producto} onSubmit={manejarEnvioForm}>
                <h2>{modoForm === "agregar" ? "Agregar nuevo libro" : "Editar libro"}</h2>
                <div>
                    <label htmlFor="id">ID:</label>
                    <input id="id" type="text" name="id" value={datosForm.id} placeholder="Ej. 2345"
                        disabled={modoForm === "editar" ? true : false} required
                        onChange={manejarCambioEnt} />
                </div>
                <div>
                    <label htmlFor="nombre" className={styles.label_form}>Nombre del libro: </label>
                    <input id="nombre" type="text" name="nombre" value={datosForm.nombre} placeholder="Ej. Un Mundo Inmenso"
                        required onChange={manejarCambioEnt} />
                </div>
                <div>
                    <label htmlFor="precio">Precio ($): </label>
                    <input id="precio" type="number" name="precio" value={datosForm.precio} placeholder="Ej. 20000"
                        required min="1000" step="1" onChange={manejarCambioEnt} />
                </div>
                <div>
                    <label htmlFor="stock">Stock: </label>
                    <input id="stock" type="number" name="stock" value={datosForm.stock} placeholder="Ej. 10"
                        required min="0" step="1" onChange={manejarCambioEnt} />
                </div>
                <div>
                    <label htmlFor="imagen">Imagen (URL): </label>
                    <input id="imagen" type="url" name="imagen" value={datosForm.imagen} placeholder="https://..."
                        onChange={manejarCambioEnt} />
                </div>
                <div>
                    <label htmlFor="descripcion">Descripción del libro: </label>
                    <textarea id="descripcion" name="descripcion" value={datosForm.descripcion} placeholder="Ej. 3° libro de Un Mundo Inmenso..."
                        maxLength={300} onChange={manejarCambioEnt} />
                </div>
                <div className={styles.checkbox_group}>
                    <label htmlFor="oferta">Libro en oferta: </label>
                    <input id="oferta" type="checkbox" name="oferta" checked={datosForm.oferta}
                        onChange={manejarCambioEnt} />
                </div>
                <div className={styles.btn_container}>
                    {
                        modoForm === "agregar" ? (
                            <button type="submit" className={styles.btn_guardar}>
                                Guardar libro
                            </button>
                        ) : modoForm === "editar" && (
                            <>
                                <button type="submit" className={styles.btn_actualizar}>
                                    Actualizar libro
                                </button>
                                <button onClick={onCancelar} className={styles.btn_cancelar}>
                                    Cancelar edición
                                </button>
                            </>
                        )
                    }
                </div>
            </form>
        </div>
    );
}

export default FormularioProducto;