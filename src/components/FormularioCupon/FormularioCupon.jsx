// ======= FORMULARIO-CUPÓN =======
/* Componente que se encarga de mostrar el formulario para agregar nuevos cupones */
import styles from "./FormularioCupon.module.css";

function FormularioCupon({datosForm, manejarCambioEnt, manejarEnvioForm}) {
    return (
        <div className={styles.form_container}>
            <form className={styles.form_cupon} onSubmit={manejarEnvioForm}>
                <h2>Agregar nuevo cupón</h2>
                <div>
                    <label htmlFor="codigo">Código:</label>
                    <input id="codigo" type="text" name="codigo" value={datosForm.codigo} placeholder="Ej. A824D"
                        minLength={4} maxLength={10} onChange={manejarCambioEnt} required
                    />
                </div>
                <div>
                    <label htmlFor="porcentaje">Porcentaje de descuento:</label>
                    <input id="porcentaje" type="number" name="porcentaje" value={datosForm.porcentaje} placeholder="Ej 25%" 
                        min={0} max={100} onChange={manejarCambioEnt} required
                    />
                </div>
                <div className={styles.btn_container}>
                    <button type="submit" className={styles.btn_crear}>Crear cupón</button>
                </div>
            </form>
        </div>
    );
}

export default FormularioCupon;