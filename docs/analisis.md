# Análisis previo del proyecto

## Estado actual y cambios planeados

### 1. ¿Dónde viven `origen` y `destino`?

Los dos estados viven en `App` porque los necesitan varios componentes. `SelectorRuta` los modifica y `ListaVuelos` usa sus valores para mostrar la ruta elegida. Si vivieran dentro de `SelectCiudad`, cada selector conocería solamente su propio dato y `App` no podría filtrar los vuelos usando ambos valores.

### 2. ¿Qué necesita `ListaVuelos` para seleccionar una tarjeta?

Además de los vuelos y los nombres de las ciudades, recibe `seleccionado` y `onSeleccionar`. El primer dato permite resaltar la tarjeta activa. La función permite que `TarjetaVuelo` avise hacia arriba cuál vuelo eligió el usuario.

### 3. Forma de una reserva

```js
{
  id,
  nombre,
  vuelo,
  pasajeros,
  clase,
  total,
  fecha
}
```

Se guarda el objeto `vuelo` porque así la sección de reservas puede mostrar el trayecto, la hora y el avión sin volver a buscar esa información.

### 4. ¿Dónde vive el estado de las reservas?

Vive en `App`. El formulario necesita agregar reservas y `MisReservas` necesita mostrarlas y eliminarlas. `App` es el ancestro común más cercano y puede pasar los datos y funciones mediante props.

## Árbol de componentes y props

```text
App
├── Header
├── SelectorRuta
│   ├── SelectCiudad (origen, ciudades, onChange)
│   └── SelectCiudad (destino, ciudades filtradas, onChange)
├── ListaVuelos (vuelos, seleccionado, onSeleccionar, orden, onOrden)
│   └── TarjetaVuelo × N (vuelo, seleccionado, onSeleccionar)
├── FormularioReserva (vuelo, onReservar) [solo cuando hay selección]
├── MisReservas (reservas, onEliminar)
└── Footer
```

## Estados y ubicación

| Estado | Componente | Razón |
| --- | --- | --- |
| `origen`, `destino` | `App` | Se usan para filtrar y mostrar la ruta. |
| `seleccionado` | `App` | Lo necesitan la lista y el formulario. |
| `orden` | `App` | Cambia la lista completa y debe mantenerse al cambiar de ruta. |
| `reservas` | `App` | Se agrega desde el formulario y se muestra/elimina en otra sección. |
| `nombre`, `pasajeros`, `clase` | `FormularioReserva` | Solo los necesita el formulario durante la captura. |

El total no se guarda como estado porque depende de datos que ya existen: precio, pasajeros y factor de clase. Se calcula en cada render y de esta forma no puede quedar desactualizado.
