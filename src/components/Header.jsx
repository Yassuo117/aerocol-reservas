export default function Header() {
  return (
    <header className="encabezado">
      <div className="marca">
        <span className="marca-icono" aria-hidden="true">✈</span>
        <div>
          <p className="marca-nombre">AeroCol</p>
          <p className="marca-lema">Tu vuelo en un clic</p>
        </div>
      </div>
      <span className="distintivo">Vuelos nacionales</span>
    </header>
  )
}
