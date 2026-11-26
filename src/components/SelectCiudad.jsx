export default function SelectCiudad({ etiqueta, valor, opciones, onChange, disabled = false }) {
  return (
    <label className="campo-ruta">
      <span>{etiqueta}</span>
      <select value={valor} onChange={(evento) => onChange(evento.target.value)} disabled={disabled}>
        <option value="">Selecciona una ciudad</option>
        {opciones.map((ciudad) => (
          <option key={ciudad.codigo} value={ciudad.codigo}>
            {ciudad.nombre} ({ciudad.codigo})
          </option>
        ))}
      </select>
    </label>
  )
}
