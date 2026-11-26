import { formatoPrecio } from '../data/vuelos.js'

export default function MisReservas({ reservas, onEliminar }) {
  return (
    <section className="reservas-seccion">
      <div className="titulo-seccion titulo-reservas">
        <span className="paso">3</span>
        <div>
          <p className="eyebrow">Tus viajes guardados</p>
          <h2>Mis reservas <span className="cantidad-reservas">{reservas.length}</span></h2>
        </div>
      </div>

      {reservas.length === 0 ? (
        <div className="panel reservas-vacias">
          <span>🎫</span>
          <h3>Aún no tienes reservas 👀</h3>
          <p>Selecciona un vuelo y completa el formulario para crear la primera.</p>
        </div>
      ) : (
        <div className="lista-reservas">
          {reservas.map((reserva) => (
            <article className="tarjeta-reserva" key={reserva.id}>
              <div className="reserva-identidad">
                <span className="reserva-icono">✈</span>
                <div>
                  <p>{reserva.nombre}</p>
                  <strong>{reserva.vuelo.origen} → {reserva.vuelo.destino}</strong>
                </div>
              </div>
              <div className="reserva-dato">
                <span>Vuelo</span>
                <strong>{reserva.vuelo.id} · {reserva.vuelo.hora}</strong>
              </div>
              <div className="reserva-dato">
                <span>Pasajeros y clase</span>
                <strong>{reserva.pasajeros} · {reserva.clase}</strong>
              </div>
              <div className="reserva-dato reserva-total">
                <span>Total</span>
                <strong>{formatoPrecio(reserva.total)}</strong>
                <small>{reserva.fecha}</small>
              </div>
              <button
                className="boton-eliminar"
                type="button"
                onClick={() => onEliminar(reserva.id)}
                aria-label={`Eliminar reserva de ${reserva.nombre}`}
                title="Eliminar reserva"
              >
                🗑️
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
