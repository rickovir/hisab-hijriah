import { expect, it } from 'vitest'
import { hijriDate, monthsOf, moonAt, pasaran, weekdayIndex } from './calendar.ts'
import { parseRoute, YEARS } from './route.ts'

const day = (iso: string) => (Date.parse(iso) - Date.UTC(2000, 0, 1)) / 86_400_000
const classical = parseRoute('#/1448')
const ephemeris = parseRoute('#/ephemeris/1448')

it('knows the weekday and market day of well-known dates', () => {
  // Indonesian independence and the first day of the Javanese calendar were both Friday Legi.
  expect([weekdayIndex(day('1945-08-17')), pasaran(day('1945-08-17'))]).toEqual([5, 0])
  expect([weekdayIndex(day('1633-07-08')), pasaran(day('1633-07-08'))]).toEqual([5, 0])
})

it('finds the Hijri date of any day', () => {
  expect(hijriDate(ephemeris, day('2027-01-01'))).toEqual({ year: 1448, month: 7, date: 22 })
  expect(hijriDate(ephemeris, day('2027-02-08'))).toEqual({ year: 1448, month: 9, date: 1 })
  expect(hijriDate(classical, day('1800-01-01'))).toBeUndefined()
  for (const [route, years] of [[ephemeris, YEARS.ephemeris], [classical, YEARS.classical]] as const)
    for (let y = years[0]; y <= years[1]; y += 11)
      for (const m of monthsOf(route, y))
        for (const d of [1, m.days])
          expect(hijriDate(route, m.start + d - 1)).toEqual({ year: y, month: m.month, date: d })
})

it('joins every month to the next', () => {
  const lengths = new Set<number>()
  for (let y = 1392; y <= 1480; y++)
    for (const m of monthsOf(classical, y)) lengths.add(m.days)
  expect(Math.max(...lengths)).toBeLessThanOrEqual(31)
  expect(Math.min(...lengths)).toBeGreaterThanOrEqual(28)
})

it('draws a growing crescent at the start and a full moon in the middle', () => {
  const m = monthsOf(ephemeris)[8]
  expect(moonAt(m.start + 1, 7)).toMatchObject({ waxing: true })
  expect(moonAt(m.start + 1, 7).lit).toBeLessThan(0.1)
  expect(moonAt(m.start + 14, 7).lit).toBeGreaterThan(0.97)
  expect(moonAt(m.start + 24, 7).waxing).toBe(false)
})
