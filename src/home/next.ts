import { hijriDate } from '../calendar.ts'
import { calculateYear, MABIMS, MAX_YEAR } from '../ephemeris/calc.ts'
import { DEFAULT_PLACE } from '../ephemeris/places.ts'
import { HOME, parseRoute } from '../route.ts'

/** The months with Ramadan, Eid al-Fitr and Eid al-Adha. */
const KEY_MONTHS = [9, 10, 12]

/** 1 Ramadan, Eid al-Fitr and Eid al-Adha: the month, and the days after its first day. */
const KEY_DAYS = [[9, 0], [10, 0], [12, 9]] as const

const yearRows = (year: number) => calculateYear(year, DEFAULT_PLACE, MABIMS)

/** What the landing page draws: this Hijri year in Jakarta, and the next important month from a day. */
export function landingYear(day: number) {
  const year = hijriDate(parseRoute(HOME), day)?.year ?? 1448
  const rows = yearRows(year)
  const coming = (r: (typeof rows)[number]) => KEY_MONTHS.includes(r.month) && r.start >= day
  const next =
    rows.slice(0, 12).find(coming) ?? yearRows(Math.min(year + 1, MAX_YEAR)).find(coming) ?? rows[8]
  // The next time each important day comes, soonest first.
  const both = [...rows.slice(0, 12), ...yearRows(Math.min(year + 1, MAX_YEAR)).slice(0, 12)]
  const dates = KEY_DAYS.flatMap(([month, after]) => {
    const row = both.find((r) => r.month === month && r.start + after >= day)
    return row ? [{ month, year: row.year, day: row.start + after }] : []
  }).sort((a, b) => a.day - b.day)
  return { year, rows, next, dates }
}
