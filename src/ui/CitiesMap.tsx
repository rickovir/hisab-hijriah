import type { City, CityState } from '../ephemeris/cities.ts'
import { useT } from '../i18n.ts'
import outline from '../map/indonesia.svg'
import { roundedBeside } from './format.ts'

// The same frame as scripts/make-map.mjs: 20 units a degree, from 94° E and 8.5° N.
const WIDTH = 960
const HEIGHT = 400
const mapX = (longitude: number) => (longitude - 94) * 20
const mapY = (latitude: number) => (8.5 - latitude) * 20

type Label = [dx: number, dy: number, anchor: 'start' | 'middle' | 'end']
const LABELS: Record<string, Label> = {
  sabang: [8, -20, 'start'],
  'banda-aceh': [12, 6, 'start'],
  medan: [11, 2, 'start'],
  padang: [-11, 4, 'end'],
  palembang: [11, 0, 'start'],
  pontianak: [-11, 0, 'end'],
  jakarta: [0, -28, 'middle'],
  semarang: [-4, -28, 'middle'],
  yogyakarta: [-4, 25, 'middle'],
  surabaya: [6, -26, 'start'],
  denpasar: [2, 25, 'middle'],
  banjarmasin: [11, 2, 'start'],
  makassar: [8, 22, 'start'],
  manado: [0, -28, 'middle'],
  kupang: [12, -2, 'start'],
  ambon: [0, 24, 'middle'],
  jayapura: [12, -28, 'end'],
  merauke: [-12, 0, 'end'],
}
/** Labels that need another place in the larger letters of the phone map. */
const PHONE_LABELS: Record<string, Label> = {
  sabang: [8, -26, 'start'],
  palembang: [11, -10, 'start'],
  jakarta: [-10, -28, 'middle'],
  banjarmasin: [0, -30, 'middle'],
}
/** These two are so close that their marks would cover each other. */
const MARK_SHIFT: Record<string, [number, number]> = { sabang: [-7, -9], 'banda-aceh': [0, 4] }
const BELOW: Label = [0, 24, 'middle']

/** The result as a shape, so it does not depend on colour. */
export function CityMark({ state }: { state: CityState }) {
  if (state === 'met')
    return (
      <g className="mark met">
        <circle r="8" />
        <path d="M-3.6 .2l2.6 2.8 4.6-5.4" />
      </g>
    )
  return (
    <g className={`mark ${state}`}>
      <circle r="7" />
      {state === 'notMet' && <path d="M-3.4 0h6.8" />}
    </g>
  )
}

interface Props {
  cities: City[]
  limit: number
  /** Without a part, all of Indonesia. */
  part?: 'west' | 'east'
}

export function CitiesMap({ cities, limit, part }: Props) {
  const t = useT()
  const from = part === 'east' ? WIDTH / 2 : 0
  const width = part ? WIDTH / 2 : WIDTH
  const shown = cities.filter(({ place }) => {
    const x = mapX(place.longitude)
    return x >= from && x < from + width
  })
  const size = part ? 19 : 14
  return (
    <svg
      viewBox={`${from} 0 ${width} ${HEIGHT}`}
      direction="ltr"
      role="img"
      aria-label={part ? `${t.cities.map} ${t.cities[part]}.` : t.cities.map}
    >
      <image href={outline} width={WIDTH} height={HEIGHT} />
      {shown.map(({ place, sky }) => {
        const [dx, dy, anchor] = (part && PHONE_LABELS[place.id]) || LABELS[place.id] || BELOW
        const x = mapX(place.longitude) + dx
        return (
          <text key={place.id} x={x} y={mapY(place.latitude) + dy} textAnchor={anchor} fontSize={size}>
            <tspan className="name">{t.placeName(place)}</tspan>
            <tspan x={x} dy={size}>
              {roundedBeside(sky.altitude, limit, t.number)}
            </tspan>
          </text>
        )
      })}
      {shown.map(({ place, state }) => {
        const [dx, dy] = MARK_SHIFT[place.id] ?? [0, 0]
        return (
          <g key={place.id} transform={`translate(${mapX(place.longitude) + dx} ${mapY(place.latitude) + dy})`}>
            <CityMark state={state} />
          </g>
        )
      })}
    </svg>
  )
}
