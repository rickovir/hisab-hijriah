import { describe, expect, it } from 'vitest'
import { PLACES } from './places.ts'
import { calculateConjunction } from './calc.ts'
import { crescentAt, RULES, sightingOn, stateOf, valuesAt } from './visibility.ts'
import odeh from './fixtures/odeh-table-6.json'

const day = (iso: string) => (Date.parse(iso) - Date.UTC(2000, 0, 1)) / 86_400_000
/** Hours after 2000-01-01 00:00 UT, from a Julian date. */
const hours = (julianDate: number) => (julianDate - 2451544.5) * 24
const valueOn = (date: string, spot: { latitude: number; longitude: number }) => sightingOn(day(date), spot, 0).values

describe('Yallop, against the 1448 maps of Utrecht University', () => {
  // The easternmost point, as longitude and latitude, where each zone is reached.
  // They are printed to 0.01 degree. The largest difference is 0.00062.
  // https://webspace.science.uu.nl/~gent0113/islam/islam_lunvis_next_year.htm
  it.each([
    ['2026-06-15', { A: [-36.75, 18.62], B: [13.16, 22.89], C: [47.54, 26.58], D: [65.66, 28.83], E: [81.85, 31.04] }],
    ['2027-02-07', { A: [4.96, 23.26], B: [61.16, 22.81], C: [97.91, 22.47], D: [116.38, 22.28], E: [132.22, 22.1] }],
    ['2027-03-08', { B: [-167.05, 41.54], C: [-131.47, 43.29], D: [-113.49, 44.34], E: [-98, 45.38] }],
  ])('zone limits on %s', (date, points) => {
    for (const [zone, [longitude, latitude]] of Object.entries(points)) {
      const { yallop } = valueOn(date, { latitude, longitude })
      expect(Math.abs(yallop - RULES.yallop[zone as 'A']), zone).toBeLessThan(0.0007)
    }
  })
})

describe('Odeh, against Table VI of the paper', () => {
  // 34 evening records, read from the printed table: the first ten, and some near each zone limit.
  it.each(odeh)('$date at $longitude, $latitude, at the time in the paper', (r) => {
    const time = hours(r.julianDate)
    const { topocentric, sideways } = crescentAt(time, r)
    // The paper rounds angles to 0.1 degree, the width to 1 arc second and the time to 1.4 minutes.
    expect(Math.abs(topocentric.height - r.arcv)).toBeLessThan(0.09)
    expect(Math.abs(Math.abs(sideways) - r.daz)).toBeLessThan(0.09)
    expect(Math.abs(topocentric.elongation - r.arcl)).toBeLessThan(0.09)
    expect(Math.abs(topocentric.width * 60 - r.widthSeconds)).toBeLessThan(1)
    expect(Math.abs(valuesAt(time, r).odeh - r.v)).toBeLessThan(0.06)
  })

  it.each(odeh.filter((r) => r.elevation <= 335))('$date at $longitude, $latitude, at our own best time', (r) => {
    expect(Math.abs(valueOn(r.date, r).odeh - r.v)).toBeLessThan(0.07)
  })

  // The paper counts the observer's elevation: from a mountain the sun sets later, so the best time
  // is up to 12 minutes later than at sea level. The app uses a sea-level horizon everywhere, so
  // these differences are expected. They are written down here, not hidden in a wide tolerance.
  it.each([
    ['2002-12-05', 1500, -0.31, 7.9],
    ['1985-01-21', 4145, -0.23, 10.6],
    ['1973-07-01', 1189, -0.2, 8.4],
    ['2003-11-24', 1350, -0.3, 8.4],
    ['1989-06-03', 4255, -0.19, 11.9],
    ['2001-12-15', 1500, -0.15, 7.5],
    ['1999-03-18', 939, -0.09, 5.2],
  ])('differs on %s, at %i m, because of elevation', (date, elevation, difference, minutes) => {
    const r = odeh.find((x) => x.date === date && x.elevation === elevation)!
    const s = sightingOn(day(date), r, 0)
    expect(s.values.odeh - r.v).toBeCloseTo(difference, 1)
    expect((hours(r.julianDate) - s.best) * 60).toBeCloseTo(minutes, 0)
  })

  it('never differs by more than 0.31, at any elevation', () => {
    for (const r of odeh) expect(Math.abs(valueOn(r.date, r).odeh - r.v), r.date).toBeLessThan(0.311)
  })
})

describe('Ramadan 1448, evening of 7 February 2027', () => {
  const { conjunction } = calculateConjunction(1448, 9)
  const makkah = { id: 'makkah', latitude: 21.423, longitude: 39.826 }
  it.each([
    ['jakarta', 0.74, 'C', -0.284, 'E'],
    ['sabang', 1.81, 'C', -0.175, 'D'],
    ['merauke', -0.53, 'C', -0.413, 'F'],
    ['makkah', 4.24, 'B', 0.073, 'B'],
  ] as const)('%s', (id, v, odehZone, q, yallopZone) => {
    const spot = [...PLACES, makkah].find((p) => p.id === id)!
    const { values, sky, age } = sightingOn(day('2027-02-07'), spot, conjunction)
    expect(values.odeh).toBeCloseTo(v, 2)
    expect(values.yallop).toBeCloseTo(q, 3)
    expect(stateOf('odeh', values.odeh, sky.lag, age)).toBe(odehZone)
    expect(stateOf('yallop', values.yallop, sky.lag, age)).toBe(yallopZone)
  })
})

it('puts a missing crescent before any zone', () => {
  expect(stateOf('odeh', 9, 0.5, 3)).toBe('A')
  expect(stateOf('odeh', 9, -0.1, 3)).toBe('set')
  expect(stateOf('odeh', 9, -0.1, -1)).toBe('early')
  expect(stateOf('odeh', -0.96, 0.5, 3)).toBe('C')
  expect(stateOf('yallop', -9, 0.5, 3)).toBe('F')
})
