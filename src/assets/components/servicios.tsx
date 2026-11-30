import { motion, type Variants } from 'motion/react'

/**
 * Variantes del bloque de título + subtítulo.
 * Escalona la entrada de h2 y p.
 */
const bloqueTitulo: Variants = {
    oculto: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
}

/**
 * Variantes del h2: entra desde abajo con escala y desenfoque que se aclara.
 * El span "servicios." entra junto al resto del título.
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
 * Variantes del subtítulo: fundido rápido desde abajo.
 */
const subtituloVariantes: Variants = {
    oculto: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: 'easeOut' },
    },
}

/**
 * Variantes de la lista de servicios.
 * Se anima la ul completa (no cada li) para no dejar estilos inline
 * en las li que pisen el hover de CSS (opacity) ni choquen con su transition.
 */
const listaVariantes: Variants = {
    oculto: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: 'easeOut' },
    },
}

/**
 * Sección Servicios de Distribuciones DanielSur.
 * Título, subtítulo y tres tarjetas (hostelería, particulares, fiestas).
 * Cada bloque se anima al entrar en pantalla (solo la primera vez).
 */
export const Servicios = () => {
    return (
        <section className="servicios" id="servicios">
            {/* Título y subtítulo: entran escalonados al llegar a la sección */}
            <motion.div
                variants={bloqueTitulo}
                initial="oculto"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
            >
                {/* El span entra junto al resto del h2 */}
                <motion.h2 variants={tituloVariantes}>
                    Nuestros <span>servicios.</span>
                </motion.h2>
                <motion.p variants={subtituloVariantes}>
                    Vendemos a profesionales y particulares.
                </motion.p>
            </motion.div>

            {/* Lista: entra como un solo bloque; las li quedan libres para tu hover CSS */}
            <motion.ul
                className="lista-servicios"
                variants={listaVariantes}
                initial="oculto"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                {/* Hostelería */}
                <li>
                    <h3>Hostelería<span>.</span></h3>
                    <p>Bares, restaurantes, pubs... reparto a tu local para que solo tengas que servir.</p>
                </li>

                {/* Particulares */}
                <li>
                    <h3>Particulares<span>.</span></h3>
                    <p>Compra las bebidas para tu casa o tu reunión, sin tener que ser un negocio.</p>
                </li>

                {/* Fiestas y celebraciones */}
                <li>
                    <h3>Fiestas y celebraciones<span>.</span></h3>
                    <p>Casetas, bodas y eventos: te ayudamos a calcular las bebidas que necesitas.</p>
                </li>
            </motion.ul>
        </section>
    )
}