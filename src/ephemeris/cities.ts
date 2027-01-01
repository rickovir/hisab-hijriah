import { calculateMonth, meets, skyOn, type Criteria, type Place, type Sky } from './calc.ts'
import { PLACES } from './places.ts'

/** 'early' means the conjunction had not happened yet at this city's sunset. */
export type CityState = 'met' | 'notMet' | 'early'

export interface City {
  place: Place
  /** The sky at sunset on the evening shared by all cities. */
  sky: Sky
  state: CityState
  /** First daytime of the month by this city's own result, as on its month page. */
  start: number
}

export interface CitiesMonth {
  year: number
  month: number
  /** The evening shown for every city. */
  evening: number
  cities: City[]
  /** The earliest start: the month's start if one city is enough for all of Indonesia. */
  start: number
}

/**
 * One month in every city. When the conjunction falls between two cities' sunsets, their own pages
 * look on different evenings. Here all cities are shown on the earliest one, so they can be compared.
 */
export function calculateCities(year: number, month: number, criteria: Criteria): CitiesMonth {
  const own = PLACES.map((place) => calculateMonth(year, month, place))
  const evening = Math.min(...own.map((r) => r.evening))
  const cities = own.map((r): City => {
    const visible = meets(r, criteria)
    const start = r.evening + (visible ? 1 : 2)
    if (r.evening > evening) return { place: r.place, sky: skyOn(evening, r.place), state: 'early', start }
    return { place: r.place, sky: r, state: visible ? 'met' : 'notMet', start }
  })
  return { year, month, evening, cities, start: Math.min(...cities.map((c) => c.start)) }
}
