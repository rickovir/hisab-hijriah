/**
 * Makes src/map/indonesia.svg, the outline behind the city marks.
 *
 *   node scripts/make-map.mjs path/to/countries-10m.json
 *
 * The input is countries-10m.json from the npm package world-atlas 2.0.2, which is made from
 * Natural Earth (public domain). It is not kept in this repository.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

// The same frame as mapX and mapY in src/ui/CitiesMap.tsx.
const WEST = 94
const NORTH = 8.5
const SCALE = 20
const WIDTH = 960
const HEIGHT = 400
const INDONESIA = '360'
/** Largest shift of the coast, in map units. One unit is about 5.5 km. */
const TOLERANCE = 0.5

const world = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const { scale, translate } = world.transform

const arcs = world.arcs.map((arc) => {
  let x = 0
  let y = 0
  return arc.map(([dx, dy]) => {
    x += dx
    y += dy
    const longitude = x * scale[0] + translate[0]
    const latitude = y * scale[1] + translate[1]
    return [(longitude - WEST) * SCALE, (NORTH - latitude) * SCALE]
  })
})

/** Drops points that lie close to the line between their neighbours (Douglas-Peucker). */
function simplify(points) {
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
  if (far <= TOLERANCE) return [points[0], points.at(-1)]
  return [...simplify(points.slice(0, at + 1)).slice(0, -1), ...simplify(points.slice(at))]
}

// Shared borders are one arc, so simplifying arcs keeps neighbours fitting together.
const simple = arcs.map(simplify)
const join = (ring, from) =>
  ring.flatMap((i, n) => {
    const arc = i < 0 ? from[~i].toReversed() : from[i]
    return n ? arc.slice(1) : arc
  })

const inFrame = ([x, y]) => x > -10 && x < WIDTH + 10 && y > -10 && y < HEIGHT + 10

function pathOf(countries) {
  let d = ''
  for (const { type, arcs: shape } of countries) {
    for (const ring of (type === 'Polygon' ? [shape] : (shape ?? [])).flat()) {
      if (!join(ring, arcs).some(inFrame)) continue
      const points = join(ring, simple).map((p) => p.map((n) => +n.toFixed(1)).join(' '))
      if (points.length > 3) d += `M${points.slice(0, -1).join('L')}Z`
    }
  }
  return d
}

const countries = world.objects.countries.geometries
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">
<!-- Natural Earth, public domain. Made by scripts/make-map.mjs. -->
<path fill="#eef1f2" d="${pathOf(countries.filter((c) => c.id !== INDONESIA))}"/>
<path fill="#c9d8dc" d="${pathOf(countries.filter((c) => c.id === INDONESIA))}"/>
</svg>
`
const folder = new URL('../src/map/', import.meta.url)
mkdirSync(folder, { recursive: true })
writeFileSync(new URL('indonesia.svg', folder), svg)
console.log(`src/map/indonesia.svg: ${Math.round(svg.length / 1024)} KB`)
