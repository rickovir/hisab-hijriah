import { DEFAULT_PLACE } from '../ephemeris/places.ts'
import { zonesOf, type Rule } from '../ephemeris/visibility.ts'
import { worldEvenings } from '../ephemeris/world.ts'
import { MABIMS } from '../ephemeris/calc.ts'
import { useT } from '../i18n.ts'
import { useSeen } from './useSeen.ts'
import { useShapes } from './useShapes.ts'
import { useWorldGrid } from './useWorldGrid.ts'
import { WorldMap, ZoneMark } from './WorldMap.tsx'
import { worldSummary } from './worldSummary.ts'

const RULE: Rule = 'odeh'

function Maps({ year, month }: { year: number; month: number }) {
  const t = useT()
  const { conjunction, usual } = worldEvenings(year, month)
  const all = useShapes(useWorldGrid(usual, conjunction), RULE, MABIMS)
  // The line of the height and elongation limits is left to the full page, to keep this map simple.
  const shapes = all && { ...all, met: { area: '', line: '' } }
  const map = { shapes, rule: RULE, picked: DEFAULT_PLACE }
  const states = [...zonesOf(RULE).map(([zone]) => zone), 'set' as const, 'early' as const].filter(
    (s) => s.length === 1 || all?.states.includes(s),
  )
  return (
    <>
      <figure>
        <div className="map-whole">
          <WorldMap {...map} />
        </div>
        {/* A phone shows the half with Indonesia. The full page has both. */}
        <div className="map-parts">
          <WorldMap {...map} part="east" />
        </div>
        <figcaption>
          {states.map((state) => (
            <span key={state}>
              <ZoneMark rule={RULE} state={state} />
              {state === 'set' ? t.world.setState : state === 'early' ? t.world.earlyState : t.world.zones[RULE][state as 'A']}
            </span>
          ))}
        </figcaption>
      </figure>
      <p>{worldSummary(t, usual, conjunction, RULE).summary}</p>
    </>
  )
}

/** The world map of one month. It is calculated only when the reader comes to it. */
export function HomeMap(month: { year: number; month: number }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0)
  return (
    <div ref={ref} className="cities world home-map">
      {seen ? <Maps {...month} /> : <div className="map-wait" />}
    </div>
  )
}
