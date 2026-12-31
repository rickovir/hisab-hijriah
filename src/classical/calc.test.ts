import { describe, expect, it } from 'vitest'
import { calculateMonth, calculateYear, isVisible, MAX_YEAR, MIN_YEAR } from './calc.ts'
import { sheetValues } from './sheet.ts'
import excelYears from './fixtures/excel-years.json'
import excelSteps from './fixtures/excel-steps.json'

// The fixtures were read from cariburujbulan-corrected.xlsx after Excel calculated it.
describe('classical calculation against Excel', () => {
  it('matches every month from 1392 to Muharram 1481', () => {
    expect(excelYears).toHaveLength(1069)
    for (const [year, month, inWeek, conjunction, height, visible] of excelYears as number[][]) {
      const r = calculateMonth(year, month)
      expect(
        [r.conjunctionInWeek, r.conjunction, r.height, isVisible(r, 7)],
        `${month}/${year}`,
      ).toEqual([inWeek, conjunction, height, visible])
    }
  })

  it('matches every month length', () => {
    const all = excelYears as (number | null)[][]
    for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
      const rows = calculateYear(y, 7).slice(0, 12)
      expect(rows.map((r) => [r.daysIfAccepted, r.daysByLimit]), `${y}`).toEqual(
        all.filter((r) => r[0] === y).map((r) => [r[6], r[7]]),
      )
    }
  })

  it('matches every worked step on sheet TABEL for six sample years', () => {
    expect(excelSteps).toHaveLength(72)
    for (const { y, m, ...cells } of excelSteps as unknown as Record<string, number>[]) {
      const actual = sheetValues(calculateMonth(y, m)) as Record<string, number | string>
      for (const [cell, expected] of Object.entries(cells)) {
        if (!(cell in actual)) throw new Error(`Cell ${cell} is not covered`)
        // The sheet can show a full circle as 12 signs here; the app shows 0.
        if (cell === 'Q19') expect(actual[cell]).toBe(expected % 12)
        else if (typeof expected === 'number')
          expect(actual[cell], `${cell} ${m}/${y}`).toBeCloseTo(expected, 6)
        else expect(actual[cell], `${cell} ${m}/${y}`).toBe(expected)
      }
    }
  })
})

describe('limits', () => {
  it('starts one day later when the crescent does not reach the limit', () => {
    const low = calculateYear(1448, 0)
    const high = calculateYear(1448, 13.5)
    low.forEach((r, i) => expect(high[i].startByLimit).toBe(r.startByLimit + 1))
  })

  it('keeps months at 29 or 30 days for any limit', () => {
    for (const limit of [0, 2, 4.5, 7, 10, 13])
      for (let y = MIN_YEAR; y <= MAX_YEAR; y++)
        for (const r of calculateYear(y, limit).slice(0, 12))
          expect([29, 30], `${r.month}/${y} at ${limit}`).toContain(r.daysByLimit)
  })

  it('rejects years outside the tables', () => {
    expect(() => calculateMonth(1391, 1)).toThrow(RangeError)
    expect(() => calculateMonth(1482, 1)).toThrow(RangeError)
  })
})
