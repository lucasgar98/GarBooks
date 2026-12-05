// ======= FOOTER =======
/* Componente que representa el pie de página, donde va el copyright. Es invocado por el componente
Layout */
import styles from "./Footer.module.css";

function Footer() {

    return (
        <footer className={styles.footer}>
            <p>Copyright 2026. Todos los derechos reservados.</p>
        </footer>
    );
}

export default Footer;