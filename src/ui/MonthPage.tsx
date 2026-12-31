import type { ReactNode } from 'react'
import { useT } from '../i18n.ts'
import { toHash, type Route } from '../route.ts'
import { PrintButton } from './PrintButton.tsx'

interface Props {
  rows: { year: number; month: number }[]
  route: Route
  index: number
  title: string
  /** The main results, shown above the working. */
  facts: [label: string, value: string][]
  actions?: ReactNode
  children: ReactNode
}

export function MonthPage({ rows, route, index, title, facts, actions, children }: Props) {
  const t = useT()
  const link = (i: number, before: string, after: string) =>
    rows[i] && (
      <a href={toHash({ ...route, page: i + 1 })}>
        {before}
        {t.monthName(rows[i].month)}
        {after}
      </a>
    )
  return (
    <>
      <div className="page-head no-print">
        <h1>{title}</h1>
        <div className="actions">
          {actions}
          <PrintButton />
        </div>
      </div>
      <dl className="facts no-print">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {children}
      <nav className="pager no-print">
        <span>{link(index - 1, '‹ ', '')}</span>
        <span>{link(index + 1, '', ' ›')}</span>
      </nav>
    </>
  )
}
