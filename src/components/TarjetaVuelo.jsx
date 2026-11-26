import { formatoPrecio } from '../data/vuelos.js'

export default function TarjetaVuelo({ vuelo, seleccionado, onSeleccionar }) {
  return (
    <article className={`tarjeta-vuelo ${seleccionado ? 'seleccionada' : ''}`}>
      <div className="vuelo-hora">
        <strong>{vuelo.hora}</strong>
        <span>Salida</span>
      </div>
      <div className="vuelo-trayecto">
        <span>{vuelo.origen}</span>
        <div className="linea-vuelo"><span>✈</span></div>
        <span>{vuelo.destino}</span>
      </div>
      <div className="vuelo-avion">
        <span>Vuelo {vuelo.id}</span>
        <strong>{vuelo.avion}</strong>
      </div>
      <div className="vuelo-precio">
        <span>Desde</span>
        <strong>{formatoPrecio(vuelo.precio)}</strong>
      </div>
      <button className="boton-ver" type="button" onClick={() => onSeleccionar(vuelo)}>
        {seleccionado ? 'Seleccionado' : 'Ver vuelo'}
      </button>
    </article>
  )
}
