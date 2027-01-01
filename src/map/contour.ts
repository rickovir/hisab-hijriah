/** A point on the grid, in columns and rows. */
export type Point = [col: number, row: number]

export interface Contour {
  /** Closed rings around every area of zero or more. Fill them with the even-odd rule. */
  rings: Point[][]
  /** The same edges, without the parts that only follow the side of the map. */
  lines: Point[][]
}

/**
 * Traces the edge of the area where a field is zero or more (marching squares). The edge is placed
 * between grid points by straight-line interpolation, so it is smooth and not stepped.
 */
export function contour(field: ArrayLike<number>, cols: number, rows: number): Contour {
  // A frame of outside points, lying on the sides of the map, closes the areas that reach them.
  const width = cols + 2
  const framed = (c: number, r: number) => c < 1 || r < 1 || c > cols || r > rows
  const value = (c: number, r: number) => (framed(c, r) ? -1 : field[(r - 1) * cols + c - 1])
  const place = (c: number, r: number): Point => [
    Math.min(cols - 1, Math.max(0, c - 1)),
    Math.min(rows - 1, Math.max(0, r - 1)),
  ]

  // Each grid edge has a number: twice its first point, plus one if it runs downward.
  const next = new Map<number, number>()
  for (let r = 0; r <= rows; r++)
    for (let c = 0; c <= cols; c++) {
      const at = r * width + c
      const inside = [value(c, r) >= 0, value(c + 1, r) >= 0, value(c + 1, r + 1) >= 0, value(c, r + 1) >= 0]
      const edges = [at * 2, (at + 1) * 2 + 1, (at + width) * 2, at * 2 + 1]
      // Going round the cell, join each way out of the area to the next way back in.
      for (let i = 0; i < 4; i++) {
        if (!inside[i] || inside[(i + 1) % 4]) continue
        let j = i + 1
        while (!(!inside[j % 4] && inside[(j + 1) % 4])) j++
        next.set(edges[i], edges[j % 4])
      }
    }

  const point = (edge: number) => {
    const at = edge >> 1
    const [c, r] = [at % width, Math.floor(at / width)]
    const [c2, r2] = edge % 2 ? [c, r + 1] : [c + 1, r]
    const a = value(c, r)
    const part = a / (a - value(c2, r2))
    const [from, to] = [place(c, r), place(c2, r2)]
    const p: Point = [from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part]
    return { p, side: framed(c, r) || framed(c2, r2) }
  }

  const rings: Point[][] = []
  const lines: Point[][] = []
  while (next.size) {
    const points: ReturnType<typeof point>[] = []
    let edge: number | undefined = next.keys().next().value
    while (edge !== undefined && next.has(edge)) {
      points.push(point(edge))
      const to: number = next.get(edge)!
      next.delete(edge)
      edge = to
    }
    rings.push(points.map(({ p }) => p))
    // Start at the side of the map if the ring touches it, so that no line is cut in two.
    const first = points.findIndex((p) => p.side)
    if (first < 0) {
      lines.push([...points, points[0]].map(({ p }) => p))
      continue
    }
    let line: Point[] = []
    for (const { p, side } of [...points.slice(first), ...points.slice(0, first + 1)]) {
      if (!side) line.push(p)
      else {
        if (line.length > 1) lines.push(line)
        line = []
      }
    }
  }
  return { rings, lines }
}
