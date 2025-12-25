import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import QuienesSomos from './components/QuienesSomos'
import Caracteristicas from './components/Caracteristicas'
import Servicios from './components/Servicios'
import Contacto from './components/Contacto'
import Footer from './components/Footer'
import './App.css'

function App() {
  
  const navigationItems = ['Inicio', 'Contacto', 'Nosotros']

  return (
    <div className="App">
      {}
      <Header menuItems={navigationItems} />
      
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <QuienesSomos />
            <Caracteristicas />
            <Servicios />
            <Contacto />
          </>
        } />
      </Routes>
      
      <Footer />
    </div>
  )
}

export default App
