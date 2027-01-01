import { expect, it } from 'vitest'
import { landingYear } from './next.ts'

const day = (iso: string) => Math.round((Date.parse(iso) - Date.UTC(2000, 0, 1)) / 86_400_000)
const next = (iso: string) => {
  const r = landingYear(day(iso))
  return [r.year, r.next.year, r.next.month]
}

const dates = (iso: string) => landingYear(day(iso)).dates.map((d) => [d.month, d.year])

it('lists the next Ramadan, Eid al-Fitr and Eid al-Adha, soonest first', () => {
  expect(dates('2027-01-01')).toEqual([[9, 1448], [10, 1448], [12, 1448]])
  const { dates: days } = landingYear(day('2027-01-01'))
  expect(days.map((d) => d.day)).toEqual(['2027-02-08', '2027-03-10', '2027-05-17'].map(day))
  // Eid al-Adha is still to come after its month has begun.
  expect(dates('2027-05-12')).toEqual([[12, 1448], [9, 1449], [10, 1449]])
  expect(dates('2027-05-20')).toEqual([[9, 1449], [10, 1449], [12, 1449]])
})

it('finds the next Ramadan, Shawwal or Dhu al-Hijjah', () => {
  expect(next('2027-01-01')).toEqual([1448, 1448, 9])
  // On the first day of Ramadan it is still Ramadan, and the day after it is Shawwal.
  expect(next('2027-02-08')).toEqual([1448, 1448, 9])
  expect(next('2027-02-09')).toEqual([1448, 1448, 10])
  expect(next('2027-04-01')).toEqual([1448, 1448, 12])
  // After Dhu al-Hijjah has begun, it is Ramadan of the next year.
  expect(next('2027-05-20')).toEqual([1448, 1449, 9])
})
