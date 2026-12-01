import { motion, type Variants } from "motion/react";

/**
 * Variantes del contenedor principal.
 * Escalonan la entrada de los hijos (h1, p y botones) 0.08s entre sí.
 */
const contenedor: Variants = {
    oculto: {},
    visible: {
        transition: { staggerChildren: 0.08, delayChildren: 0.05 },
    },
};

/**
 * Variantes del título: entra desde abajo con escala y desenfoque que se aclara.
 */
const titulo: Variants = {
    oculto: { opacity: 0, y: 40, scale: 0.92, filter: "blur(10px)" },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: { duration: 0.45, ease: "easeOut" },
    },
};

/**
 * Variantes de la descripción: fundido rápido desde abajo.
 */
const descripcion: Variants = {
    oculto: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: "easeOut" },
    },
};

/**
 * Variantes del bloque de botones: entran con efecto rebote (spring).
 */
const botones: Variants = {
    oculto: { opacity: 0, y: 30, scale: 0.8 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", stiffness: 350, damping: 16 },
    },
};

/**
 * Genera las variantes de una tarjeta.
 * Entra desde un lado con rebote y se queda fija (sin animación en bucle).
 * @param x - Desplazamiento horizontal inicial (negativo = desde la izquierda).
 * @param y - Desplazamiento vertical inicial (negativo = desde arriba).
 * @param delay - Retardo para que cada tarjeta entre en un momento distinto.
 */
const variantesCard = (x: number, y: number, delay: number): Variants => ({
    oculto: { opacity: 0, x, y, scale: 0.7 },
    visible: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        // Entrada rápida con rebote, una sola vez
        transition: {
            opacity: { duration: 0.3, delay },
            x: { type: "spring", stiffness: 180, damping: 14, delay },
            y: { type: "spring", stiffness: 180, damping: 14, delay },
            scale: { type: "spring", stiffness: 220, damping: 14, delay },
        },
    },
});

/**
 * Sección Home (hero) de Distribuciones DanielSur.
 * Se anima al hacer scroll cuando entra en pantalla (solo la primera vez).
 */
export const Home = () => {
    return (
        // Contenedor: al entrar en el viewport propaga "oculto" → "visible" a los hijos
        <motion.section
            className="home"
            id="home"
            variants={contenedor}
            initial="oculto"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
        >
            {/* Título principal: el span entra junto al resto del h1 */}
            <motion.h1 variants={titulo}>
                Tu barra siempre <span>llena.</span>
            </motion.h1>

            {/* Descripción */}
            <motion.p variants={descripcion}>
                Distribuciones DanielSur, distribuidor oficial de Cruzcampo y Coca-Cola. Servimos todo tipo de bebidas a hostelería, particulares y celebraciones como ferias y fiestas.
            </motion.p>

            <motion.p variants={descripcion} className="parrafo-movil-home">
                Distribuciones DanielSur, distribuidor oficial de Cruzcampo y Coca-Cola.
            </motion.p>

            {/* Botones: entran con rebote y reaccionan al hover/click */}
            <motion.footer className="btns-home" variants={botones}>
                <motion.a
                    href="/#contacto"
                    className="btn-presupuesto"
                    whileHover={{ scale: 1.08, transition: { type: "spring", stiffness: 300, damping: 12 } }}
                    whileTap={{ scale: 0.94 }}
                >
                    Pedir presupuesto
                </motion.a>
                <motion.a
                    href="/#catalogo"
                    className="btn-catalogo"
                    whileHover={{ scale: 1.08, transition: { type: "spring", stiffness: 300, damping: 12 } }}
                    whileTap={{ scale: 0.94 }}
                >
                    Ver catálogo
                </motion.a>
            </motion.footer>

            {/* Card: distribuidor oficial (entra desde la derecha) */}
            <motion.div
                id="card-distribuidor-oficial"
                className="card-home"
                variants={variantesCard(80, 0, 0.2)}
            >
                {/* Icono: medalla */}
                <div className="contenedor-icono">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-award">
                        {/* Fondo transparente del icono */}
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        {/* Círculo de la medalla */}
                        <path d="M6 9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0" />
                        {/* Cinta derecha */}
                        <path d="M12 15l3.4 5.89l1.598 -3.233l3.598 .232l-3.4 -5.889" />
                        {/* Cinta izquierda */}
                        <path d="M6.802 12l-3.4 5.89l3.598 -.233l1.598 3.232l3.4 -5.889" />
                    </svg>
                </div>
                <div className="contenedor-texto">
                    <h4>Distribuidor oficial.</h4>
                    <p>Cruzcampo · Coca-Cola</p>
                </div>
            </motion.div>

            {/* Card: entrega inmediata (entra desde la izquierda) */}
            <motion.div
                id="card-entrega-oficial"
                className="card-home"
                variants={variantesCard(-80, 0, 0.3)}
            >
                {/* Icono: camión de reparto */}
                <div className="contenedor-icono">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-truck-delivery">
                        {/* Fondo transparente del icono */}
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        {/* Rueda trasera */}
                        <path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                        {/* Rueda delantera */}
                        <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                        {/* Carrocería y cabina */}
                        <path d="M5 17h-2v-4m-1 -8h11v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5" />
                        {/* Línea de velocidad */}
                        <path d="M3 9l4 0" />
                    </svg>
                </div>
                <div className="contenedor-texto">
                    <h4>Entrega inmediata.</h4>
                    <p>Hostelería y eventos</p>
                </div>
            </motion.div>

            {/* Card: clientes (entra desde arriba) */}
            <motion.div
                id="card-clientes-oficial"
                className="card-home"
                variants={variantesCard(0, -60, 0.4)}
            >
                {/* Icono: pulgar arriba */}
                <div className="contenedor-icono">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-thumb-up">
                        {/* Fondo transparente del icono */}
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        {/* Contorno de la mano con el pulgar levantado */}
                        <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                    </svg>
                </div>
                <div className="contenedor-texto">
                    <h4>+ 20 negocios.</h4>
                    <p>Confían en nosotros</p>
                </div>
            </motion.div>
        </motion.section>
    )
}