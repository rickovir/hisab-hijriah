import { Fragment, useState } from 'react'
import { calculateYear, type YearRow } from '../classical/calc.ts'
import { skyOn } from '../ephemeris/calc.ts'
import { DEFAULT_PLACE } from '../ephemeris/places.ts'
import { useT } from '../i18n.ts'
import type { Route } from '../route.ts'
import { AllMonths } from './AllMonths.tsx'
import { Hilal } from './Hilal.tsx'
import { MonthPage } from './MonthPage.tsx'
import { MonthSheet } from './MonthSheet.tsx'
import { YearReport } from './YearReport.tsx'

/** The tables give no direction, so the drawing takes its positions from Ephemeris for Jakarta. */
const ClassicalHilal = ({ row }: { row: YearRow }) => (
  <Hilal sky={skyOn(row.evening, DEFAULT_PLACE)} month={row} start={row.startByLimit} borrowed />
)

export function ClassicalView({ route, title }: { route: Route; title: string }) {
  const t = useT()
  const [meanings, setMeanings] = useState(false)
  const rows = calculateYear(route.year, route.limit)
  if (route.page === 'all')
    return (
      <AllMonths title={title}>
        {rows.map((r) => (
          <Fragment key={`${r.year}-${r.month}`}>
            <ClassicalHilal row={r} />
            <MonthSheet row={r} />
          </Fragment>
        ))}
      </AllMonths>
    )
  if (typeof route.page !== 'number') return <YearReport rows={rows} route={route} title={title} />
  const index = route.page - 1
  const row = rows[index]
  return (
    <MonthPage
      rows={rows}
      route={route}
      index={index}
      title={title}
      facts={[
        [`${t.conjunction} (WIB)`, `${t.fullDate(Math.floor(row.conjunction / 1440))}${t.comma}${t.time(row.conjunction)}`],
        [t.startsOn, t.fullDate(row.startByLimit)],
        [t.ifAccepted, t.fullDate(row.startIfAccepted)],
      ]}
      actions={
        <label className="check">
          <input type="checkbox" checked={meanings} onChange={(e) => setMeanings(e.target.checked)} />
          {t.meanings}
        </label>
      }
    >
      <ClassicalHilal row={row} />
      <MonthSheet row={row} meanings={meanings} />
    </MonthPage>
  )
}
