import type { EphemerisRow } from '../ephemeris/calc.ts'
import { ZONES } from '../ephemeris/places.ts'
import { monthsOf } from '../calendar.ts'
import { useT } from '../i18n.ts'
import { LIMITS, toHash, type Route } from '../route.ts'
import { dms } from './format.ts'
import { Gauge } from './Gauge.tsx'
import { KeyDates } from './KeyDates.tsx'
import { PrintButton } from './PrintButton.tsx'

export function EphemerisYear({ rows, route, title }: { rows: EphemerisRow[]; route: Route; title: string }) {
  const t = useT()
  const { place } = rows[0]
  const zone = ZONES[place.zone]
  return (
    <>
      <div className="page-head">
        <h1>{title}</h1>
        <p className="print-only">
          {t.methodName.ephemeris} · {t.placeName(place)} · {t.minAltitude} {t.number(route.altitude)} ·{' '}
          {t.minElongation} {t.number(route.elongation)}
        </p>
        <div className="actions no-print">
          <PrintButton />
        </div>
      </div>
      <KeyDates months={monthsOf(route)} />
      <p className="data-label">{t.calculated}</p>
      <div className="scroll" tabIndex={0} role="region" aria-label={title}>
        <table className="year ephemeris">
          <thead>
            <tr>
              <th className="num">{t.no}</th>
              <th className="stick">{t.month}</th>
              <th className="main-col">{t.startByCriteria}</th>
              <th className="num main-col">{t.days}</th>
              <th>{t.result}</th>
              <th>{t.altitude}</th>
              <th>{t.elongation}</th>
              <th>
                {t.conjunction} ({zone})
              </th>
              <th>{t.evening}</th>
              <th>{t.sunset}</th>
              <th>{t.age}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const local = r.conjunction + place.zone
              return (
                <tr key={i} className={`${r.visible ? 'pass' : ''} ${i === 12 ? 'extra' : ''}`}>
                  <td className="num">{r.month}</td>
                  <th scope="row" className="stick">
                    <a href={toHash({ ...route, page: i + 1 })}>
                      {t.monthName(r.month)} {i === 12 && r.year}
                    </a>
                  </th>
                  <td className="main-col">{t.fullDate(r.start)}</td>
                  <td className="num main-col">{r.days}</td>
                  <td className="result">{r.visible ? t.meets : t.fails}</td>
                  <td>
                    <span className="gauge">
                      <span className="gauge-n wide">{dms(r.altitude)}</span>
                      <Gauge value={r.altitude} limit={route.altitude} max={LIMITS.altitude.max} />
                    </span>
                  </td>
                  <td>
                    <span className="gauge">
                      <span className="gauge-n wide">{dms(r.elongation)}</span>
                      <Gauge value={r.elongation} limit={route.elongation} max={LIMITS.elongation.max} />
                    </span>
                  </td>
                  <td>
                    {t.fullDate(Math.floor(local / 24))} <b>{t.clock(local)}</b>
                  </td>
                  <td>{t.date(r.evening)}</td>
                  <td>{t.clock(r.sunset + place.zone)}</td>
                  <td>{t.hoursMinutes(r.age)}</td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr>
              <td />
              <th scope="row" className="stick">{t.total}</th>
              <td className="main-col" />
              <td className="num main-col">{rows.reduce((n, r) => n + (r.days ?? 0), 0)}</td>
              <td colSpan={7} />
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="notes">
        <p>{t.startNote}</p>
        <p>{t.onePlace(t.placeName(place))}</p>
        {Math.abs(route.year - 1448) > 150 && <p>{t.farYears}</p>}
      </div>
    </>
  )
}
