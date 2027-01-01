import type { Point } from './contour.ts'

export interface Letter<Name> {
  name: Name
  at: Point
}

/** Smallest room for a letter, and how far apart two of the same must be, in map units. */
const ROOM = 7
const APART = 260

/**
 * Finds where to write each area's letter: the point with the most room around it. An area in two
 * separate parts gets two letters. Only columns `from` to `to` are used. `avoid` holds points that
 * already have a mark, and `size` is the map units between columns and between rows.
 */
export function placeLetters<Name>(
  names: Name[],
  cols: number,
  [from, to]: [number, number],
  size: Point,
  avoid: Point[],
): Letter<Name>[] {
  const rows = names.length / cols
  const [dx, dy] = size
  const diagonal = Math.hypot(dx, dy)
  // Distance from each point to the nearest other area or side, in two sweeps over the grid.
  const room = new Float64Array(names.length).fill(Infinity)
  const around = [[0, -1, dx], [-1, -1, diagonal], [-1, 0, dy], [-1, 1, diagonal]]
  const sweep = (r: number, c: number, step: 1 | -1) => {
    const at = r * cols + c
    for (const [down, across, far] of around) {
      const [dr, dc] = [down * step, across * step]
      const [r2, c2] = [r + dr, c + dc]
      const outside = r2 < 0 || r2 >= rows || c2 < from || c2 > to
      const other = outside || names[r2 * cols + c2] !== names[at]
      room[at] = Math.min(room[at], other ? far / 2 : room[r2 * cols + c2] + far)
    }
  }
  for (let r = 0; r < rows; r++) for (let c = from; c <= to; c++) sweep(r, c, 1)
  for (let r = rows - 1; r >= 0; r--) for (let c = to; c >= from; c--) sweep(r, c, -1)

  const best = new Map<Name, { at: Point; room: number }[]>()
  const points: { name: Name; at: Point; room: number }[] = []
  for (let r = 0; r < rows; r++)
    for (let c = from; c <= to; c++) {
      // Beyond a comfortable distance, more room makes no difference.
      let free = Math.min(room[r * cols + c], 60)
      if (free < ROOM) continue
      for (const [c2, r2] of avoid) free = Math.min(free, 0.7 * Math.hypot((c - c2) * dx, (r - r2) * dy))
      points.push({ name: names[r * cols + c], at: [c, r], room: free })
    }
  for (const { name, at, room } of points.sort((a, b) => b.room - a.room)) {
    const taken = best.get(name) ?? []
    const clear = taken.every((t) => Math.hypot((t.at[0] - at[0]) * dx, (t.at[1] - at[1]) * dy) > APART)
    if (room >= (taken.length ? ROOM * 3 : ROOM) && taken.length < 2 && clear) best.set(name, [...taken, { at, room }])
  }
  return [...best].flatMap(([name, list]) => list.map(({ at }) => ({ name, at })))
}
