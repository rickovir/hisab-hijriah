import { visibility, type YearRow } from '../classical/calc.ts'
import { monthsOf } from '../calendar.ts'
import { useT } from '../i18n.ts'
import { LIMITS, toHash, type Route } from '../route.ts'
import { degrees } from './format.ts'
import { Gauge } from './Gauge.tsx'
import { KeyDates } from './KeyDates.tsx'
import { PrintButton } from './PrintButton.tsx'

export function YearReport({ rows, route, title }: { rows: YearRow[]; route: Route; title: string }) {
  const t = useT()
  const sum = (key: 'daysByLimit' | 'daysIfAccepted') => rows.reduce((n, r) => n + (r[key] ?? 0), 0)
  return (
    <>
      <div className="page-head">
        <h1>{title}</h1>
        <p className="print-only">
          {t.methodName.classical} · {t.limit} {t.number(route.limit)}
        </p>
        <div className="actions no-print">
          <PrintButton />
        </div>
      </div>
      <KeyDates months={monthsOf(route)} />
      <div className="scroll" tabIndex={0} role="region" aria-label={title}>
        <table className="year classical">
          <thead>
            <tr>
              <th className="num">{t.no}</th>
              <th className="stick">{t.month}</th>
              <th className="main-col">{t.startByLimit}</th>
              <th className="num main-col">{t.days}</th>
              <th>{t.result}</th>
              <th>{t.visibility}</th>
              <th className="num">{t.height}</th>
              <th>{t.conjunction} (WIB)</th>
              <th>{t.evening}</th>
              <th>{t.startIfAccepted}</th>
              <th className="num">{t.days}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={`${r.visible ? 'pass' : ''} ${i === 12 ? 'extra' : ''}`}>
                <td className="num">{r.month}</td>
                <th scope="row" className="stick">
                  <a href={toHash({ ...route, page: i + 1 })}>
                    {t.monthName(r.month)} {i === 12 && r.year}
                  </a>
                </th>
                <td className="main-col">{t.fullDate(r.startByLimit)}</td>
                <td className="num main-col">{r.daysByLimit}</td>
                <td className="result">{r.visible ? t.yes : t.noResult}</td>
                <td>
                  <span className="gauge">
                    <span className="gauge-n">{t.number(visibility(r))}</span>
                    <Gauge value={visibility(r)} limit={route.limit} max={LIMITS.limit.max} />
                  </span>
                </td>
                <td className="num">{degrees(r.height)}</td>
                <td>
                  {t.fullDate(Math.floor(r.conjunction / 1440))} <b>{t.time(r.conjunction)}</b>
                </td>
                <td>{t.date(r.evening)}</td>
                <td>{t.fullDate(r.startIfAccepted)}</td>
                <td className="num">{r.daysIfAccepted}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td />
              <th scope="row" className="stick">{t.total}</th>
              <td className="main-col" />
              <td className="num main-col">{sum('daysByLimit')}</td>
              <td colSpan={6} />
              <td className="num">{sum('daysIfAccepted')}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="notes">
        <p>{t.startNote}</p>
        <p>{t.estimate}</p>
      </div>
    </>
  )
}
