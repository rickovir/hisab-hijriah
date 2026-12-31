import { expect, it } from 'vitest'
import { landingYear } from './next.ts'

const day = (iso: string) => Math.round((Date.parse(iso) - Date.UTC(2000, 0, 1)) / 86_400_000)
const next = (iso: string) => {
  const r = landingYear(day(iso))
  return [r.year, r.next.year, r.next.month]
}

it('finds the next Ramadan, Shawwal or Dhu al-Hijjah', () => {
  expect(next('2027-01-01')).toEqual([1448, 1448, 9])
  // On the first day of Ramadan it is still Ramadan, and the day after it is Shawwal.
  expect(next('2027-02-08')).toEqual([1448, 1448, 9])
  expect(next('2027-02-09')).toEqual([1448, 1448, 10])
  expect(next('2027-04-01')).toEqual([1448, 1448, 12])
  // After Dhu al-Hijjah has begun, it is Ramadan of the next year.
  expect(next('2027-05-20')).toEqual([1448, 1449, 9])
})
