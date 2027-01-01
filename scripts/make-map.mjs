/**
 * Makes the two map outlines: src/map/indonesia.svg behind the city marks, and src/map/world.svg
 * over the visibility zones.
 *
 *   node scripts/make-map.mjs path/to/countries-10m.json
 *
 * The input is countries-10m.json from the npm package world-atlas 2.0.2, which is made from
 * Natural Earth (public domain). It is not kept in this repository.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const world = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const folder = new URL('../src/map/', import.meta.url)
mkdirSync(folder, { recursive: true })

const INDONESIA = '360'
const countries = world.objects.countries.geometries

/** Drops points that lie close to the line between their neighbours (Douglas-Peucker). */
function simplify(points, tolerance) {
  if (points.length < 3) return points
  const [ax, ay] = points[0]
  const [bx, by] = points.at(-1)
  const length = Math.hypot(bx - ax, by - ay)
  let far = 0
  let at = 0
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i]
    const away = length
      ? Math.abs((by - ay) * (x - ax) - (bx - ax) * (y - ay)) / length
      : Math.hypot(x - ax, y - ay)
    if (away > far) [far, at] = [away, i]
  }
  if (far <= tolerance) return [points[0], points.at(-1)]
  return [...simplify(points.slice(0, at + 1), tolerance).slice(0, -1), ...simplify(points.slice(at), tolerance)]
}

const join = (ring, from) =>
  ring.flatMap((i, n) => {
    const arc = i < 0 ? from[~i].toReversed() : from[i]
    return n ? arc.slice(1) : arc
  })

const areaOf = (ring) =>
  Math.abs(ring.reduce((sum, [x, y], i) => sum + x * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * y, 0) / 2)

/**
 * Land across the 180° line jumps between the sides of a world map. This makes it whole again and
 * returns it once for each side, with the part outside the map pressed flat against the frame.
 */
function whole(ring, width) {
  let turn = 0
  const joined = ring.map(([x, y], i) => {
    const step = i ? x - ring[i - 1][0] : 0
    if (Math.abs(step) > width / 2) turn -= Math.sign(step) * width
    return [x + turn, y]
  })
  if (joined.every(([x], i) => x === ring[i][0])) return [ring]
  return [-width, 0, width].map((shift) =>
    joined
      .map(([x, y]) => [Math.min(width + 5, Math.max(-5, x + shift)), y])
      .filter(([x], i, all) => x !== all[i - 1]?.[0] || x !== all[i + 1]?.[0]),
  )
}

/**
 * Turns shapes into an SVG path. `place` gives the map position of a longitude and latitude, and
 * the tolerance is the largest shift of the coast. Both are in map units.
 */
function outliner({ width, height, place, tolerance, smallest = 0 }) {
  const { scale, translate } = world.transform
  const arcs = world.arcs.map((arc) => {
    let x = 0
    let y = 0
    return arc.map(([dx, dy]) => {
      x += dx
      y += dy
      return place(x * scale[0] + translate[0], y * scale[1] + translate[1])
    })
  })
  // Shared borders are one arc, so simplifying arcs keeps neighbours fitting together.
  const simple = arcs.map((arc) => simplify(arc, tolerance))
  const inFrame = ([x, y]) => x > -10 && x < width + 10 && y > -10 && y < height + 10
  return (shapes) => {
    let d = ''
    for (const { type, arcs: shape } of shapes) {
      for (const ring of (type === 'Polygon' ? [shape] : (shape ?? [])).flat()) {
        const exact = join(ring, arcs)
        if (!exact.some(inFrame) || areaOf(exact) < smallest) continue
        for (const part of whole(join(ring, simple), width)) {
          const points = part.map((p) => p.map((n) => +n.toFixed(1)).join(' '))
          if (points.length > 3) d += `M${points.slice(0, -1).join('L')}Z`
        }
      }
    }
    return d
  }
}

function save(name, width, height, content) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
<!-- Natural Earth, public domain. Made by scripts/make-map.mjs. -->
${content}
</svg>
`
  writeFileSync(new URL(name, folder), svg)
  console.log(`src/map/${name}: ${Math.round(svg.length / 1024)} KB`)
}

// The same frame as mapX and mapY in src/ui/CitiesMap.tsx. One unit is about 5.5 km.
const indonesia = outliner({
  width: 960,
  height: 400,
  place: (longitude, latitude) => [(longitude - 94) * 20, (8.5 - latitude) * 20],
  tolerance: 0.5,
})
save('indonesia.svg', 960, 400, `<path fill="#eef1f2" d="${indonesia(countries.filter((c) => c.id !== INDONESIA))}"/>
<path fill="#c9d8dc" d="${indonesia(countries.filter((c) => c.id === INDONESIA))}"/>`)

// The same frame as mapX and mapY in src/ui/WorldMap.tsx. One unit is about 42 km at the equator.
// Land beyond the frame is pressed flat against it, so its detail costs nothing. Tiny islands go.
const land = outliner({
  width: 960,
  height: 400,
  place: (longitude, latitude) => [
    ((longitude + 180) * 960) / 360,
    Math.min(405, Math.max(-5, ((60 - latitude) * 400) / 120)),
  ],
  tolerance: 0.25,
  smallest: 0.4,
})
save('world.svg', 960, 400, `<path fill="#123c4a" fill-opacity="0.15" stroke="#123c4a" stroke-width="0.7" stroke-linejoin="round" d="${land(world.objects.land.geometries)}"/>`)
