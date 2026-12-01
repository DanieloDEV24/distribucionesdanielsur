export const Contacto = () => {
    return (
        <section className="contacto" id="contacto">
            <div className="contenedor-contacto">
                <div className="telf-whatsapp">
                    <h2>¿HACEMOS TU <span>PEDIDO?</span></h2>
                    <p>Llámanos o escríbenos por WhatsApp y te preparamos tu pedido.</p>
                    <ul className="telefonos">
                        <li><a href="tel:+34685167679"> <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-phone"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" /></svg> 685 16 76 79</a></li>
                        <li><a href="tel:+34635531692"> <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-phone"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" /></svg> 635 53 16 92</a></li>
                    </ul>

                    <a href="https://wa.me/34685167679" target="_blank" rel="noopener noreferrer" className="whatsapp-contacto"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-brand-whatsapp"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" /><path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" /></svg>Háblame</a>
                </div>
                <div className="mapa">
                   <iframe
                    // Mapa de Google Maps con la dirección del negocio
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2675.381857221486!2d-4.697412075308395!3d37.11503931994078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd7298cd8ad48d5f%3A0xe827b0d0a0b70543!2sC.%20el%20Convento%2C%2029%2C%2029531%20Humilladero%2C%20M%C3%A1laga!5e0!3m2!1ses!2ses!4v1795459918464!5m2!1ses!2ses"
                    width="730"
                    height="450"

                    title="Mapa con la ubicación del negocio en Calle el Convento, 29, Humilladero (Málaga)"
                    // En React el style es un objeto, no un string
                    style={{ border: 0, borderRadius: "20px"}}
                    // allowfullscreen -> allowFullScreen
                    allowFullScreen
                    loading="lazy"
                    // referrerpolicy -> referrerPolicy
                    referrerPolicy="strict-origin-when-cross-origin"

                    id="iframe-mapa"
                    ></iframe>
                </div>
            </div>
        </section>
    )
}