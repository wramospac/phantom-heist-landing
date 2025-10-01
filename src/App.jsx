import React from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import GamePhases from './components/GamePhases'
import Prototype from './components/Prototype'
import Team from './components/Team'
import TechnicalSpecs from './components/TechnicalSpecs'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-phantom-darker via-phantom-dark to-phantom-darker">
      {/* Principio: Accesibilidad - Skip link */}
      <a href="#main-content" className="skip-to-content">
        Saltar al contenido principal
      </a>
      
      <Navigation />
      
      <main id="main-content">
        <Hero />
        <GamePhases />
        <Prototype />
        <Team />
        <TechnicalSpecs />
      </main>
      
      <Footer />
    </div>
  )
}

export default App