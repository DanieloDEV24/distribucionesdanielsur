import { Routes, Route } from 'react-router-dom'
import { Home } from './assets/components/home'
import { Header } from './assets/components/header'
import { Catalogo } from './assets/components/marcas'
import { Servicios } from './assets/components/servicios'
import { PorqueNosotros } from './assets/components/porqueNosotros'
import { Contacto } from './assets/components/contacto'
import { Footer } from './assets/components/footer'
import NotFound from './assets/components/NotFound'
import './App.css'
import './responsive.css'

function Landing() {
  return (
    <>
      <Header />
      <main>
        <Home />
        <Catalogo />
        <Servicios />
        <PorqueNosotros />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App