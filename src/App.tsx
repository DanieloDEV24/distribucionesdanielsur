import { Home } from './assets/components/home'
import { Header } from './assets/components/header'
import { Catalogo } from './assets/components/marcas'
import { Servicios } from './assets/components/servicios'
import { PorqueNosotros } from './assets/components/porqueNosotros'
import { Contacto } from './assets/components/contacto'
import { Footer } from './assets/components/footer'
import './App.css'
import './responsive.css'


function App() {


  return (
    <>
      <Header/>
      <main>
        
        <Home/>
        <Catalogo/>
        <Servicios/>
        <PorqueNosotros/>
        <Contacto/>
        
      </main>
      <Footer/>
    </>
  )
}

export default App
