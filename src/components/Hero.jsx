import React from 'react'
import { ChevronDown, Play } from 'lucide-react'

/**
 * PRINCIPIOS APLICADOS:
 * - Claridad visual: Jerarquía clara con título prominente
 * - Affordance: Botones diseñados para parecer clickeables
 * - Feedback: Animaciones y efectos hover
 * - Minimizar carga cognitiva: Mensaje simple y directo
 */
export default function Hero() {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-16 px-4"
      aria-labelledby="hero-title"
    >
      {/* Fondo con efecto de grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(90deg, #00f0ff 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Efecto de resplandor */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-phantom-accent opacity-10 blur-3xl rounded-full"></div>

      <div className="relative z-10 text-center max-w-5xl mx-auto animate-fadeInUp">
        {/* Tag superior */}
        <div className="inline-block mb-6 px-4 py-2 bg-phantom-accent/10 border border-phantom-accent/30 rounded-full">
          <span className="text-phantom-accent text-sm font-mono">COOPERATIVO • REALIDAD VIRTUAL • SIGILO</span>
        </div>

        {/* Título principal - Principio: Jerarquía Visual */}
        <h1 
          id="hero-title"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          THE <span className="text-phantom-accent">PHANTOM</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-phantom-accent to-white">
            HEIST
          </span>
        </h1>

        {/* Subtítulo - Principio: Claridad */}
        <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Experiencia cooperativa inmersiva donde <strong className="text-white">un hacker remoto</strong> y 
          <strong className="text-white"> un infiltrado VR</strong> deben coordinar el robo perfecto.
        </p>

        {/* CTAs - Principio: Affordance y Feedback */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a 
            href="#prototype" 
            className="btn-primary inline-flex items-center gap-2 group"
            aria-label="Ver prototipo interactivo"
          >
            <Play size={20} className="group-hover:scale-110 transition-transform" />
            Ver Prototipo
          </a>
          <a 
            href="#team" 
            className="btn-secondary inline-flex items-center gap-2"
            aria-label="Conocer al equipo de desarrollo"
          >
            Contactar Equipo
          </a>
        </div>

        {/* Estadísticas clave - Principio: Visibilidad de información importante */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { value: '4', label: 'Fases de Juego' },
            { value: '2', label: 'Jugadores' },
            { value: '20', label: 'Min por Partida' },
            { value: 'VR', label: 'Experiencia Inmersiva' },
          ].map((stat, index) => (
            <div 
              key={index} 
              className="bg-phantom-dark/50 backdrop-blur-sm border border-phantom-accent/20 rounded-lg p-4 hover:border-phantom-accent/50 transition-colors duration-300"
            >
              <div className="text-3xl font-bold text-phantom-accent mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Indicador de scroll - Principio: Affordance */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a 
            href="#phases" 
            className="text-phantom-accent hover:text-white transition-colors"
            aria-label="Desplazarse a fases del juego"
          >
            <ChevronDown size={32} />
          </a>
        </div>
      </div>
    </section>
  )
}