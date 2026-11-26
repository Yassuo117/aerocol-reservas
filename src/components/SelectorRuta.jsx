import SelectCiudad from './SelectCiudad.jsx'

export default function SelectorRuta({ ciudades, origen, destino, onOrigen, onDestino }) {
  const destinos = ciudades.filter((ciudad) => ciudad.codigo !== origen)

  function cambiarOrigen(nuevoOrigen) {
    onOrigen(nuevoOrigen)
    if (nuevoOrigen === destino) onDestino('')
  }

  return (
    <section className="panel buscador">
      <div className="titulo-seccion">
        <span className="paso">1</span>
        <div>
          <p className="eyebrow">Planea tu viaje</p>
          <h2>Busca una ruta</h2>
        </div>
      </div>

      <div className="controles-ruta">
        <SelectCiudad etiqueta="Origen" valor={origen} opciones={ciudades} onChange={cambiarOrigen} />
        <span className="flecha-ruta" aria-hidden="true">→</span>
        <SelectCiudad
          etiqueta="Destino"
          valor={destino}
          opciones={destinos}
          onChange={onDestino}
          disabled={!origen}
        />
      </div>
    </section>
  )
}
