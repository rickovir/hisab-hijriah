import { useState } from 'react'
import { MABIMS, type Spot } from '../ephemeris/calc.ts'
import { RULES, sightingOn, stateOf, zonesOf, type Rule, type SpotState } from '../ephemeris/visibility.ts'
import { WORLD_PLACES, worldEvenings } from '../ephemeris/world.ts'
import { placeOf } from '../calendar.ts'
import { useT } from '../i18n.ts'
import { toHash, type Route } from '../route.ts'
import { dms, signedNumber } from './format.ts'
import { PrintButton } from './PrintButton.tsx'
import { AreaSwitch } from './Tabs.tsx'
import { useWorldGrid } from './useWorldGrid.ts'
import { useShapes } from './useShapes.ts'
import { LimitMark, WorldMap, ZoneMark } from './WorldMap.tsx'

const RULE_NAMES = Object.keys(RULES) as Rule[]
const DIGITS: Record<Rule, number> = { odeh: 2, yallop: 3 }
/** How the summary sentence speaks of each zone. */
const GROUPS = ['eye', 'maybe', 'aid', 'none'] as const
const groupOf = (rule: Rule, state: SpotState): (typeof GROUPS)[number] =>
  state === 'A' ? 'eye' : state === 'B' ? 'maybe' : state === 'C' || (rule === 'yallop' && state === 'D') ? 'aid' : 'none'

/** One month on a world map: where the crescent can be seen on one evening. */
export function WorldPage({ route, title }: { route: Route; title: string }) {
  const t = useT()
  const w = t.world
  const { rule } = route
  const page = route.page as number
  const { conjunction, evenings, usual } = page === 13 ? worldEvenings(route.year + 1, 1) : worldEvenings(route.year, page)
  const evening = route.evening ? evenings[route.evening - 1] : usual
  const grid = useWorldGrid(evening, conjunction)
  const shapes = useShapes(grid, rule, route)
  const [tapped, setTapped] = useState<Spot>()
  const picked = tapped ?? placeOf(route)
  /** Nothing when the map itself was tapped. */
  const named = tapped ? WORLD_PLACES.find((p) => p === tapped) : placeOf(route)

  const see = <S extends Spot>(spot: S) => {
    const s = sightingOn(evening, spot, conjunction)
    return { ...s, state: stateOf(rule, s.values[rule], s.sky.lag, s.age) }
  }
  const places = WORLD_PLACES.map(see)
  const here = see(picked)

  const stateText = (state: SpotState) =>
    state === 'set' ? w.setState : state === 'early' ? w.earlyState : (w.zones[rule] as Record<string, string>)[state]
  const list = new Intl.ListFormat(t.lang)
  const parts = GROUPS.flatMap((group) => {
    const names = places.filter((s) => groupOf(rule, s.state) === group).map((s) => t.placeName(s.sky.place))
    return names.length ? w[group](list.format(names)) : []
  })

  const degrees = (n: number, digits = 1) => signedNumber(Math.abs(n), digits, t.number).replace('\u2069', '°\u2069')
  const limit = (n: number) => degrees(n, String(n).split('.')[1]?.length ?? 0)
  const coordinates = ({ latitude, longitude }: Spot) =>
    `${(latitude < 0 ? w.south : w.north)(degrees(latitude))}${t.comma}${(longitude < 0 ? w.westOf : w.eastOf)(degrees(longitude))}`
  /** There is no best time when the moon sets first or the conjunction is still to come. */
  const bestTime = (s: typeof here) =>
    s.state === 'set' || s.state === 'early' ? undefined : { day: Math.floor(s.best / 24), time: t.time(Math.round(s.best * 60)) }

  const link = (to: number, before: string, after: string) =>
    to >= 1 &&
    to <= 13 && (
      <a href={toHash({ ...route, page: to, evening: undefined })}>
        {before}
        {t.monthName(to === 13 ? 1 : to)}
        {after}
      </a>
    )
  const map = { shapes, rule, picked, onPick: setTapped }
  const best = bestTime(here)

  return (
    <div className="cities world">
      <div className="page-head">
        <h1>{title}</h1>
        <div className="actions no-print">
          <AreaSwitch route={route} />
          <PrintButton />
        </div>
      </div>

      <div className="world-choices no-print">
        <div>
          <p>{w.evening}</p>
          <nav className="segmented" aria-label={w.evening}>
            {evenings.map((day, i) => (
              <a
                key={day}
                href={toHash({ ...route, evening: day === usual ? undefined : i === 0 ? 1 : 2 })}
                aria-current={day === evening ? 'page' : undefined}
              >
                <span>
                  {t.fullDate(day)} <small>{i === 0 ? w.firstDay : w.nextDay}</small>
                </span>
              </a>
            ))}
          </nav>
        </div>
        <div>
          <p>{w.rule}</p>
          <nav className="segmented" aria-label={w.rule}>
            {RULE_NAMES.map((name) => (
              <a key={name} href={toHash({ ...route, rule: name })} aria-current={name === rule ? 'page' : undefined}>
                {w.rules[name]}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <p className="cities-count">
        {w.summary(t.fullDate(evening), w.rules[rule], parts.join(t.lang === 'ar' ? '؛ ' : '; '))}
      </p>
      <p>{w.skies}</p>
      <p>{w.when(`${t.fullDate(Math.floor(conjunction / 24))}${t.comma}${t.time(Math.round(conjunction * 60))}`, t.fullDate(usual))}</p>

      <figure>
        <div className="map-whole">
          <WorldMap {...map} />
        </div>
        <div className="map-parts">
          {(['east', 'west'] as const).map((part) => (
            <div key={part}>
              <p>{w[part]}</p>
              <WorldMap {...map} part={part} />
            </div>
          ))}
        </div>
        <figcaption>
          {[...zonesOf(rule).map(([zone]) => zone), 'set' as const, 'early' as const].map((state) => (
            <span key={state}>
              <ZoneMark rule={rule} state={state} />
              {stateText(state)}
            </span>
          ))}
          <span>
            <LimitMark />
            {w.limits(
              limit(route.altitude),
              limit(route.elongation),
              route.altitude === MABIMS.altitude && route.elongation === MABIMS.elongation,
            )}
          </span>
        </figcaption>
      </figure>

      <section className="here" aria-live="polite">
        <h2>{named ? t.placeName(named) : coordinates(picked)}</h2>
        <p className="no-print">{w.tap}</p>
        <dl className="facts">
          <div className="here-zone">
            <dt>{w.zone}</dt>
            <dd>
              <ZoneMark rule={rule} state={here.state} />
              <span>
                {stateText(here.state)}
                {best && <small>{w.value(w.rules[rule], signedNumber(here.values[rule], DIGITS[rule], t.number))}</small>}
              </span>
            </dd>
          </div>
          <div>
            <dt>{w.heightAtSunset}</dt>
            <dd>{dms(here.sky.altitude)}</dd>
          </div>
          <div>
            <dt>{w.elongationAtSunset}</dt>
            <dd>{dms(here.sky.elongation)}</dd>
          </div>
          <div>
            <dt>{w.best}</dt>
            <dd>
              {best ? `${t.date(best.day)}${t.comma}${best.time}` : w.noTime}
              {best && <small>{w.afterSunset(Math.round((here.best - here.sky.sunset) * 60))}</small>}
            </dd>
          </div>
        </dl>
      </section>

      <table>
        <thead>
          <tr>
            <th>{w.place}</th>
            <th>{w.zone}</th>
            <th>{w.heightAtSunset}</th>
            <th>{w.elongationAtSunset}</th>
            <th>{w.best}</th>
          </tr>
        </thead>
        <tbody>
          {places.map((s) => {
            const time = bestTime(s)
            return (
              <tr key={s.sky.place.id}>
                <th scope="row">
                  <button type="button" onClick={() => setTapped(s.sky.place)}>
                    {t.placeName(s.sky.place)}
                  </button>
                </th>
                <td>
                  <div className="zone-cell">
                    <ZoneMark rule={rule} state={s.state} />
                    <span className={s.state.length === 1 ? 'sr-only' : undefined}>
                      {s.state.length === 1 ? s.state : stateText(s.state)}
                    </span>
                  </div>
                </td>
                <td>{dms(s.sky.altitude)}</td>
                <td>{dms(s.sky.elongation)}</td>
                <td>{time ? <>{t.dayMonth(time.day)} <span className="clock">{time.time}</span></> : w.noTime}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="notes">
        <p>{w.ut}</p>
        <p>{w.about}</p>
        <p>{w.start}</p>
        <p>{t.calculated}</p>
        {Math.abs(route.year - 1448) > 150 && <p>{t.farYears}</p>}
      </div>
      <nav className="pager no-print">
        <span>{link(page - 1, '‹ ', '')}</span>
        <span>{link(page + 1, '', ' ›')}</span>
      </nav>
    </div>
  )
}
