import { motion, type Variants } from 'motion/react'

/**
 * Variantes del h2: entra desde abajo con escala y desenfoque que se aclara.
 * El span "elegirnos." entra junto al resto del título.
 */
const tituloVariantes: Variants = {
    oculto: { opacity: 0, y: 40, scale: 0.92, filter: 'blur(10px)' },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: { duration: 0.45, ease: 'easeOut' },
    },
}

/**
 * Variantes de la lista de tarjetas.
 * Se anima la ul completa (no cada li) para no dejar estilos inline
 * en las li que pisen los hover de CSS.
 */
const listaVariantes: Variants = {
    oculto: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: 'easeOut', delay: 0.1 },
    },
}

/**
 * Sección "Por qué elegirnos" de Distribuciones DanielSur.
 * Título y tres tarjetas con icono (reparto, distribuidor oficial, contacto).
 * Cada bloque se anima al entrar en pantalla (solo la primera vez).
 */
export const PorqueNosotros = () => {
    return (
        <section className="porqueNosotros" id="porqueNosotros">
            {/* Título: el span entra junto al resto del h2 */}
            <motion.h2
                variants={tituloVariantes}
                initial="oculto"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
            >
                Por qué <span>elegirnos.</span>
            </motion.h2>
            
            <motion.p>
                Porque somos los mejores en lo nuestro, con un servicio rápido y de calidad, y productos originales de las marcas líderes.
            </motion.p>

            {/* Lista: entra como un solo bloque; las li quedan libres para tu CSS */}
            <motion.ul
                className="lista-porqueNosotros"
                variants={listaVariantes}
                initial="oculto"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                {/* Reparto a tu local */}
                <li>
                    {/* Icono: camión de reparto */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-truck-delivery">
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
                    <h3>REPARTO A TU LOCAL<span>.</span></h3>
                    <p>Servicio de entrega a bares, restaurantes, pubs, comercios...</p>
                </li>

                {/* Distribuidor oficial */}
                <li>
                    {/* Icono: escudo con check */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-shield-check">
                        {/* Fondo transparente del icono */}
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        {/* Contorno del escudo */}
                        <path d="M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06" />
                        {/* Check de verificación */}
                        <path d="M15 19l2 2l4 -4" />
                    </svg>
                    <h3>DISTRIBUIDOR OFICIAL<span>.</span></h3>
                    <p>Producto original de las marcas líderes, con garantía.</p>
                </li>

                {/* Contacto */}
                <li>
                    {/* Icono: teléfono */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-phone">
                        {/* Fondo transparente del icono */}
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        {/* Auricular */}
                        <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
                    </svg>
                    <h3>PEDIDOS EN 24H<span>.</span></h3>
                    <p>Haz tu pedido por teléfono o WhatsApp y te lo entregamos en 24 horas.</p>
                </li>
            </motion.ul>
        </section>
    )
}