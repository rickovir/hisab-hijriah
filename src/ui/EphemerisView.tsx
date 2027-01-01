import { calculateYear } from '../ephemeris/calc.ts'
import { placeOf } from '../calendar.ts'
import { ZONES } from '../ephemeris/places.ts'
import { useT } from '../i18n.ts'
import { toHash, type Route } from '../route.ts'
import { Fragment } from 'react'
import { AllMonths } from './AllMonths.tsx'
import { dms } from './format.ts'
import { Hilal } from './Hilal.tsx'
import { EphemerisSheet } from './EphemerisSheet.tsx'
import { EphemerisYear } from './EphemerisYear.tsx'
import { MonthPage } from './MonthPage.tsx'

export function EphemerisView({ route, title }: { route: Route; title: string }) {
  const t = useT()
  const place = placeOf(route)
  const rows = calculateYear(route.year, place, route)
  if (route.page === 'all')
    return (
      <AllMonths title={title}>
        {rows.map((r) => (
          <Fragment key={`${r.year}-${r.month}`}>
            <Hilal sky={r} month={r} start={r.start} limit={route.altitude} />
            <EphemerisSheet row={r} route={route} />
          </Fragment>
        ))}
      </AllMonths>
    )
  if (typeof route.page !== 'number') return <EphemerisYear rows={rows} route={route} title={title} />
  const index = route.page - 1
  const row = rows[index]
  const local = row.conjunction + place.zone
  return (
    <MonthPage
      rows={rows}
      route={route}
      index={index}
      title={title}
      actions={<a href={toHash({ ...route, cities: true })}>{t.cities.see}</a>}
      facts={[
        [`${t.conjunction} (${ZONES[place.zone]})`, `${t.fullDate(Math.floor(local / 24))}${t.comma}${t.clock(local)}`],
        [t.altitude, dms(row.altitude)],
        [t.elongation, dms(row.elongation)],
        [t.startsOn, t.fullDate(row.start)],
      ]}
    >
      <Hilal sky={row} month={row} start={row.start} limit={route.altitude} />
      <EphemerisSheet row={row} route={route} />
    </MonthPage>
  )
}
