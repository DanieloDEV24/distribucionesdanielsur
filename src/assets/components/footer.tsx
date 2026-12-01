import logo from '../images/logo-header.webp'

export const Footer = () => {
    return (
        <footer className="footer-principal">
             <div className="contenido-principal-footer">
                <a href="" className='logo'>
                    <img src={logo} alt="Logo de Distribuciones DanielSur" />
                </a>

                <div className="contactos-footer">
                    <a href="tel:+34685167679">685 16 76 79</a>
                    <a href="tel:+34635531692">635 53 16 92</a>
                    <a href="https://wa.me/34685167679" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </div>
             </div>

             <div className="copyright-footer">
                <p>© 2026 Distribuciones DanielSur.</p>
                <p>Web realizada por MYNO STUDIO | Daniel Ruiz Soto.</p>
             </div>
        </footer>
    )
}