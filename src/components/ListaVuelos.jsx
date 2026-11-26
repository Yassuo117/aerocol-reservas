import TarjetaVuelo from './TarjetaVuelo.jsx'

export default function ListaVuelos({
  vuelos,
  rutaLista,
  nombreOrigen,
  nombreDestino,
  seleccionado,
  onSeleccionar,
  orden,
  onOrden,
}) {
  if (!rutaLista) {
    return (
      <section className="panel estado-inicial">
        <span className="estado-icono">🗺️</span>
        <h2>Elige un origen y un destino</h2>
        <p>Te mostraremos los vuelos disponibles para esa ruta.</p>
      </section>
    )
  }

  return (
    <section className="resultados">
      <div className="cabecera-resultados">
        <div>
          <p className="eyebrow">{nombreOrigen} → {nombreDestino}</p>
          <h2>{vuelos.length} {vuelos.length === 1 ? 'vuelo disponible' : 'vuelos disponibles'}</h2>
        </div>
        <label className="control-orden">
          <span>Ordenar por</span>
          <select value={orden} onChange={(evento) => onOrden(evento.target.value)}>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="hora">Hora de salida</option>
            <option value="avion">Avión (A–Z)</option>
          </select>
        </label>
      </div>

      {vuelos.length > 0 ? (
        <div className="lista-vuelos">
          {vuelos.map((vuelo) => (
            <TarjetaVuelo
              key={vuelo.id}
              vuelo={vuelo}
              seleccionado={seleccionado?.id === vuelo.id}
              onSeleccionar={onSeleccionar}
            />
          ))}
        </div>
      ) : (
        <div className="panel sin-resultados">
          <span>🛬</span>
          <h3>No encontramos vuelos para esta ruta</h3>
          <p>Prueba con otra combinación de ciudades.</p>
        </div>
      )}
    </section>
  )
}
