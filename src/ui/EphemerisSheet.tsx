import type { ReactNode } from 'react'
import { HORIZON_REFRACTION, type EphemerisRow } from '../ephemeris/calc.ts'
import type { HourData } from '../ephemeris/positions.ts'
import { ZONES } from '../ephemeris/places.ts'
import { useT } from '../i18n.ts'
import type { Route } from '../route.ts'
import { dms } from './format.ts'

/** One month's working by the Ephemeris steps. */
export function EphemerisSheet({ row, route }: { row: EphemerisRow; route: Route }) {
  const t = useT()
  const s = t.steps
  const { place } = row
  const zone = ZONES[place.zone]
  const local = (hours: number) => hours + place.zone
  const stamp = (hours: number) => `${t.date(Math.floor(hours / 24))}${t.comma}${t.clock(hours)}`

  const line = (label: string, formula: ReactNode, value: string, on = false) => (
    <tr>
      <th scope="row">{label}</th>
      <td className="formula">
        <bdi>{formula}</bdi>
      </td>
      <td className={on ? 'value on' : 'value'}>{value}</td>
    </tr>
  )
  const hours = [row.before, row.after]
  const data: [string, keyof HourData, (n: number) => string][] = [
    [s.sunDec, 'sunDec', dms],
    [s.sunRa, 'sunRa', dms],
    [s.sunRadius, 'sunRadius', dms],
    [s.equationOfTime, 'equationOfTime', t.shortTime],
    [s.moonDec, 'moonDec', dms],
    [s.moonRa, 'moonRa', dms],
    [s.moonParallax, 'moonParallax', dms],
  ]
  const criterion = (label: string, value: number, limit: number) =>
    line(label, `${dms(value)} ${value >= limit ? '≥' : '<'} ${t.number(limit)}°`, value >= limit ? s.yes : s.no)

  return (
    <article className="sheet calc">
      <header className="sheet-head">
        <h2>
          {t.monthName(row.month)} {t.hijri(row.year)}
        </h2>
        <p>
          {t.startsOn}: {t.fullDate(row.start)}
        </p>
      </header>
      <p className="calc-place">
        {t.placeName(place)}: φ {dms(place.latitude)}, λ {dms(place.longitude)}
        {t.comma}
        {zone} (UT+{place.zone})
      </p>
      <p className="data-label">{t.calculated}</p>

      <div className="scroll">
        <h3>{s.conjunction}</h3>
        <table className="data">
          <thead>
            <tr>
              <th>{s.hourUt}</th>
              <th>{s.sunLongitude}</th>
              <th>{s.moonLongitude}</th>
              <th>{s.illumination}</th>
            </tr>
          </thead>
          <tbody>
            {hours.map((h) => (
              <tr key={h.hour}>
                <th scope="row">{stamp(h.hour)}</th>
                <td>{dms(h.sunLongitude)}</td>
                <td>{dms(h.moonLongitude)}</td>
                <td>{t.number(h.illumination, 5)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="lines">
          <tbody>
            {line(s.sunMotion, 'ELM₂ − ELM₁', dms(row.sunMotion))}
            {line(s.moonMotion, 'ALB₂ − ALB₁', dms(row.moonMotion))}
            {line(s.distance, 'ELM₁ − ALB₁', dms(row.distance))}
            {line(s.fraction, 'MB ÷ (SB − SM)', t.shortTime(row.conjunction - row.before.hour))}
            {line(s.conjunctionUt, s.firstHour, stamp(row.conjunction))}
            {line(`${s.conjunctionLocal} (${zone})`, `UT + ${place.zone}`, stamp(local(row.conjunction)), true)}
          </tbody>
        </table>

        <h3>{s.data}</h3>
        <table className="data">
          <thead>
            <tr>
              <th>{s.hourUt}</th>
              <th>{stamp(row.sunsetBefore.hour)}</th>
              <th>{stamp(row.sunsetAfter.hour)}</th>
              <th>{s.atSunset}</th>
            </tr>
          </thead>
          <tbody>
            {data.map(([label, key, show]) => (
              <tr key={key}>
                <th scope="row">{label}</th>
                <td>{show(row.sunsetBefore[key])}</td>
                <td>{show(row.sunsetAfter[key])}</td>
                <td>
                  <b>{show(row.atSunset[key])}</b>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3>{s.sunsetTime}</h3>
        <table className="lines">
          <tbody>
            {line(s.sunAltitude, `−(SD☉ + ${dms(HORIZON_REFRACTION)})`, dms(row.sunAltitude))}
            {line(
              s.sunHourAngle,
              'cos t☉ = (sin h☉ − sin φ sin δ☉) ÷ (cos φ cos δ☉)',
              dms(row.sunHourAngle),
            )}
            {line(`${s.sunset} (${zone})`, `12 − e + (t☉ − λ) ÷ 15 + ${place.zone}`, stamp(local(row.sunset)), true)}
          </tbody>
        </table>

        <h3>{s.crescent}</h3>
        <table className="lines">
          <tbody>
            {line(s.moonHourAngle, 'α☉ − α☾ + t☉', dms(row.moonHourAngle))}
            {line(
              s.geocentricAltitude,
              'sin h☾ = sin φ sin δ☾ + cos φ cos δ☾ cos t☾',
              dms(row.geocentricAltitude),
            )}
            {line(s.parallax, 'HP cos h☾', dms(row.parallax))}
            {line(s.altitude, 'h☾ − P', dms(row.altitude), true)}
            {line(s.refraction, '', dms(row.refraction))}
            {line(s.apparentAltitude, 'h☾ − P + R', dms(row.apparentAltitude))}
            {line(
              s.elongation,
              'cos E = sin δ☉ sin δ☾ + cos δ☉ cos δ☾ cos(α☉ − α☾)',
              dms(row.elongation),
              true,
            )}
            {line(s.sunAzimuth, '', dms(row.sunAzimuth))}
            {line(s.moonAzimuth, '', dms(row.moonAzimuth))}
            {line(s.lag, '', row.lag > 0 ? t.shortTime(row.lag) : s.belowHorizon)}
            {line(s.age, s.ageFormula, t.hoursMinutes(row.age))}
          </tbody>
        </table>

        <h3>{s.result}</h3>
        <table className="lines">
          <tbody>
            {criterion(s.minAltitude, row.altitude, route.altitude)}
            {criterion(s.minElongation, row.elongation, route.elongation)}
            {line(t.startsOn, row.visible ? t.meets : t.fails, t.fullDate(row.start), true)}
          </tbody>
        </table>
      </div>
    </article>
  )
}
