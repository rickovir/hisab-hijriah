import { describe, expect, it } from 'vitest'
import { calculateConjunction, calculateMonth, calculateYear, MABIMS, MAX_YEAR, MIN_YEAR, type Place } from './calc.ts'
import { hourData, interpolate, signed } from './positions.ts'
import { DEFAULT_PLACE, PLACES } from './places.ts'
import jpl from './fixtures/jpl-1448.json'

const EPOCH_JD = 2451544.5
// LF PBNU's reference point, also used for the JPL request.
const pbnu: Place = { id: 'pbnu', name: 'PBNU', latitude: -6.1902778, longitude: 106.8472222, zone: 7 }
const month = (i: number) => (i <= 12 ? calculateMonth(1448, i, pbnu) : calculateMonth(1449, 1, pbnu))
const ARCSEC = 1 / 3600

describe('against NASA JPL Horizons, 1448 H', () => {
  it.each(jpl)('month $month', (ref) => {
    const r = month(ref.month)
    // JPL's sun and moon should share a longitude at our conjunction. The moon gains
    // about half an arc second on the sun each second.
    expect((r.conjunction / 24 + EPOCH_JD - ref.conjunctionJd) * 86400).toBeCloseTo(0, 1)
    expect(Math.abs(signed(ref.sunLongitude - ref.moonLongitude))).toBeLessThan(10 * ARCSEC)
    expect(Math.abs(r.altitude - ref.moonAltitude)).toBeLessThan(30 * ARCSEC)
    expect(Math.abs(r.moonAzimuth - ref.moonAzimuth)).toBeLessThan(30 * ARCSEC)
    expect(Math.abs(r.sunAzimuth - ref.sunAzimuth)).toBeLessThan(30 * ARCSEC)
    const s = interpolate(r.sunset)
    expect(Math.abs(s.moonDec - ref.moonDec)).toBeLessThan(30 * ARCSEC)
    expect(Math.abs(signed(s.moonRa - ref.moonRa))).toBeLessThan(30 * ARCSEC)
  })
})

describe('against published Indonesian figures', () => {
  // BMKG conjunction times in UT, as reported by NU Online for each month.
  it.each([
    [1, '2026-06-15T02:54:02Z'],
    [2, '2026-07-14T09:43:28Z'],
    [3, '2026-08-12T17:36:34Z'],
    [5, '2026-10-10T15:49:55Z'],
    [6, '2026-11-09T07:01:55Z'],
    [7, '2026-12-09T00:51:45Z'],
  ])('BMKG conjunction for month %i of 1448', (m, time) => {
    const hours = (Date.parse(time) - Date.UTC(2000, 0, 1)) / 3_600_000
    expect(Math.abs(calculateConjunction(1448, m).conjunction - hours) * 3600).toBeLessThan(5)
  })

  it('BMKG sunset in Merauke on 15 June 2026', () => {
    const r = calculateMonth(1448, 1, PLACES.find((p) => p.id === 'merauke')!)
    const hours = (Date.parse('2026-06-15T17:27:47+09:00') - Date.UTC(2000, 0, 1)) / 3_600_000
    expect(Math.abs(r.sunset - hours) * 3600).toBeLessThan(5)
  })

  it.each([
    [1, '2026-06-17'],
    [2, '2026-07-16'],
    [4, '2026-09-13'],
    [5, '2026-10-12'],
  ])('LF PBNU start of month %i of 1448', (m, date) => {
    const row = calculateYear(1448, pbnu, MABIMS)[m - 1]
    expect(new Date(Date.UTC(2000, 0, 1 + row.start)).toISOString().slice(0, 10)).toBe(date)
  })
})

describe('every supported year', () => {
  it('has months of 29 or 30 days, looked for within a day of the conjunction', () => {
    for (let y = MIN_YEAR; y <= MAX_YEAR; y++)
      for (const r of calculateYear(y, DEFAULT_PLACE, MABIMS).slice(0, 12)) {
        expect([29, 30], `${r.month}/${y}`).toContain(r.days)
        expect(r.age).toBeGreaterThanOrEqual(0)
        expect(r.age).toBeLessThan(24.1)
      }
  })

  it('gives sensible months for every city', () => {
    for (const place of PLACES)
      for (let y = 1440; y <= 1460; y++)
        for (const r of calculateYear(y, place, MABIMS).slice(0, 12))
          expect([29, 30], `${place.id} ${r.month}/${y}`).toContain(r.days)
  })

  it('keeps hourly figures continuous', () => {
    const a = hourData(232000)
    const b = hourData(232001)
    expect(signed(b.moonLongitude - a.moonLongitude)).toBeGreaterThan(0.45)
    expect(a.illumination).toBeGreaterThanOrEqual(0)
    expect(a.illumination).toBeLessThanOrEqual(1)
  })
})
