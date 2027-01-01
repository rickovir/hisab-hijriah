import { calculateConjunction, MABIMS, type Criteria, type Place, type Spot } from './calc.ts'
import { calculateCities } from './cities.ts'
import { PLACES } from './places.ts'
import { sightingOn, stateOf, zonesOf, type Rule, type SpotState } from './visibility.ts'

/** Places abroad have no time zone in the app, so their times are shown in UT only. */
export type WorldPlace = Spot & Pick<Place, 'id' | 'name'>

const inIndonesia = (id: string): WorldPlace => PLACES.find((p) => p.id === id)!

export const WORLD_PLACES: WorldPlace[] = [
  inIndonesia('jakarta'),
  inIndonesia('sabang'),
  inIndonesia('merauke'),
  { id: 'makkah', name: 'Makkah', latitude: 21.423, longitude: 39.826 },
  { id: 'cairo', name: 'Cairo', latitude: 30.044, longitude: 31.236 },
  { id: 'istanbul', name: 'Istanbul', latitude: 41.008, longitude: 28.978 },
  { id: 'london', name: 'London', latitude: 51.507, longitude: -0.128 },
  { id: 'new-york', name: 'New York', latitude: 40.713, longitude: -74.006 },
]

/**
 * The two evenings on offer: the day of the conjunction (its date in UT) and the next day.
 * `usual` is the evening Indonesia looks. The tests check that it is always one of the two.
 */
export function worldEvenings(year: number, month: number) {
  const { conjunction } = calculateConjunction(year, month)
  const day = Math.floor(conjunction / 24)
  return { conjunction, evenings: [day, day + 1], usual: calculateCities(year, month, MABIMS).evening }
}

/** The map covers every longitude, and latitudes from 60° north to 60° south. */
export const NORTH = 60
const STEP = 2
export const COLS = 360 / STEP + 1
export const ROWS = (2 * NORTH) / STEP + 1
export const longitudeAt = (col: number) => col * STEP - 180
export const latitudeAt = (row: number) => NORTH - row * STEP

/** One number for each point of the grid, row by row from the north-west corner. */
type Field = Float64Array
export interface WorldGrid extends Record<Rule, Field> {
  lag: Field
  age: Field
  altitude: Field
  elongation: Field
}

/** Fills the grid one row at a time, so the page can stay responsive. Returns it when done. */
export function* fillGrid(evening: number, conjunction: number): Generator<undefined, WorldGrid> {
  const field = () => new Float64Array(COLS * ROWS)
  const grid: WorldGrid = {
    odeh: field(), yallop: field(), lag: field(), age: field(), altitude: field(), elongation: field(),
  }
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const at = row * COLS + col
      const spot = { latitude: latitudeAt(row), longitude: longitudeAt(col) }
      const { sky, values, age } = sightingOn(evening, spot, conjunction)
      grid.odeh[at] = values.odeh
      grid.yallop[at] = values.yallop
      grid.lag[at] = sky.lag
      grid.age[at] = age
      grid.altitude[at] = sky.altitude
      grid.elongation[at] = sky.elongation
    }
    yield
  }
  return grid
}

export const gridStates = (grid: WorldGrid, rule: Rule): SpotState[] =>
  Array.from(grid.lag, (lag, i) => stateOf(rule, grid[rule][i], lag, grid.age[i]))

/** Fields that are zero or more inside an area, and below zero outside it. */
export const areas = {
  /** From the widest zone to the best one, each lying on top of the one before. */
  zones: (grid: WorldGrid, rule: Rule) =>
    zonesOf(rule)
      .filter(([, limit]) => limit > -Infinity)
      .reverse()
      .map(([zone, limit]) => ({ zone, field: grid[rule].map((v) => v - limit) })),
  set: (grid: WorldGrid) => grid.lag.map((v) => -v),
  early: (grid: WorldGrid) => grid.age.map((v) => -v),
  /** Where both limits are met after the conjunction, as in `meets`. */
  met: (grid: WorldGrid, c: Criteria) =>
    grid.altitude.map((v, i) => Math.min(v - c.altitude, grid.elongation[i] - c.elongation, grid.age[i])),
}
