import { expect, it } from 'vitest'
import { calculateYear, MABIMS } from './calc.ts'
import { calculateCities } from './cities.ts'
import { PLACES } from './places.ts'

const day = (iso: string) => (Date.parse(iso) - Date.UTC(2000, 0, 1)) / 86_400_000
const idsOf = (m: ReturnType<typeof calculateCities>, state: string) =>
  m.cities.filter((c) => c.state === state).map((c) => c.place.id)

it('splits 1 Muharram 1448 between the far west and the rest', () => {
  const m = calculateCities(1448, 1, MABIMS)
  expect(m.evening).toBe(day('2026-06-15'))
  expect(idsOf(m, 'met')).toEqual(['sabang', 'banda-aceh', 'medan'])
  expect(m.cities.filter((c) => c.start === day('2026-06-16'))).toHaveLength(3)
  expect(m.cities.filter((c) => c.start === day('2026-06-17'))).toHaveLength(15)
  expect(m.start).toBe(day('2026-06-16'))
  // Kemenag published elongations of 5.64 to 6.98 degrees for that evening.
  const elongations = m.cities.map((c) => c.sky.elongation)
  expect(Math.min(...elongations)).toBeCloseTo(5.64, 2)
  expect(Math.max(...elongations)).toBeCloseTo(6.98, 2)
})

it('agrees everywhere on Ramadan 1448', () => {
  const m = calculateCities(1448, 9, MABIMS)
  expect(m.evening).toBe(day('2027-02-07'))
  expect(idsOf(m, 'met')).toHaveLength(18)
  expect(new Set(m.cities.map((c) => c.start))).toEqual(new Set([day('2027-02-08')]))
})

it('shows one evening when the conjunction comes after sunset in the east', () => {
  const m = calculateCities(1448, 10, MABIMS)
  expect(idsOf(m, 'early')).toEqual(['jayapura', 'merauke'])
  expect(idsOf(m, 'met')).toEqual([])
  expect(new Set(m.cities.map((c) => c.sky.evening))).toEqual(new Set([day('2027-03-08')]))
  expect(new Set(m.cities.map((c) => c.start))).toEqual(new Set([day('2027-03-10')]))
})

it("keeps every city's own start, and the shared evening gives the earliest one", () => {
  for (let year = 1430; year <= 1470; year++) {
    const own = PLACES.map((place) => calculateYear(year, place, MABIMS))
    for (let i = 0; i < 12; i++) {
      const m = calculateCities(year, i + 1, MABIMS)
      expect(m.cities.map((c) => c.start)).toEqual(own.map((rows) => rows[i].start))
      expect(m.start).toBe(m.evening + (m.cities.some((c) => c.state === 'met') ? 1 : 2))
    }
  }
})
