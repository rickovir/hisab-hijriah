import { expect, it } from 'vitest'
import { contour, type Point } from './contour.ts'

const COLS = 41
const ROWS = 21
const fieldOf = (f: (c: number, r: number) => number) =>
  Array.from({ length: COLS * ROWS }, (_, i) => f(i % COLS, Math.floor(i / COLS)))
const area = (ring: Point[]) =>
  ring.reduce((sum, [x, y], i) => {
    const [x2, y2] = ring[(i + 1) % ring.length]
    return sum + (x * y2 - x2 * y) / 2
  }, 0)
const total = (rings: Point[][]) => Math.abs(rings.reduce((sum, r) => sum + area(r), 0))

it('places the edge between grid points', () => {
  const { rings, lines } = contour(fieldOf((c) => 12.25 - c), COLS, ROWS)
  expect(rings).toHaveLength(1)
  expect(total(rings)).toBeCloseTo(12.25 * 20, 6)
  expect(lines).toHaveLength(1)
  for (const [x] of lines[0]) expect(x).toBeCloseTo(12.25, 6)
  expect(lines[0].map(([, y]) => y).toSorted((a, b) => a - b)).toEqual(Array.from({ length: ROWS }, (_, i) => i))
})

it('follows a closed area and a hole', () => {
  const ring = fieldOf((c, r) => 3 - Math.abs(Math.hypot(c - 20, r - 10) - 5))
  const { rings, lines } = contour(ring, COLS, ROWS)
  expect(rings).toHaveLength(2)
  expect(lines).toHaveLength(2)
  expect(total(rings)).toBeCloseTo(Math.PI * (64 - 4), 0)
})

it('covers all of the map or none of it', () => {
  const all = contour(fieldOf(() => 1), COLS, ROWS)
  expect(total(all.rings)).toBe(40 * 20)
  expect(all.lines).toEqual([])
  expect(contour(fieldOf(() => -1), COLS, ROWS)).toEqual({ rings: [], lines: [] })
})

it('joins areas that touch at a corner without losing an edge', () => {
  const { rings } = contour(fieldOf((c, r) => ((c + r) % 2 ? 1 : -1)), COLS, ROWS)
  expect(total(rings)).toBeGreaterThan(300)
})
