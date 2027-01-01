import { calculateCities, type CityState } from '../ephemeris/cities.ts'
import { ZONES } from '../ephemeris/places.ts'
import { useT } from '../i18n.ts'
import { toHash, type Route } from '../route.ts'
import { CitiesMap, CityMark } from './CitiesMap.tsx'
import { dms } from './format.ts'
import { PrintButton } from './PrintButton.tsx'
import { AreaSwitch } from './Tabs.tsx'

const STATES: CityState[] = ['met', 'notMet', 'early']

/** One month in every city, on a map and in a table. */
export function CitiesPage({ route, title }: { route: Route; title: string }) {
  const t = useT()
  const c = t.cities
  const page = route.page as number
  const result = page === 13 ? calculateCities(route.year + 1, 1, route) : calculateCities(route.year, page, route)
  const { cities, evening, start } = result

  const met = cities.filter((x) => x.state === 'met').length
  const early = cities.filter((x) => x.state === 'early')
  const byHeight = cities.toSorted((a, b) => b.sky.altitude - a.sky.altitude)
  const high = byHeight[0]
  const low = byHeight[byHeight.length - 1]
  const starts = [...new Set(cities.map((x) => x.start))].sort((a, b) => a - b)
  const earlyNames = new Intl.ListFormat(t.lang).format(early.map((x) => t.placeName(x.place)))

  const link = (to: number, before: string, after: string) =>
    to >= 1 &&
    to <= 13 && (
      <a href={toHash({ ...route, page: to })}>
        {before}
        {t.monthName(to === 13 ? 1 : to)}
        {after}
      </a>
    )

  return (
    <div className="cities">
      <div className="page-head">
        <h1>{title}</h1>
        <p className="print-only">
          {t.methodName.ephemeris} · {t.minAltitude} {t.number(route.altitude)} · {t.minElongation}{' '}
          {t.number(route.elongation)}
        </p>
        <div className="actions no-print">
          <AreaSwitch route={route} />
          <PrintButton />
        </div>
      </div>

      <p className="cities-count">{c.count(t.fullDate(evening), met, cities.length)}</p>
      <p>
        {c.heights(t.placeName(high.place), dms(high.sky.altitude), t.placeName(low.place), dms(low.sky.altitude))}{' '}
        {high.sky.altitude < 0 && c.allSet}
      </p>
      <p>
        {starts.length === 1
          ? c.allStart(t.fullDate(starts[0]))
          : c.splitStart(
              starts
                .map((day) => c.startGroup(t.fullDate(day), cities.filter((x) => x.start === day).length))
                .join(t.lang === 'ar' ? '؛ ' : '; '),
            )}
      </p>
      <div className="if-one">
        <p>
          {c.ifOne}: <strong>{t.fullDate(start)}</strong>
        </p>
        <p>{c.notOfficial}</p>
      </div>

      <figure>
        <div className="map-whole">
          <CitiesMap cities={cities} limit={route.altitude} />
        </div>
        <div className="map-parts">
          {(['west', 'east'] as const).map((part) => (
            <div key={part}>
              <p>{c[part]}</p>
              <CitiesMap cities={cities} limit={route.altitude} part={part} />
            </div>
          ))}
        </div>
        <figcaption>
          {STATES.filter((s) => s !== 'early' || early.length > 0).map((s) => (
            <span key={s}>
              <svg viewBox="-10 -10 20 20" aria-hidden="true">
                <CityMark state={s} />
              </svg>
              {c.states[s]}
            </span>
          ))}
        </figcaption>
      </figure>

      <table>
        <thead>
          <tr>
            <th>{c.city}</th>
            <th>{t.altitude}</th>
            <th>{t.elongation}</th>
            <th className="extra">{t.sunset}</th>
            <th className="extra">{c.moonset}</th>
            <th>{t.startsOn}</th>
          </tr>
        </thead>
        <tbody>
          {cities.map(({ place, sky, state, start }) => {
            const local = sky.sunset + place.zone
            const chosen = place.id === route.place
            return (
              <tr key={place.id} className={state === 'met' ? 'pass' : undefined}>
                <th scope="row">
                  <div>
                    <svg viewBox="-10 -10 20 20" role="img" aria-label={c.states[state]}>
                      <CityMark state={state} />
                    </svg>
                    <span>
                      <a href={toHash({ ...route, place: place.id, cities: false })}>{t.placeName(place)}</a>
                      {chosen && <small className="no-print">{t.place}</small>}
                    </span>
                  </div>
                </th>
                <td>{dms(sky.altitude)}</td>
                <td>{dms(sky.elongation)}</td>
                <td className="extra">
                  {t.clock(local)} {ZONES[place.zone]}
                </td>
                <td className="extra">{t.clock(local + sky.lag)}</td>
                <td>{t.fullDate(start)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <div className="notes">
        {early.length > 0 && <p>{c.earlyNote(earlyNames)}</p>}
        <p>{t.calculated}</p>
        <p>{c.note}</p>
        {Math.abs(route.year - 1448) > 150 && <p>{t.farYears}</p>}
      </div>
      <nav className="pager no-print">
        <span>{link(page - 1, '‹ ', '')}</span>
        <span>{link(page + 1, '', ' ›')}</span>
      </nav>
    </div>
  )
}
