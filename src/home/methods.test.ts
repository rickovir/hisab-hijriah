import { expect, it } from 'vitest'
import { calculateYear as classicalYear, DEFAULT_LIMIT, isVisible, type MonthResult } from '../classical/calc.ts'
import { calculateYear, MABIMS } from '../ephemeris/calc.ts'
import { DEFAULT_PLACE } from '../ephemeris/places.ts'
import { classicalHeightLimit, exampleHeights } from './methods.ts'

it('backs the heights and averages the landing page states', () => {
  const { classical, ephemeris } = exampleHeights()
  expect(classical).toBeCloseTo(10.5, 1)
  expect(ephemeris).toBeCloseTo(6.1, 1)

  const more: number[] = []
  for (let year = 1440; year <= 1460; year++) {
    const exact = calculateYear(year, DEFAULT_PLACE, MABIMS)
    classicalYear(year, DEFAULT_LIMIT)
      .slice(0, 12)
      .forEach((r, i) => r.evening === exact[i].evening && more.push(r.height / 60 - exact[i].altitude))
  }
  expect(more.length).toBe(240)
  expect(more.filter((d) => d > 0).length).toBe(226)
  expect(more.reduce((a, b) => a + b) / more.length).toBeCloseTo(2.3, 1)
})

it('puts the classical limit of 7 at a height of about 6°28′', () => {
  const at = (height: number) => isVisible({ height } as MonthResult, DEFAULT_LIMIT)
  expect([at(6 * 60 + 27), at(6 * 60 + 28)]).toEqual([false, true])
  expect(classicalHeightLimit(DEFAULT_LIMIT) * 60).toBeCloseTo(387.7, 1)
})
