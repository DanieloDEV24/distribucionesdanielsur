import { useEffect, useState } from 'react'
import { motion, type Variants } from 'motion/react'
import logo from '../images/logo-header.webp'

/**
 * Variantes de la cabecera.
 * Baja desde arriba con fundido y propaga la entrada escalonada a sus hijos.
 */
const cabecera: Variants = {
    oculto: { opacity: 0, y: -60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.4,
            ease: 'easeOut',
            // El logo y el nav entran justo después de la cabecera
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
}

/**
 * Variantes del logo: entra con giro ligero y rebote (spring).
 */
const logoVariantes: Variants = {
    oculto: { opacity: 0, scale: 0.5, rotate: -15 },
    visible: {
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: { type: 'spring', stiffness: 300, damping: 14 },
    },
}

/**
 * Variantes del nav: solo escalona la entrada de sus enlaces.
 */
const navVariantes: Variants = {
    oculto: {},
    visible: {
        transition: { staggerChildren: 0.07 },
    },
}

/**
 * Variantes de cada enlace: aparece desde arriba con un pequeño rebote.
 */
const enlaceVariantes: Variants = {
    oculto: { opacity: 0, y: -20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: 'spring', stiffness: 350, damping: 18 },
    },
}

/**
 * Header
 * Cabecera fija principal. Cuando el usuario hace scroll
 * añade la clase "scrolled" para oscurecer el fondo.
 * Entra animada al cargar la página.
 */
export const Header = () => {
    // true cuando el scroll vertical supera el umbral
    const [scrolled, setScrolled] = useState(false)
    const [ active, setActive ] = useState(false);

    useEffect(() => {
        // Marca el header como "scrolled" pasados 50px
        const handleScroll = () => setScrolled(window.scrollY > 50)

        handleScroll() // comprueba el estado inicial (p. ej. al recargar a mitad de página)
        window.addEventListener('scroll', handleScroll, { passive: true })

        // Limpieza del listener al desmontar
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        // Cabecera: al montarse propaga "oculto" → "visible" a logo y nav
        <motion.header
            className={`header-principal ${scrolled ? 'scrolled' : ''}`}
            variants={cabecera}
            initial="oculto"
            animate="visible"
        >
            {/* Logo: rebote al entrar y pequeño giro al pasar el ratón */}
            <motion.a
                href="/"
                className='logo'
                variants={logoVariantes}
                whileHover={{ scale: 1.1, rotate: -4, transition: { type: 'spring', stiffness: 300, damping: 12 } }}
                whileTap={{ scale: 0.92 }}
            >
                <img src={logo} alt="Logo de Distribuciones DanielSur" />
            </motion.a>

            {/* Navegación: los enlaces entran uno tras otro */}
            <motion.nav variants={navVariantes} className='nav-principal'>
                <motion.a
                    href="/"
                    className="menu-link"
                    variants={enlaceVariantes}
                    whileHover={{ y: -3, transition: { type: 'spring', stiffness: 400, damping: 12 } }}
                    whileTap={{ scale: 0.94 }}
                >
                    Inicio
                </motion.a>
                <motion.a
                    href="/#catalogo"
                    className="menu-link"
                    variants={enlaceVariantes}
                    whileHover={{ y: -3, transition: { type: 'spring', stiffness: 400, damping: 12 } }}
                    whileTap={{ scale: 0.94 }}
                >
                    Catálogo
                </motion.a>
                <motion.a
                    href="/#servicios"
                    className="menu-link"
                    variants={enlaceVariantes}
                    whileHover={{ y: -3, transition: { type: 'spring', stiffness: 400, damping: 12 } }}
                    whileTap={{ scale: 0.94 }}
                >
                    Servicios
                </motion.a>
                <motion.a
                    href="/#porqueNosotros"
                    className="menu-link"
                    variants={enlaceVariantes}
                    whileHover={{ y: -3, transition: { type: 'spring', stiffness: 400, damping: 12 } }}
                    whileTap={{ scale: 0.94 }}
                >
                    Porque nosotros
                </motion.a>

                {/* Botón Contacto: mismo comportamiento pero con un hover más marcado */}
                <motion.a
                    href="/#contacto"
                    className="menu-link contacto"
                    variants={enlaceVariantes}
                    whileHover={{ scale: 1.08, transition: { type: 'spring', stiffness: 300, damping: 12 } }}
                    whileTap={{ scale: 0.94 }}
                >
                    Contacto
                </motion.a>
            </motion.nav>

            <button onClick={() => {setActive(!active)}} type="button" className="btn-burger" aria-label="Abrir menú" aria-expanded={active}>
                <i></i> 
                <i></i> 
            </button>

            <nav className={`nav-movil ${active ? 'open' : ''}`}>
                <a href="/" className="menu-link" onClick={() => setActive(false)}>
                    Inicio
                </a>
                <a href="/#catalogo" className="menu-link" onClick={() => setActive(false)}>
                    Catálogo
                </a>
                <a href="/#servicios" className="menu-link" onClick={() => setActive(false)}>
                    Servicios
                </a>
                <a href="/#porqueNosotros" className="menu-link" onClick={() => setActive(false)}>
                    Porque nosotros
                </a>

                {/* Botón Contacto: mismo estilo base, con la clase extra "contacto" */}
                <a href="/#contacto" className="menu-link contacto" onClick={() => setActive(false)}>
                    Contacto
                </a>

                <p>Distribuidor Oficial | Cruzcampo · Coca-Cola.</p>
            </nav>
        </motion.header>
    )
}