import { expect, it } from 'vitest'
import { placeLetters } from './letters.ts'

const COLS = 40
const ROWS = 20
const namesOf = (f: (c: number, r: number) => string) =>
  Array.from({ length: COLS * ROWS }, (_, i) => f(i % COLS, Math.floor(i / COLS)))

it('writes each letter well inside its own area', () => {
  const names = namesOf((c) => (c < 15 ? 'A' : 'B'))
  const letters = placeLetters(names, COLS, [0, COLS - 1], [5, 5], [])
  expect(letters.map((l) => l.name).toSorted()).toEqual(['A', 'B'])
  for (const { name, at: [c, r] } of letters) {
    expect(names[r * COLS + c]).toBe(name)
    expect(Math.abs(c - 14.5)).toBeGreaterThan(5)
  }
})

it('keeps away from marks, skips areas that are too thin and stays in its part of the map', () => {
  const names = namesOf((c) => (c === 20 ? 'thin' : 'A'))
  const letters = placeLetters(names, COLS, [21, COLS - 1], [5, 5], [[30, 10]])
  expect(letters.map((l) => l.name)).toEqual(['A'])
  const [c, r] = letters[0].at
  expect(c).toBeGreaterThan(20)
  expect(Math.hypot(c - 30, r - 10) * 5).toBeGreaterThan(25)
  expect(placeLetters(names, COLS, [0, COLS - 1], [5, 5], []).map((l) => l.name)).not.toContain('thin')
})
