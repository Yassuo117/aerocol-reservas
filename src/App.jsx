import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SelectorRuta from './components/SelectorRuta.jsx'
import ListaVuelos from './components/ListaVuelos.jsx'
import FormularioReserva from './components/FormularioReserva.jsx'
import MisReservas from './components/MisReservas.jsx'
import { CIUDADES, VUELOS, nombreCiudad } from './data/vuelos.js'

const CLAVE_RESERVAS = 'aerocol-reservas'

function cargarReservas() {
  try {
    const guardadas = localStorage.getItem(CLAVE_RESERVAS)
    return guardadas ? JSON.parse(guardadas) : []
  } catch {
    return []
  }
}

export default function App() {
  const [origen, setOrigen] = useState('')
  const [destino, setDestino] = useState('')
  const [seleccionado, setSeleccionado] = useState(null)
  const [orden, setOrden] = useState('precio-asc')
  const [reservas, setReservas] = useState(cargarReservas)
  const [mensaje, setMensaje] = useState('')

  const rutaLista = Boolean(origen && destino)
  const vuelosDeRuta = VUELOS.filter((vuelo) => vuelo.origen === origen && vuelo.destino === destino)
  const vuelosOrdenados = [...vuelosDeRuta].sort((a, b) => {
    if (orden === 'precio-desc') return b.precio - a.precio
    if (orden === 'hora') return a.hora.localeCompare(b.hora)
    if (orden === 'avion') return a.avion.localeCompare(b.avion)
    return a.precio - b.precio
  })

  function cambiarOrigen(valor) {
    setOrigen(valor)
    setSeleccionado(null)
  }

  function cambiarDestino(valor) {
    setDestino(valor)
    setSeleccionado(null)
  }

  function reservar(reserva) {
    const nuevaReserva = {
      ...reserva,
      id: crypto.randomUUID(),
      fecha: new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium' }).format(new Date()),
    }

    setReservas((anteriores) => {
      const actualizadas = [...anteriores, nuevaReserva]
      localStorage.setItem(CLAVE_RESERVAS, JSON.stringify(actualizadas))
      return actualizadas
    })

    setMensaje(`Reserva de ${reserva.nombre} guardada correctamente`)
    setTimeout(() => setMensaje(''), 3200)
  }

  function eliminarReserva(id) {
    setReservas((anteriores) => {
      const actualizadas = anteriores.filter((reserva) => reserva.id !== id)
      localStorage.setItem(CLAVE_RESERVAS, JSON.stringify(actualizadas))
      return actualizadas
    })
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
          vuelos={vuelosOrdenados}
          rutaLista={rutaLista}
          nombreOrigen={nombreCiudad(origen)}
          nombreDestino={nombreCiudad(destino)}
          seleccionado={seleccionado}
          onSeleccionar={setSeleccionado}
          orden={orden}
          onOrden={setOrden}
        />

        {seleccionado && <FormularioReserva vuelo={seleccionado} onReservar={reservar} />}

        <MisReservas reservas={reservas} onEliminar={eliminarReserva} />
      </main>
      {mensaje && <div className="notificacion" role="status">✅ {mensaje}</div>}
      <Footer />
    </div>
  )
}
