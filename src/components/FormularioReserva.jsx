import { useState } from 'react'
import { CLASES, formatoPrecio, nombreCiudad } from '../data/vuelos.js'

export default function FormularioReserva({ vuelo, onReservar }) {
  const [nombre, setNombre] = useState('')
  const [pasajeros, setPasajeros] = useState(1)
  const [clase, setClase] = useState('economica')

  const claseElegida = CLASES.find((opcion) => opcion.id === clase)
  const total = vuelo.precio * pasajeros * claseElegida.factor
  const nombreValido = nombre.trim().length > 0

  function enviar(evento) {
    evento.preventDefault()
    if (!nombreValido) return

    onReservar({
      nombre: nombre.trim(),
      vuelo,
      pasajeros,
      clase: claseElegida.nombre,
      total,
    })

    setNombre('')
    setPasajeros(1)
    setClase('economica')
  }

  return (
    <section className="panel reserva-panel">
      <div className="titulo-seccion">
        <span className="paso">2</span>
        <div>
          <p className="eyebrow">Completa los datos</p>
          <h2>Reserva tu vuelo</h2>
        </div>
      </div>

      <div className="detalle-vuelo">
        <div>
          <span>Vuelo {vuelo.id}</span>
          <strong>{nombreCiudad(vuelo.origen)} → {nombreCiudad(vuelo.destino)}</strong>
        </div>
        <div>
          <span>Avión</span>
          <strong>{vuelo.avion}</strong>
        </div>
        <div>
          <span>Salida</span>
          <strong>{vuelo.hora}</strong>
        </div>
        <div>
          <span>Tarifa base</span>
          <strong>{formatoPrecio(vuelo.precio)}</strong>
        </div>
      </div>

      <form className="formulario-reserva" onSubmit={enviar}>
        <label className="campo-formulario campo-nombre">
          <span>Nombre del pasajero</span>
          <input
            type="text"
            value={nombre}
            onChange={(evento) => setNombre(evento.target.value)}
            placeholder="Ej. Ana García"
          />
        </label>

        <div className="campo-formulario">
          <span>Pasajeros</span>
          <div className="contador">
            <button type="button" onClick={() => setPasajeros((cantidad) => Math.max(1, cantidad - 1))} aria-label="Quitar pasajero">−</button>
            <strong>{pasajeros}</strong>
            <button type="button" onClick={() => setPasajeros((cantidad) => cantidad + 1)} aria-label="Agregar pasajero">+</button>
          </div>
        </div>

        <fieldset className="campo-formulario opciones-clase">
          <legend>Clase</legend>
          {CLASES.map((opcion) => (
            <label key={opcion.id} className={clase === opcion.id ? 'clase-activa' : ''}>
              <input
                type="radio"
                name="clase"
                value={opcion.id}
                checked={clase === opcion.id}
                onChange={(evento) => setClase(evento.target.value)}
              />
              <span>{opcion.nombre}</span>
              <small>×{opcion.factor}</small>
            </label>
          ))}
        </fieldset>

        <div className="resumen-total">
          <span>Total de la reserva</span>
          <strong>{formatoPrecio(total)}</strong>
          <small>{pasajeros} {pasajeros === 1 ? 'pasajero' : 'pasajeros'} · {claseElegida.nombre}</small>
        </div>

        <button className="boton-reservar" type="submit" disabled={!nombreValido}>
          ✅ Reservar
        </button>
      </form>
    </section>
  )
}
