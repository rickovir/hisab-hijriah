import { useState } from 'react'
import { PLACES } from '../ephemeris/places.ts'
import { placeOf } from '../calendar.ts'
import { useT } from '../i18n.ts'
import {
  LIMITS,
  toHash,
  validLimit,
  validYear,
  withMethod,
  YEARS,
  type LimitName,
  type Route,
} from '../route.ts'

const namesOf = (route: Route): LimitName[] =>
  route.method === 'classical' ? ['limit'] : ['altitude', 'elongation']

export function Controls({ route }: { route: Route }) {
  const t = useT()
  const names = namesOf(route)
  const labels = { limit: t.limit, altitude: t.minAltitude, elongation: t.minElongation }
  const [min, max] = YEARS[route.method]

  const [open, setOpen] = useState(false)
  const [year, setYear] = useState(String(route.year))
  const [limits, setLimits] = useState(() => names.map((n) => String(route[n])))
  // When the address changes, the fields follow it. Focus stays where it is.
  const address = toHash({ ...route, page: undefined })
  const [shown, setShown] = useState(address)
  if (shown !== address) {
    setShown(address)
    setYear(String(route.year))
    setLimits(names.map((n) => String(route[n])))
  }

  const values = limits.map((x) => (x.trim() === '' ? NaN : Number(x.replace(',', '.'))))
  const yearOk = validYear(route.method, Number(year))
  const badLimit = names.find((n, i) => !validLimit(n, values[i]))

  const go = (change: Partial<Route>) => {
    // Another year's world map opens on its own evening.
    const evening = (change.year ?? route.year) === route.year ? route.evening : undefined
    window.location.hash = toHash({ ...route, evening, ...change })
  }
  const commit = () => {
    if (yearOk && !badLimit)
      go({ year: Number(year), ...Object.fromEntries(names.map((n, i) => [n, values[i]])) })
  }
  const summary =
    route.method === 'classical'
      ? `${t.limit} ${route.limit}`
      : `${t.placeName(placeOf(route))} · ${route.altitude}° · ${route.elongation}°`

  return (
    <form
      className="controls"
      onSubmit={(e) => {
        e.preventDefault()
        commit()
      }}
    >
      <nav className="segmented methods" aria-label={t.method}>
        {(['classical', 'ephemeris'] as const).map((m) => (
          <a
            key={m}
            href={toHash(withMethod(route, m))}
            aria-current={m === route.method ? 'page' : undefined}
          >
            {t.methods[m]}
          </a>
        ))}
      </nav>
      <div className="field">
        <label htmlFor="year">{t.year}</label>
        <div className="stepper">
          <button
            type="button"
            aria-label={t.previousYear}
            disabled={route.year <= min}
            onClick={() => go({ year: route.year - 1 })}
          >
            ‹
          </button>
          <input
            id="year"
            inputMode="numeric"
            autoComplete="off"
            value={year}
            aria-invalid={!yearOk}
            aria-describedby="input-error"
            onChange={(e) => setYear(e.target.value)}
            onBlur={commit}
          />
          <button
            type="button"
            aria-label={t.nextYear}
            disabled={route.year >= max}
            onClick={() => go({ year: route.year + 1 })}
          >
            ›
          </button>
        </div>
      </div>
      <button
        type="button"
        className="settings-toggle"
        aria-expanded={open}
        aria-controls="settings"
        onClick={() => setOpen(!open)}
      >
        <span>{t.settings}</span>
        <small>{summary}</small>
      </button>
      <div id="settings" className={open ? 'settings open' : 'settings'}>
        {route.method === 'ephemeris' && (
          <div className="field">
            <label htmlFor="place">{t.place}</label>
            <select id="place" value={route.place} onChange={(e) => go({ place: e.target.value })}>
              {PLACES.map((p) => (
                <option key={p.id} value={p.id}>
                  {t.placeName(p)}
                </option>
              ))}
            </select>
          </div>
        )}
        {names.map((name, i) => (
          <div className="field" key={name}>
            <label htmlFor={name}>{labels[name]}</label>
            <input
              id={name}
              inputMode="decimal"
              autoComplete="off"
              value={limits[i]}
              aria-invalid={!validLimit(name, values[i])}
              aria-describedby="input-error"
              onChange={(e) => setLimits(limits.map((x, k) => (k === i ? e.target.value : x)))}
              onBlur={commit}
            />
          </div>
        ))}
      </div>
      <button type="submit" hidden />
      <p id="input-error" className="error" role="alert">
        {!yearOk
          ? t.yearError(min, max)
          : badLimit
            ? t.limitError(labels[badLimit], LIMITS[badLimit].max)
            : ''}
      </p>
    </form>
  )
}
