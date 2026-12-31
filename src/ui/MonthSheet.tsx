import type { ReactNode } from 'react'
import type { YearRow } from '../classical/calc.ts'
import { LABELS as L } from '../classical/labels.ts'
import { sheetValues, WEEKDAYS } from '../classical/sheet.ts'
import { useT, type T } from '../i18n.ts'
import { degrees } from './format.ts'

type Gloss = keyof T['gloss']

/** One month's working, laid out like sheet TABEL. The letters are that sheet's columns. */
export function MonthSheet({ row, meanings = false }: { row: YearRow; meanings?: boolean }) {
  const t = useT()
  const values = sheetValues(row)
  // The sheet shows whole numbers, so fractions of a minute are rounded for display only.
  const v = (cell: string) => {
    const x = values[cell]
    return typeof x === 'number' ? Math.round(x) : x
  }
  const ar = (text: string) => (
    <span lang="ms-Arab" dir="rtl" className="ar">
      {text}
    </span>
  )

  /** Cells for columns M N O P Q; `on` marks the shaded ones. */
  const line = (
    label: Gloss | null,
    cells: Partial<Record<'M' | 'N' | 'O' | 'P' | 'Q', string | number>>,
    { on = false, op = '', extra = null as ReactNode } = {},
  ) => {
    const cols = ['M', 'N', 'O', 'P', 'Q'] as const
    const first = cols.findIndex((c) => cells[c] !== undefined)
    return (
      <tr>
        <td className="label" colSpan={first + 1}>
          {label && (
            <>
              {ar(L[label])}
              {extra}
              {meanings && <small dir="auto">{t.gloss[label]}</small>}
            </>
          )}
        </td>
        {cols.slice(first).map((c) => (
          <td key={c} className={cells[c] === undefined ? 'n none' : on ? 'n on' : 'n'}>
            {cells[c]}
          </td>
        ))}
        <td className="op">{op}</td>
      </tr>
    )
  }
  const head = (names: string[]) => (
    <tr className="units">
      <td colSpan={3} />
      {names.map((n) => (
        <th key={n}>{ar(n)}</th>
      ))}
      <td />
    </tr>
  )

  const groups = [L.auj, L.markaz, L.khassah, L.alamah]
  const top = [...'DEFGHIJKLMNO']
  const edge = (i: number) => (i % 3 === 0 ? ' edge' : '')
  const minus = row.correctedGap < 0
  const eveDay = Math.floor((row.conjunction + 360) / 1440)
  const since = row.conjunctionInWeek % 1440
  // The sheet holds Indonesian weekday names, and Saturday is day 0.
  const weekday = (cell: string) =>
    t.lang === 'ar' ? t.weekday(WEEKDAYS.indexOf(String(v(cell)))) : v(cell)
  const box = (x: ReactNode) => <b className="box">{x}</b>

  return (
    <article className="sheet">
      <header className="sheet-head">
        <h2>
          {t.monthName(row.month)} {t.hijri(row.year)}
        </h2>
        <p>
          {t.startsOn}: {t.fullDate(row.startByLimit)}
        </p>
      </header>

      <div className="scroll">
        <div className="sheet-body" dir="ltr">
          <table className="top">
            <thead>
              <tr>
                {groups.map((g) => (
                  <th key={g} colSpan={3} className="edge">
                    {ar(g)}
                  </th>
                ))}
                <th className="key">{ar(L.yearAndMonth)}</th>
              </tr>
              <tr className="base">
                {[60, 30, 12, 60, 30, 12, 60, 30, 12, 60, 24, 7].map((n, i) => (
                  <td key={i} className={edge(i)}>{n}</td>
                ))}
                <td className="key">
                  {t.monthName(row.month)} - {row.month}
                </td>
              </tr>
              <tr className="units">
                {[L.min, L.deg, L.sign, L.min, L.deg, L.sign, L.min, L.deg, L.sign, L.hourMin, L.hour, L.day].map(
                  (n, i) => (
                    <th key={i} className={edge(i)}>{ar(n)}</th>
                  ),
                )}
                <td className="key" />
              </tr>
            </thead>
            <tbody>
              {[5, 6, 7, 8].map((n) => (
                <tr key={n}>
                  {top.map((c, i) => {
                    const blank = n === 8 && i < 3
                    const on = !blank && (n === 8 || (n === 7 && i < 3))
                    return (
                      <td key={c} className={`n${on ? ' on' : ''}${blank ? ' none' : ''}${edge(i)}`}>
                        {!blank && v(`${c}${n}`)}
                      </td>
                    )
                  })}
                  <td className="key">
                    {[row.key.decade, row.key.unit, row.key.month, t.monthName(row.key.month)][n - 5]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="work">
            <table className="height">
              <thead>
                <tr className="units">
                  <th>{ar(L.sec)}</th>
                  <th>{ar(L.min)}</th>
                  <th>{ar(L.deg)}</th>
                  <td />
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ['', v('C28'), v('D28'), ''],
                    ['', 5, 1, '×'],
                    ['', '', v('D30'), ''],
                    ['', v('C31'), '', ''],
                    ['', v('C32'), v('D32'), ''],
                    [v('B33'), v('C33'), '', '+'],
                  ] as const
                ).map((cells, i) => (
                  <tr key={i}>
                    {cells.map((x, k) => (
                      <td key={k} className={k === 3 ? 'op' : 'n on'}>{x}</td>
                    ))}
                  </tr>
                ))}
                <tr className="verdict">
                  <td>{v('B34')}</td>
                  <td>{v('C34')}</td>
                  <td>{v('D34')}</td>
                  <td />
                </tr>
                <tr className="verdict">
                  <td colSpan={4}><bdi>{row.visible ? t.yes : t.noResult}</bdi></td>
                </tr>
              </tbody>
            </table>

            <table className="steps">
              <tbody>
                {head([L.min, L.deg, L.sign])}
                {line('moonEquation', { O: v('O11'), P: v('P11'), Q: '' })}
                {line('sunEquation', { O: v('O12'), P: v('P12'), Q: '' }, { op: '+' })}
                {line('gap', { O: v('O13'), P: v('P13'), Q: 0 }, { on: true })}
                {line('sunEquationAgain', { O: v('O12'), P: v('P12'), Q: 0 }, { on: true })}
                {line('gapShare', { O: v('O15'), P: v('P15'), Q: '' }, { on: true, op: '+' })}
                {line('sunTotal', { O: v('O16'), P: v('P16'), Q: 0 }, { on: true })}
                {line('markazTotal', { O: v('G8'), P: v('H8'), Q: v('I8') }, { on: true })}
                {line('aujTotal', { O: v('D7'), P: v('E7'), Q: v('F7') }, { on: true, op: '+' })}
                {line('meanSun', { O: v('O19'), P: v('P19'), Q: v('Q19') }, { on: true })}
                {line('sunTotalAgain', { O: v('O16'), P: v('P16'), Q: 0 }, { on: true, op: '−' })}
                {line('trueSun', { O: v('O21'), P: v('P21'), Q: v('Q21') }, { on: true })}
                {line('gapAgain', { O: v('O13'), P: v('P13'), Q: 0 }, { on: true })}
                {line('timeEquation', { O: v('O23'), P: '', Q: '' }, { op: '−' })}
                {line('correctedGap', { O: v('O24'), P: v('P24'), Q: 0 }, { on: true, op: minus ? '(−)' : '' })}
                {line('hourShare', { N: v('N25'), O: v('O25'), P: v('P25'), Q: '' }, {
                  op: '×',
                  extra: <span className="ref">{row.hourShareKey}</span>,
                })}
                {line(null, { P: v('P26'), Q: v('Q26') }, { on: true })}
                {line(null, { O: v('O27'), P: v('P27') }, { on: true })}
                {line(null, { O: v('O28'), P: v('P28') }, { on: true })}
                {line(null, { N: v('N29'), O: v('O29') }, { on: true })}
                {line(null, { N: v('N30'), O: v('O30') }, { on: true })}
                {line(null, { M: v('M31'), N: v('N31') }, { on: true, op: '+' })}
                {line('correction', { M: v('M32'), N: v('N32'), O: v('O32'), P: v('P32'), Q: v('Q32') }, { on: true })}
                {head([L.min, L.hour, L.day])}
                {line('alamahTotal', { O: v('M8'), P: v('N8'), Q: v('O8') }, { on: true })}
                {line('correctionAgain', { O: v('O36'), P: v('P36'), Q: v('Q36') }, { on: true, op: minus ? '+' : '−' })}
                {line('trueConjunction', { O: v('O37'), P: v('P37'), Q: v('Q37') }, { on: true })}
              </tbody>
            </table>
          </div>

          <div className="closing ar" lang="ms-Arab" dir="rtl">
            <p>
              {L.onTheEveOf} {box(weekday('P39'))} {box(v('P37'))} {L.oClock} {box(v('O37'))} {L.fromSix}{' '}
              {box(v('B39'))} {box(v('C39'))}
            </p>
            <p>
              {L.untilSix} {box(weekday('G40'))} {L.thereAre} {box(v('C40'))} {L.oClock} {box(v('R41'))}{' '}
              {L.soTheHeight} {box(weekday('G40'))} {L.is} {box(v('H41'))} {L.deg} {box(v('F41'))} {L.min}{' '}
              {box(v('D41'))} {L.sec}
            </p>
          </div>
        </div>
      </div>
      {meanings && (
        <p className="closing-gloss">
          {t.closing(
            t.weekday(eveDay),
            t.duration(Math.floor(since / 60), since % 60),
            t.time(row.conjunction),
            t.duration(Math.floor(row.age / 60), row.age % 60),
            t.weekday(eveDay + 1),
            degrees(row.height),
          )}
        </p>
      )}
    </article>
  )
}
