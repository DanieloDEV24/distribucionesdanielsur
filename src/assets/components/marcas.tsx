import { useCallback, useSyncExternalStore } from 'react'
import { motion, type Variants } from 'motion/react'
import cruzcampo from '../images/cruzcampo.webp'
import heineken from '../images/heineken.webp'
import amstel from '../images/amstel.webp'
import aguila from '../images/aguila.webp'
import cocacola from '../images/cocacola.webp'
import fanta from '../images/fanta.webp'
import sevenUp from '../images/7up.webp'

const marcas = [
    { nombre: 'Cruzcampo', src: cruzcampo },
    { nombre: 'Heineken', src: heineken },
    { nombre: 'Amstel', src: amstel },
    { nombre: 'Aguila', src: aguila },
    { nombre: 'Coca-Cola', src: cocacola },
    { nombre: 'Fanta', src: fanta },
    { nombre: '7UP', src: sevenUp },
]

/**
 * Media query a partir de la cual se desactivan las animaciones.
 * Debe coincidir con el breakpoint del carrusel en el CSS.
 */
const QUERY_MOVIL = '(max-width: 917px)'

/**
 * Hook que indica si la pantalla cumple la media query.
 * Usa useSyncExternalStore: React lee el valor de matchMedia en cada render
 * y se suscribe al evento "change", sin setState dentro de un efecto.
 * @param query - Media query a vigilar.
 * @returns true si la media query coincide.
 */
const useMediaQuery = (query: string): boolean => {
    /**
     * Se suscribe a los cambios de la media query.
     * useCallback mantiene la misma función entre renders (mientras no cambie
     * la query), así React no se resuscribe en cada render.
     * @param avisar - Callback que React pasa para volver a leer el valor.
     * @returns Función que cancela la suscripción.
     */
    const suscribir = useCallback(
        (avisar: () => void) => {
            const mql = window.matchMedia(query)
            mql.addEventListener('change', avisar)
            return () => mql.removeEventListener('change', avisar)
        },
        [query]
    )

    return useSyncExternalStore(
        suscribir,
        () => window.matchMedia(query).matches, // valor en el cliente
        () => false                             // valor en servidor (sin window)
    )
}

/**
 * Variantes del bloque de marcas.
 * Escalona la entrada del texto y de la banda de logos.
 */
const bloqueMarcas: Variants = {
    oculto: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
}

/**
 * Variantes del texto "Algunas de nuestras marcas": fundido rápido desde abajo.
 */
const textoMarcas: Variants = {
    oculto: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.35, ease: 'easeOut' },
    },
}

/**
 * Variantes de la banda de logos.
 * Solo anima opacidad y escala del contenedor (no de la pista),
 * así no interfiere con el scroll continuo hecho en CSS.
 */
const bandaVariantes: Variants = {
    oculto: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
}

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
 * El span "BEBIDAS." entra junto al resto del título.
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
 * Genera las variantes de una tarjeta de bebida.
 * Aparece con un fundido y una subida corta, sin rebote.
 * @param delay - Retardo para escalonar las tarjetas.
 */
const variantesCard = (delay: number): Variants => ({
    oculto: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: 'easeOut', delay },
    },
})

/**
 * Sección Catálogo de Distribuciones DanielSur.
 * Banda de marcas + rejilla de categorías de bebidas.
 * Cada bloque se anima al entrar en pantalla (solo la primera vez),
 * salvo en móvil (≤ 917px), donde no hay animaciones de entrada
 * porque las cards forman un carrusel horizontal.
 * Los hover de las tarjetas son los de CSS, Motion no los toca.
 */
export const Catalogo = () => {
    // true cuando la pantalla es de 917px o menos
    const esMovil = useMediaQuery(QUERY_MOVIL)

    /**
     * Devuelve las props de animación de entrada para un elemento.
     * En móvil devuelve un objeto vacío: sin variantes ni estado inicial,
     * el elemento se pinta directamente en su estado final.
     * @param variants - Variantes del elemento (oculto/visible).
     * @param amount - Fracción visible necesaria para disparar la animación.
     */
    const entrada = (variants: Variants, amount?: number) =>
        esMovil
            ? {}
            : {
                  variants,
                  initial: 'oculto',
                  whileInView: 'visible',
                  viewport: { once: true, amount },
              }

    /**
     * Props de los elementos hijos que solo heredan variantes del padre.
     * En móvil no llevan variantes.
     * @param variants - Variantes del hijo.
     */
    const hijo = (variants: Variants) => (esMovil ? {} : { variants })

    return (
        <section className="catalogo" id="catalogo">
            {/* Bloque de marcas: texto y banda entran escalonados */}
            <motion.div className="marcas" {...entrada(bloqueMarcas, 0.4)}>
                <motion.p {...hijo(textoMarcas)}>Algunas de nuestras marcas:</motion.p>

                {/* Banda: el movimiento continuo sigue siendo el de tu CSS */}
                <motion.div className="banda-marcas" {...hijo(bandaVariantes)}>
                    <div className="banda-pista">
                        {/* Se renderiza varias veces para que el bucle sea continuo */}
                        {[...marcas, ...marcas, ...marcas].map((marca, i) => (
                            <img
                                key={i}
                                src={marca.src}
                                alt={marca.nombre}
                                aria-hidden={i >= marcas.length}
                                className={`banda-logo ${(marca.nombre === 'Coca-Cola') ? 'cocacola' : (marca.nombre === 'Amstel' || marca.nombre === 'Aguila') ? 'amstel' : (marca.nombre === 'Cruzcampo') ? 'cruzcampo' : ''}`}
                            />
                        ))}
                    </div>
                </motion.div>
            </motion.div>

            <div className="div-catalogo">
                {/* Título y subtítulo: entran escalonados al llegar a la sección */}
                <motion.div {...entrada(bloqueTitulo, 0.5)}>
                    {/* El span entra junto al resto del h2 */}
                    <motion.h2 {...hijo(tituloVariantes)}>
                        TODAS NUESTRAS <span>BEBIDAS.</span>
                    </motion.h2>
                    <motion.p {...hijo(subtituloVariantes)}>
                        Todo lo que necesita tu local, en un solo proveedor.
                    </motion.p>
                </motion.div>

                <ul className="grid-bebidas">
                    {/* Cervezas */}
                    <motion.li className="cervezas" {...entrada(variantesCard(0), 0.3)}>
                        <h3>CERVEZAS<span>.</span></h3>
                        <p>Cruzcampo, Heineken, Águila y Amstel en barril, botella y lata.</p>
                    </motion.li>

                    {/* Refrescos */}
                    <motion.li className="refrescos" {...entrada(variantesCard(0.1), 0.3)}>
                        <h3>REFRESCOS<span>.</span></h3>
                        <p>Coca-Cola, Fanta y el resto de la gama para tu local.</p>
                    </motion.li>

                    {/* Aguas */}
                    <motion.li className="agua" {...entrada(variantesCard(0), 0.3)}>
                        <h3>AGUAS<span>.</span></h3>
                        <p>En todos los formatos.</p>
                    </motion.li>

                    {/* Vinos y licores */}
                    <motion.li className="vinos-licores" {...entrada(variantesCard(0.1), 0.3)}>
                        <h3>VINOS Y LICORES<span>.</span></h3>
                        <p>Para la carta y para la barra.</p>
                    </motion.li>

                    {/* Otras bebidas */}
                    <motion.li className="otros" {...entrada(variantesCard(0.2), 0.3)}>
                        <h3>OTRAS BEBIDAS<span>.</span></h3>
                        <p>Lo que se pide a diario en tu local.</p>
                    </motion.li>
                </ul>
            </div>
        </section>
    )
}