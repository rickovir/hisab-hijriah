import { hijriDate, moonAt, placeOf, today } from '../calendar.ts'
import { useT } from '../i18n.ts'
import { toHash, type Route } from '../route.ts'
import { Moon } from './Moon.tsx'

/** Today's date in both calendars, by the chosen method. Opens that year's calendar. */
export function Today({ route }: { route: Route }) {
  const t = useT()
  const day = today()
  const date = hijriDate(route, day)
  if (!date) return null
  const zone = route.method === 'ephemeris' ? placeOf(route).zone : 7
  return (
    <a className="today" href={toHash({ ...route, year: date.year, page: 'calendar' })}>
      <Moon {...moonAt(day, zone)} />
      <span>
        <b>
          {t.hijriDigits(date.date)} {t.monthName(date.month)} {t.hijri(t.hijriDigits(date.year))}
        </b>
        <small>
          {t.today}
          {t.comma}
          {t.fullDate(day)}
        </small>
      </span>
    </a>
  )
}
