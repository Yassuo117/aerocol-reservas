export const CIUDADES = [
  { codigo: 'CTG', nombre: 'Cartagena' },
  { codigo: 'BOG', nombre: 'Bogotá' },
  { codigo: 'MDE', nombre: 'Medellín' },
  { codigo: 'BAQ', nombre: 'Barranquilla' },
  { codigo: 'SMR', nombre: 'Santa Marta' },
  { codigo: 'CLO', nombre: 'Cali' },
]

export const VUELOS = [
  { id: 'v1', origen: 'CTG', destino: 'BOG', avion: 'Airbus A320', hora: '06:30', precio: 320000 },
  { id: 'v2', origen: 'CTG', destino: 'BOG', avion: 'Boeing 737', hora: '14:20', precio: 385000 },
  { id: 'v3', origen: 'BOG', destino: 'CTG', avion: 'Airbus A319', hora: '08:15', precio: 340000 },
  { id: 'v4', origen: 'MDE', destino: 'BOG', avion: 'ATR 72', hora: '09:05', precio: 260000 },
  { id: 'v5', origen: 'BAQ', destino: 'CLO', avion: 'Airbus A320', hora: '11:40', precio: 430000 },
  { id: 'v6', origen: 'SMR', destino: 'MDE', avion: 'Embraer 190', hora: '17:10', precio: 295000 },
]

export const CLASES = [
  { id: 'economica', nombre: 'Económica', factor: 1 },
  { id: 'ejecutiva', nombre: 'Ejecutiva', factor: 1.6 },
  { id: 'primera', nombre: 'Primera', factor: 2.4 },
]

export function nombreCiudad(codigo) {
  return CIUDADES.find((ciudad) => ciudad.codigo === codigo)?.nombre ?? codigo
}

export function formatoPrecio(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)
}
