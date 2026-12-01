import {
    useCallback,
    useEffect,
    useRef,
    useSyncExternalStore,
    type PointerEvent as PunteroReact,
} from 'react'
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
 * Veces que se repite la lista de marcas en la banda,
 * para que el bucle sea continuo.
 */
const COPIAS = 3

/**
 * Velocidad de la banda, en píxeles por segundo.
 */
const VELOCIDAD = 40

/**
 * Clase CSS con la altura propia de cada logo (ver .banda-logo.* en el CSS).
 * Las marcas que no aparecen aquí usan la altura por defecto.
 */
const CLASE_LOGO: Record<string, string> = {
    'Coca-Cola': 'cocacola',
    Amstel: 'amstel',
    Aguila: 'amstel',
    Cruzcampo: 'cruzcampo',
}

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
 * Hook que mueve la banda de marcas en bucle infinito.
 * No usa animación CSS: avanza el scrollLeft de la ventana con
 * requestAnimationFrame, porque Safari iOS pintaba a medias la capa
 * animada con transform y dejaba huecos en la tira de logos.
 * @returns ref de la ventana con scroll y handlers para pausar con el ratón.
 */
const useBandaContinua = () => {
    // Ventana con overflow hidden (.banda-scroll); su primer hijo es la pista
    const ventana = useRef<HTMLDivElement>(null)

    // true mientras el ratón está encima (en táctil nunca se activa)
    const pausado = useRef(false)

    useEffect(() => {
        const el = ventana.current
        const pista = el?.firstElementChild as HTMLElement | null
        if (!el || !pista) return undefined

        // Respeta a quien prefiere menos movimiento
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

        let posicion = 0               // posición real, con decimales
        let ultimo = performance.now() // marca de tiempo del frame anterior
        let visible = true             // la banda está en pantalla
        let unaCopia = 0               // ancho de una copia de la lista
        let frame = 0                  // id del requestAnimationFrame

        // Mide una copia; se repite si cambia el tamaño (carga de imágenes, giro del móvil...)
        const medir = () => {
            unaCopia = pista.offsetWidth / COPIAS
        }
        medir()
        const observadorTamano = new ResizeObserver(medir)
        observadorTamano.observe(pista)

        // Solo animamos mientras la banda se ve (ahorra batería en móvil)
        const observadorVista = new IntersectionObserver(([entrada]) => {
            visible = entrada.isIntersecting
        })
        observadorVista.observe(el)

        /**
         * Un frame de la animación.
         * @param ahora - Marca de tiempo que da requestAnimationFrame.
         */
        const tick = (ahora: number) => {
            // dt acotado: si la pestaña estuvo en segundo plano no da un salto
            const dt = Math.min(ahora - ultimo, 50)
            ultimo = ahora

            if (visible && !pausado.current && unaCopia > 0) {
                posicion += (VELOCIDAD * dt) / 1000
                // Al recorrer una copia entera se vuelve al inicio sin que se note
                if (posicion >= unaCopia) posicion -= unaCopia
                el.scrollLeft = posicion
            }

            frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)

        // Limpieza al desmontar el componente
        return () => {
            cancelAnimationFrame(frame)
            observadorTamano.disconnect()
            observadorVista.disconnect()
        }
    }, [])

    /**
     * Pausa la banda, pero solo con ratón (en iOS el hover se quedaría "pegado").
     */
    const alEntrar = (e: PunteroReact<HTMLDivElement>) => {
        if (e.pointerType === 'mouse') pausado.current = true
    }

    /**
     * Reanuda la banda al salir el puntero.
     */
    const alSalir = () => {
        pausado.current = false
    }

    return { ventana, alEntrar, alSalir }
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
 * Solo anima opacidad y escala del contenedor exterior (no de la pista),
 * así no interfiere con el movimiento continuo del scrollLeft.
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
 * El movimiento continuo de la banda lo hace useBandaContinua (scrollLeft).
 */
export const Catalogo = () => {
    // true cuando la pantalla es de 917px o menos
    const esMovil = useMediaQuery(QUERY_MOVIL)

    // Ref de la ventana de la banda y handlers de pausa con el ratón
    const { ventana, alEntrar, alSalir } = useBandaContinua()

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

                {/* Contenedor exterior: lleva los degradados de los bordes y la pausa con ratón */}
                <motion.div
                    className="banda-marcas"
                    onPointerEnter={alEntrar}
                    onPointerLeave={alSalir}
                    {...hijo(bandaVariantes)}
                >
                    {/* Ventana con overflow hidden: su scrollLeft se mueve en useBandaContinua */}
                    <div className="banda-scroll" ref={ventana}>
                        <div className="banda-pista">
                            {/* Se renderiza COPIAS veces para que el bucle sea continuo */}
                            {Array.from({ length: COPIAS }).flatMap((_, copia) =>
                                marcas.map((marca) => (
                                    <img
                                        key={`${copia}-${marca.nombre}`}
                                        src={marca.src}
                                        // Solo la primera copia tiene texto alternativo; las repetidas se ocultan al lector
                                        alt={copia === 0 ? marca.nombre : ''}
                                        aria-hidden={copia === 0 ? undefined : true}
                                        className={`banda-logo ${CLASE_LOGO[marca.nombre] ?? ''}`}
                                    />
                                ))
                            )}
                        </div>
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