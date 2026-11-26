import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SelectorRuta from './components/SelectorRuta.jsx'
import ListaVuelos from './components/ListaVuelos.jsx'
import FormularioReserva from './components/FormularioReserva.jsx'
import { CIUDADES, VUELOS, nombreCiudad } from './data/vuelos.js'

export default function App() {
  const [origen, setOrigen] = useState('')
  const [destino, setDestino] = useState('')
  const [seleccionado, setSeleccionado] = useState(null)

  const rutaLista = Boolean(origen && destino)
  const vuelosDeRuta = VUELOS.filter((vuelo) => vuelo.origen === origen && vuelo.destino === destino)

  function cambiarOrigen(valor) {
    setOrigen(valor)
    setSeleccionado(null)
  }

  function cambiarDestino(valor) {
    setDestino(valor)
    setSeleccionado(null)
  }

  function reservar(reserva) {
    console.log('Reserva lista', reserva)
  }

  return (
    <div className="app">
      <Header />
      <main className="contenido">
        <section className="hero">
          <div className="hero-texto">
            <p className="hero-etiqueta">Vuela por Colombia</p>
            <h1>Tu próximo destino empieza aquí.</h1>
            <p>Busca vuelos nacionales y encuentra una opción para tu viaje.</p>
          </div>
          <div className="hero-ilustracion" aria-hidden="true">✈️</div>
        </section>

        <SelectorRuta
          ciudades={CIUDADES}
          origen={origen}
          destino={destino}
          onOrigen={cambiarOrigen}
          onDestino={cambiarDestino}
        />

        <ListaVuelos
          vuelos={vuelosDeRuta}
          rutaLista={rutaLista}
          nombreOrigen={nombreCiudad(origen)}
          nombreDestino={nombreCiudad(destino)}
          seleccionado={seleccionado}
          onSeleccionar={setSeleccionado}
        />

        {seleccionado && <FormularioReserva vuelo={seleccionado} onReservar={reservar} />}
      </main>
      <Footer />
    </div>
  )
}
