import { expect, it } from 'vitest'
import { calculateYear as classicalYear } from '../classical/calc.ts'
import { calculateYear, MABIMS, moonPosition, skyOn } from './calc.ts'
import { hilalView } from './hilal.ts'
import { DEFAULT_PLACE, PLACES } from './places.ts'

const rows = calculateYear(1448, DEFAULT_PLACE, MABIMS)

it('puts the moon where the working puts it at sunset, and on the horizon at moonset', () => {
  for (const place of PLACES)
    for (const r of calculateYear(1448, place, MABIMS)) {
      const p = moonPosition(r.sunset, place)
      expect(p.altitude).toBeCloseTo(r.altitude, 3)
      expect(p.azimuth).toBeCloseTo(r.moonAzimuth, 3)
      expect(moonPosition(hilalView(r).moonset, place).altitude).toBeCloseTo(-0.575, 2)
    }
})

it('describes Ramadhan 1448 from Jakarta', () => {
  const v = hilalView(rows[8])
  expect(v.up).toBe(true)
  expect(v.fromWest).toBeCloseTo(-11.2, 1)
  expect(v.besideSun).toBeCloseTo(4.3, 1)
  expect(v.aboveSun).toBeCloseTo(6.9, 1)
  // The sun is below and to the left, so the bright edge is too.
  expect(v.tilt).toBeGreaterThan(90)
  expect(v.tilt).toBeLessThan(180)
})

it('says when the moon sets before the sun', () => {
  expect(rows.map((r) => hilalView(r).up)).toEqual(rows.map((r) => ![2, 6, 10].includes(r.month)))
})

it('uses the evening that the classical tables chose', () => {
  for (const r of classicalYear(1448, 7)) expect(skyOn(r.evening, DEFAULT_PLACE).evening).toBe(r.evening)
})
