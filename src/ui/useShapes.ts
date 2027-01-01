import { useMemo } from 'react'
import type { Criteria } from '../ephemeris/calc.ts'
import type { Rule } from '../ephemeris/visibility.ts'
import { areas, COLS, gridStates, ROWS, type WorldGrid } from '../ephemeris/world.ts'
import { contour, type Point } from '../map/contour.ts'

// The same frame as scripts/make-map.mjs: every longitude, and 60° north to 60° south.
export const WIDTH = 960
export const HEIGHT = 400
/** Map units between two columns and two rows of the grid. */
export const CELL: Point = [WIDTH / (COLS - 1), HEIGHT / (ROWS - 1)]

const pathOf = (rings: Point[][], closed: boolean) =>
  rings
    .map((ring) => `M${ring.map(([c, r]) => `${(c * CELL[0]).toFixed(1)} ${(r * CELL[1]).toFixed(1)}`).join('L')}${closed ? 'Z' : ''}`)
    .join('')

/** The lines and areas of one map, traced once and shared by the desktop and phone maps. */
export function useShapes(grid: WorldGrid | undefined, rule: Rule, { altitude, elongation }: Criteria) {
  return useMemo(() => {
    if (!grid) return
    const trace = (field: Float64Array) => {
      const { rings, lines } = contour(field, COLS, ROWS)
      return { area: pathOf(rings, true), line: pathOf(lines, false) }
    }
    return {
      states: gridStates(grid, rule),
      zones: areas.zones(grid, rule).map(({ zone, field }) => ({ zone, ...trace(field) })),
      set: trace(areas.set(grid)),
      early: trace(areas.early(grid)),
      met: trace(areas.met(grid, { altitude, elongation })),
    }
  }, [grid, rule, altitude, elongation])
}
