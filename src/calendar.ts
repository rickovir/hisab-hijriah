import * as classical from './classical/calc.ts'
import * as ephemeris from './ephemeris/calc.ts'
import { DEFAULT_PLACE, PLACES } from './ephemeris/places.ts'
import { hourData, signed } from './ephemeris/positions.ts'
import { validYear, type Route } from './route.ts'

/** All days are counted from 2000-01-01, a Saturday. */
export interface CalendarMonth {
  year: number
  month: number
  start: number
  days: number
}

export const EVENTS = [
  { key: 'newYear', month: 1, from: 1, to: 1 },
  { key: 'ashura', month: 1, from: 10, to: 10 },
  { key: 'mawlid', month: 3, from: 12, to: 12 },
  { key: 'isra', month: 7, from: 27, to: 27 },
  { key: 'nisf', month: 8, from: 15, to: 15 },
  { key: 'ramadan', month: 9, from: 1, to: 1 },
  { key: 'nuzul', month: 9, from: 17, to: 17 },
  { key: 'fitr', month: 10, from: 1, to: 1 },
  { key: 'arafah', month: 12, from: 9, to: 9 },
  { key: 'adha', month: 12, from: 10, to: 10 },
  { key: 'tashriq', month: 12, from: 11, to: 13 },
] as const

export const eventOn = (month: number, date: number) =>
  EVENTS.find((e) => e.month === month && date >= e.from && date <= e.to)

export const placeOf = (route: Route) => PLACES.find((p) => p.id === route.place) ?? DEFAULT_PLACE

/** The 12 months of a year, by the route's method and limits. */
export function monthsOf(route: Route, year = route.year): CalendarMonth[] {
  const rows =
    route.method === 'classical'
      ? classical.calculateYear(year, route.limit).map((r) => ({ ...r, start: r.startByLimit }))
      : ephemeris.calculateYear(year, placeOf(route), route)
  return rows.slice(0, 12).map((r, i) => ({
    year: r.year,
    month: r.month,
    start: r.start,
    days: rows[i + 1].start - r.start,
  }))
}

/** The Hijri date of the daytime of a day, or nothing when the method does not cover it. */
export function hijriDate(route: Route, day: number) {
  const guess = Math.floor(1420.73 + day / 354.367)
  for (const year of [guess, guess - 1, guess + 1]) {
    if (!validYear(route.method, year)) continue
    const month = monthsOf(route, year).find((m) => day >= m.start && day < m.start + m.days)
    if (month) return { year, month: month.month, date: day - month.start + 1 }
  }
}

/** Today on this device. */
export function today() {
  const now = new Date()
  return Math.round(
    (Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2000, 0, 1)) / 86_400_000,
  )
}

const mod = (a: number, n: number) => ((a % n) + n) % n
/** 0 is Sunday. */
export const weekdayIndex = (day: number) => mod(day + 6, 7)
/** The Javanese market day: 0 Legi, 1 Pahing, 2 Pon, 3 Wage, 4 Kliwon. */
export const pasaran = (day: number) => mod(day, 5)

/** The moon at about sunset (18:00) on the evening when a Hijri date begins. */
export function moonAt(day: number, zone: number) {
  const h = hourData((day - 1) * 24 + 18 - zone)
  return { lit: h.illumination, waxing: signed(h.moonLongitude - h.sunLongitude) > 0 }
}
