import { expect, it } from 'vitest'
import { MABIMS, MAX_YEAR, meets, MIN_YEAR } from './calc.ts'
import { sightingOn } from './visibility.ts'
import { areas, COLS, fillGrid, latitudeAt, longitudeAt, ROWS, worldEvenings } from './world.ts'

const gridOf = (year: number, month: number, choice: number) => {
  const { conjunction, evenings } = worldEvenings(year, month)
  const rows = fillGrid(evenings[choice], conjunction)
  for (;;) {
    const step = rows.next()
    if (step.done) return { grid: step.value, evening: evenings[choice], conjunction }
  }
}

it("always offers Indonesia's own evening", { timeout: 60_000 }, () => {
  for (let year = MIN_YEAR; year <= MAX_YEAR; year++)
    for (let month = 1; month <= 12; month++) {
      const { evenings, usual } = worldEvenings(year, month)
      expect(evenings, `${month}/${year}`).toContain(usual)
    }
})

it('opens Ramadan 1448 on 7 February 2027', () => {
  const { evenings, usual } = worldEvenings(1448, 9)
  expect(usual).toBe((Date.UTC(2027, 1, 7) - Date.UTC(2000, 0, 1)) / 86_400_000)
  expect(evenings).toEqual([usual - 1, usual])
})

// The map draws straight lines between grid points 2 degrees apart. Halfway between them, the
// drawn value must be close to the real one, also in the far south and near the 180 degree line.
it.each([[1448, 1], [1448, 4], [1448, 7], [1448, 9], [1448, 10], [1300, 6]])(
  'draws edges close to the exact ones in %i, month %i',
  (year, month) => {
    for (const choice of [0, 1]) {
      const { grid, evening, conjunction } = gridOf(year, month, choice)
      const met = areas.met(grid, MABIMS)
      for (let row = 0; row < ROWS - 1; row += 2)
        for (let col = 0; col < COLS - 1; col += 3) {
          const spot = { latitude: latitudeAt(row + 0.5), longitude: longitudeAt(col + 0.5) }
          const exact = sightingOn(evening, spot, conjunction)
          const at = row * COLS + col
          const near = (f: ArrayLike<number>) => (f[at] + f[at + 1] + f[at + COLS] + f[at + COLS + 1]) / 4
          // Moonset changes quickly with latitude near 60 degrees, so the lines are less exact there.
          const far = Math.abs(spot.latitude) > 50 ? 4 : 1
          const where = `${spot.latitude}, ${spot.longitude}`
          expect(Math.abs(near(grid.lag) - exact.sky.lag), where).toBeLessThan(0.0085 * far)
          expect(Math.abs(near(grid.age) - exact.age), where).toBeLessThan(0.01)
          if (exact.sky.lag > 0.1) {
            expect(Math.abs(near(grid.odeh) - exact.values.odeh), where).toBeLessThan(0.01 * far)
            expect(Math.abs(near(grid.yallop) - exact.values.yallop), where).toBeLessThan(0.001 * far)
          }
          if (Math.abs(near(met)) > 0.03)
            expect(near(met) > 0, where).toBe(exact.age >= 0 && meets(exact.sky, MABIMS))
        }
    }
  },
)
