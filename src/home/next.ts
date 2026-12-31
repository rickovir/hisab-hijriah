import { hijriDate } from '../calendar.ts'
import { calculateYear, MABIMS, MAX_YEAR } from '../ephemeris/calc.ts'
import { DEFAULT_PLACE } from '../ephemeris/places.ts'
import { HOME, parseRoute } from '../route.ts'

/** The months with Ramadan, Eid al-Fitr and Eid al-Adha. */
const KEY_MONTHS = [9, 10, 12]

const yearRows = (year: number) => calculateYear(year, DEFAULT_PLACE, MABIMS)

/** What the landing page draws: this Hijri year in Jakarta, and the next important month from a day. */
export function landingYear(day: number) {
  const year = hijriDate(parseRoute(HOME), day)?.year ?? 1448
  const rows = yearRows(year)
  const coming = (r: (typeof rows)[number]) => KEY_MONTHS.includes(r.month) && r.start >= day
  const next =
    rows.slice(0, 12).find(coming) ?? yearRows(Math.min(year + 1, MAX_YEAR)).find(coming) ?? rows[8]
  return { year, rows, next }
}
