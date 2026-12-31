import { EVENTS, type CalendarMonth } from '../calendar.ts'
import { useT } from '../i18n.ts'

const KEYS = ['newYear', 'ramadan', 'fitr', 'adha']

/** The four dates people look for first. */
export function KeyDates({ months }: { months: CalendarMonth[] }) {
  const t = useT()
  return (
    <dl className="facts no-print" aria-label={t.keyDates}>
      {EVENTS.filter((e) => KEYS.includes(e.key)).map((e) => (
        <div key={e.key}>
          <dt>{t.events[e.key]}</dt>
          <dd>{t.fullDate(months[e.month - 1].start + e.from - 1)}</dd>
        </div>
      ))}
    </dl>
  )
}
