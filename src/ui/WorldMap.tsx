import { useId, useMemo, type MouseEvent } from 'react'
import type { Spot } from '../ephemeris/calc.ts'
import type { Rule, SpotState, Zone } from '../ephemeris/visibility.ts'
import { zonesOf } from '../ephemeris/visibility.ts'
import { COLS, NORTH, WORLD_PLACES } from '../ephemeris/world.ts'
import { useT } from '../i18n.ts'
import type { Point } from '../map/contour.ts'
import { placeLetters } from '../map/letters.ts'
import coast from '../map/world.svg'
import { CELL, HEIGHT, WIDTH, type useShapes } from './useShapes.ts'

const mapX = (longitude: number) => ((longitude + 180) * WIDTH) / 360
const mapY = (latitude: number) => ((NORTH - latitude) * HEIGHT) / (2 * NORTH)
/** On a phone the world is two maps, which share Africa and Europe. */
const PARTS = { east: [-20, 180], west: [-180, 20] } as const

/** The same meaning has the same colour in both rules, although the letters differ. */
const COLORS: Record<Rule, Partial<Record<Zone, string>>> = {
  odeh: { A: 'easy', B: 'maybe', C: 'aid', D: 'none' },
  yallop: { A: 'easy', B: 'maybe', C: 'find', D: 'aid', E: 'hard', F: 'none' },
}
const colorOf = (rule: Rule, state: SpotState) =>
  state === 'set' || state === 'early' ? state : COLORS[rule][state]!

/** Stripes and dots, so these two areas do not depend on colour. */
function Patterns({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={`${id}set`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="7" height="7" fill="#fff" />
        <path d="M0 0V7" stroke="#8a9da4" strokeWidth="2.4" />
      </pattern>
      <pattern id={`${id}early`} width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#fff" />
        <circle cx="2" cy="2" r="1.3" fill="#53646b" />
        <circle cx="6" cy="6" r="1.3" fill="#53646b" />
      </pattern>
    </defs>
  )
}
const fillOf = (id: string, color: string) =>
  color === 'set' || color === 'early' ? { fill: `url(#${id}${color})` } : { className: `zone-${color}` }

/** A legend sample, or the mark beside a place in the table. */
export function ZoneMark({ rule, state }: { rule: Rule; state: SpotState }) {
  const id = useId()
  return (
    <svg className="zone-mark" viewBox="0 0 28 20" aria-hidden="true" direction="ltr">
      <Patterns id={id} />
      <rect x=".5" y=".5" width="27" height="19" rx="3" stroke="#53646b" {...fillOf(id, colorOf(rule, state))} />
      {state.length === 1 && (
        <text x="14" y="15.5" textAnchor="middle">
          {state}
        </text>
      )}
    </svg>
  )
}

export const LimitMark = () => (
  <svg className="zone-mark" viewBox="0 0 28 20" aria-hidden="true">
    <path className="limit-side" d="M0 14H28" strokeWidth="8" />
    <path className="limit-line" d="M0 10H28" />
  </svg>
)

type Label = [dx: number, dy: number, anchor: 'start' | 'middle' | 'end']
const LABELS: Record<string, Label> = {
  jakarta: [0, 20, 'middle'],
  sabang: [-7, 4, 'end'],
  merauke: [2, 20, 'middle'],
  makkah: [7, 10, 'start'],
  cairo: [-7, 6, 'end'],
  istanbul: [6, -5, 'start'],
  london: [-6, -5, 'end'],
  'new-york': [8, 6, 'start'],
}
/** Where the larger letters of the phone maps need another place. */
const PHONE_LABELS: Record<string, Label> = {
  jakarta: [-4, 25, 'middle'],
  merauke: [-2, 25, 'middle'],
  london: [7, -4, 'start'],
}
/** London is at the right edge of the western map. */
const WEST_LABELS: Record<string, Label> = { london: [-7, -4, 'end'] }
const labelOf = (id: string, part?: keyof typeof PARTS) =>
  (part === 'west' && WEST_LABELS[id]) || (part && PHONE_LABELS[id]) || LABELS[id]
/** From a label's start or end to about its middle, in map units. */
const HALF_LABEL = { start: 35, middle: 0, end: -35 }

interface Props {
  /** Nothing while the map is being calculated. */
  shapes: ReturnType<typeof useShapes>
  rule: Rule
  picked: Spot
  /** Nothing where the map is only a picture, as on the landing page. */
  onPick?: (spot: Spot) => void
  part?: keyof typeof PARTS
}

export function WorldMap({ shapes, rule, picked, onPick, part }: Props) {
  const t = useT()
  const id = useId()
  const [west, east] = part ? PARTS[part] : [-180, 180]
  const from = mapX(west)
  const width = mapX(east) - from

  const states = shapes?.states
  const letters = useMemo(() => {
    if (!states) return []
    const column = (longitude: number) => mapX(longitude) / CELL[0]
    // Keep the letters away from each city's dot and its name.
    const avoid = WORLD_PLACES.flatMap((p): Point[] => {
      const [dx, dy, anchor] = labelOf(p.id, part)
      const [c, r] = [column(p.longitude), mapY(p.latitude) / CELL[1]]
      return [[c, r], [c + (dx + HALF_LABEL[anchor]) / CELL[0], r + dy / CELL[1]]]
    })
    return placeLetters(states, COLS, [column(west), column(east)], CELL, avoid)
  }, [states, west, east, part])

  const pick = (e: MouseEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    const longitude = west + ((e.clientX - box.left) / box.width) * (east - west)
    const latitude = NORTH - ((e.clientY - box.top) / box.height) * 2 * NORTH
    const inside = (n: number, limit: number) => Math.round(Math.min(limit, Math.max(-limit, n)) * 10) / 10
    onPick?.({ longitude: inside(longitude, 180), latitude: inside(latitude, NORTH) })
  }

  const worst = zonesOf(rule).at(-1)![0]
  const shown = WORLD_PLACES.filter((p) => p.longitude > west && p.longitude < east)
  return (
    <svg
      className="world-map"
      viewBox={`${from} 0 ${width} ${HEIGHT}`}
      direction="ltr"
      role="img"
      aria-label={part ? `${t.world.map} ${t.world[part]}.` : t.world.map}
      onClick={onPick && pick}
    >
      <Patterns id={id} />
      {shapes && (
        <>
          <rect width={WIDTH} height={HEIGHT} {...fillOf(id, colorOf(rule, worst))} />
          {shapes.zones.map(({ zone, area }) => (
            <path key={zone} d={area} fillRule="evenodd" {...fillOf(id, colorOf(rule, zone))} />
          ))}
          {shapes.zones.map(({ zone, line }) => (
            <path key={zone} d={line} className="zone-line" />
          ))}
          {(['set', 'early'] as const).map((name) => (
            <g key={name}>
              <path d={shapes[name].area} fillRule="evenodd" {...fillOf(id, name)} />
              <path d={shapes[name].line} className="zone-line" />
            </g>
          ))}
        </>
      )}
      <image href={coast} width={WIDTH} height={HEIGHT} />
      {shapes && (
        <>
          <clipPath id={`${id}met`}>
            <path d={shapes.met.area} clipRule="evenodd" />
          </clipPath>
          <path d={shapes.met.line} className="limit-side" strokeWidth="14" clipPath={`url(#${id}met)`} />
          <path d={shapes.met.line} className="limit-line" />
        </>
      )}
      {letters.map(({ name, at: [c, r] }) =>
        name.length > 1 ? null : (
          <text key={`${name}${c}`} className="letter" x={c * CELL[0]} y={r * CELL[1]} dy=".35em" textAnchor="middle">
            {name}
          </text>
        ),
      )}
      {shown.map((p) => {
        const [dx, dy, anchor] = labelOf(p.id, part)
        const [x, y] = [mapX(p.longitude), mapY(p.latitude)]
        return (
          <g key={p.id}>
            <circle className="city" cx={x} cy={y} r={part ? 3.5 : 3} />
            <text className="name" x={x + dx} y={y + dy} textAnchor={anchor}>
              {t.placeName(p)}
            </text>
          </g>
        )
      })}
      <g className="picked" transform={`translate(${mapX(picked.longitude)} ${mapY(picked.latitude)})`}>
        <circle r="8" />
        <circle r="8" />
      </g>
      {!shapes && (
        <text className="letter" x={from + width / 2} y={HEIGHT / 2} textAnchor="middle">
          {t.world.drawing}
        </text>
      )}
    </svg>
  )
}
