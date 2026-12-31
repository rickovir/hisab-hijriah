import type { Place } from './calc.ts'

/** City centres. The horizon is taken at sea level for all of them. */
export const PLACES: Place[] = [
  { id: 'sabang', name: 'Sabang', latitude: 5.894, longitude: 95.316, zone: 7 },
  { id: 'banda-aceh', name: 'Banda Aceh', latitude: 5.548, longitude: 95.324, zone: 7 },
  { id: 'medan', name: 'Medan', latitude: 3.595, longitude: 98.672, zone: 7 },
  { id: 'padang', name: 'Padang', latitude: -0.947, longitude: 100.417, zone: 7 },
  { id: 'palembang', name: 'Palembang', latitude: -2.976, longitude: 104.775, zone: 7 },
  { id: 'pontianak', name: 'Pontianak', latitude: -0.027, longitude: 109.334, zone: 7 },
  { id: 'jakarta', name: 'Jakarta', latitude: -6.19, longitude: 106.847, zone: 7 },
  { id: 'semarang', name: 'Semarang', latitude: -6.967, longitude: 110.417, zone: 7 },
  { id: 'yogyakarta', name: 'Yogyakarta', latitude: -7.796, longitude: 110.369, zone: 7 },
  { id: 'surabaya', name: 'Surabaya', latitude: -7.257, longitude: 112.752, zone: 7 },
  { id: 'denpasar', name: 'Denpasar', latitude: -8.65, longitude: 115.217, zone: 8 },
  { id: 'banjarmasin', name: 'Banjarmasin', latitude: -3.317, longitude: 114.592, zone: 8 },
  { id: 'makassar', name: 'Makassar', latitude: -5.148, longitude: 119.432, zone: 8 },
  { id: 'manado', name: 'Manado', latitude: 1.475, longitude: 124.842, zone: 8 },
  { id: 'kupang', name: 'Kupang', latitude: -10.178, longitude: 123.607, zone: 8 },
  { id: 'ambon', name: 'Ambon', latitude: -3.695, longitude: 128.181, zone: 9 },
  { id: 'jayapura', name: 'Jayapura', latitude: -2.533, longitude: 140.717, zone: 9 },
  { id: 'merauke', name: 'Merauke', latitude: -8.493, longitude: 140.402, zone: 9 },
]
export const DEFAULT_PLACE = PLACES.find((p) => p.id === 'jakarta')!
export const ZONES = { 7: 'WIB', 8: 'WITA', 9: 'WIT' } as const
