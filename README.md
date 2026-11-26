# AeroCol — reservas de vuelos

AeroCol es una aplicación de práctica hecha con React. Permite buscar vuelos nacionales por origen y destino, ordenar el catálogo, seleccionar un vuelo, calcular el valor de la reserva y conservar las reservas aunque se recargue la página.

## Funcionalidades

- Búsqueda por origen y destino, sin permitir que ambas ciudades sean iguales.
- Mensaje claro cuando una ruta no tiene vuelos.
- Orden por precio, hora o nombre del avión.
- Selección y detalle visual de un vuelo.
- Formulario controlado con pasajero, cantidad y clase.
- Cálculo inmediato del total.
- Listado de reservas, eliminación y persistencia con `localStorage`.

## Árbol de componentes

```text
App
├── Header
├── SelectorRuta
│   ├── SelectCiudad (origen)
│   └── SelectCiudad (destino)
├── ListaVuelos
│   └── TarjetaVuelo × N
├── FormularioReserva
├── MisReservas
└── Footer
```

El análisis completo de estados, props y responsabilidades está en [`docs/analisis.md`](docs/analisis.md).

## Respuestas de las funcionalidades

### F1 — Formulario de reserva

Los estados `nombre`, `pasajeros` y `clase` viven en `FormularioReserva` porque ningún otro componente necesita editarlos. El total no es otro `useState`: es un dato derivado que se calcula con `precio × pasajeros × factor`. Así siempre coincide con los valores actuales. A `TarjetaVuelo` se le agregó `onSeleccionar`, una función que comunica la selección hacia `App`.

### F2 — Mis reservas

No se usa `push` porque modifica el mismo array y React podría no detectar correctamente el cambio. Se crea uno nuevo con el operador spread y se elimina con `filter`. Sin `localStorage`, las reservas desaparecerían al recargar la página. La lectura inicial y la escritura se coordinan desde `App`, donde vive el estado compartido.

### F3 — Catálogo inteligente

Se ordena `[...vuelosDeRuta]` porque `.sort()` modifica el array sobre el que trabaja; ordenar la copia protege los datos originales. El estado `orden` permanece en `App`, por lo que se conserva al cambiar de ruta. Cada tarjeta llama `onSeleccionar(vuelo)` y `App` guarda el vuelo elegido para resaltarlo y mostrar su formulario.

## Decisión de diseño

La decisión principal fue mantener en `App` solamente los estados compartidos y dejar los datos temporales del formulario dentro de `FormularioReserva`. La alternativa era guardar todo en `App`, pero habría aumentado el número de props y mezclado la búsqueda con detalles internos del formulario. Esta separación mantiene cada componente con una responsabilidad sencilla.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Verificaciones antes de entregar:

```bash
npm run lint
npm run build
```
