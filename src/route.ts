import { useSyncExternalStore } from 'react'
import * as classical from './classical/calc.ts'
import * as ephemeris from './ephemeris/calc.ts'
import { RULES, type Rule } from './ephemeris/visibility.ts'
import { DEFAULT_PLACE, PLACES } from './ephemeris/places.ts'

export type Method = 'classical' | 'ephemeris'
export const YEARS: Record<Method, [number, number]> = {
  classical: [classical.MIN_YEAR, classical.MAX_YEAR],
  ephemeris: [ephemeris.MIN_YEAR, ephemeris.MAX_YEAR],
}

/** The number inputs, with their address name, default and largest value. */
export const LIMITS = {
  limit: { param: 'limit', initial: classical.DEFAULT_LIMIT, max: 13 },
  altitude: { param: 'alt', initial: ephemeris.MABIMS.altitude, max: 12 },
  elongation: { param: 'elong', initial: ephemeris.MABIMS.elongation, max: 15 },
} as const
export type LimitName = keyof typeof LIMITS

/**
 * The page is kept in the address, so any result can be bookmarked:
 * #/1448/9?limit=6 or #/1448/calendar for Classical, #/ephemeris/1448/9?place=medan for Ephemeris.
 * #/ephemeris/1448/9/cities shows that month in every city.
 * #/ephemeris/1448/9/world?rule=yallop&evening=1 shows it on a world map.
 * An empty address is the landing page.
 */
export interface Route extends Record<LimitName, number> {
  method: Method
  year: number
  place: string
  /**
   * 1-12, 13 for Muharram of the next year, 'all' for every month, 'calendar' for the year on one
   * page, 'wall' for the wall calendar, 'home' for the landing page, or nothing for the year report.
   */
  page?: number | 'all' | 'calendar' | 'wall' | 'home'
  /** The month in every city, not one. Only Ephemeris months have this. */
  cities?: boolean
  /** The world map, a part of the page with every city, so `cities` is then true as well. */
  world?: boolean
  /** World map only: the rule for judging visibility. */
  rule: Rule
  /** World map only: 1 for the day of the conjunction, 2 for the next. Empty for Indonesia's own. */
  evening?: 1 | 2
}
const DEFAULT_RULE: Rule = 'odeh'

export const validYear = (method: Method, y: number) =>
  Number.isInteger(y) && y >= YEARS[method][0] && y <= YEARS[method][1]
export const validLimit = (name: LimitName, n: number) =>
  Number.isFinite(n) && n >= 0 && n <= LIMITS[name].max

export const HOME = '#/'

export function parseRoute(hash: string): Route {
  const [path, query] = hash.replace(/^#\/?/, '').split('?')
  const home = path === ''
  const parts = path.split('/')
  // The landing page leads into Ephemeris.
  const method: Method = home || parts[0] === 'ephemeris' ? 'ephemeris' : 'classical'
  if (parts[0] === 'ephemeris') parts.shift()
  const params = new URLSearchParams(query)
  const read = (name: LimitName) => {
    const text = params.get(LIMITS[name].param)
    return text && validLimit(name, Number(text)) ? Number(text) : LIMITS[name].initial
  }
  const year = Number(parts[0])
  const month = Number(parts[1])
  const named = home ? 'home' : (['all', 'calendar', 'wall'] as const).find((p) => p === parts[1])
  const page = named ?? (Number.isInteger(month) && month >= 1 && month <= 13 ? month : undefined)
  const perMonth = method === 'ephemeris' && typeof page === 'number'
  const world = perMonth && parts[2] === 'world'
  return {
    method,
    year: validYear(method, year) ? year : 1448,
    place: PLACES.find((p) => p.id === params.get('place'))?.id ?? DEFAULT_PLACE.id,
    limit: read('limit'),
    altitude: read('altitude'),
    elongation: read('elongation'),
    page,
    cities: world || (perMonth && parts[2] === 'cities'),
    world,
    rule: (Object.keys(RULES) as Rule[]).find((r) => world && r === params.get('rule')) ?? DEFAULT_RULE,
    evening: ([1, 2] as const).find((n) => world && String(n) === params.get('evening')),
  }
}

export function toHash(route: Route) {
  if (route.page === 'home') return HOME
  const params = new URLSearchParams()
  if (route.place !== DEFAULT_PLACE.id) params.set('place', route.place)
  for (const name of Object.keys(LIMITS) as LimitName[])
    if (route[name] !== LIMITS[name].initial) params.set(LIMITS[name].param, String(route[name]))
  const cities = route.cities && route.method === 'ephemeris' && typeof route.page === 'number'
  const world = cities && route.world
  if (world && route.rule !== DEFAULT_RULE) params.set('rule', route.rule)
  if (world && route.evening) params.set('evening', String(route.evening))
  const query = params.size ? `?${params}` : ''
  const prefix = route.method === 'ephemeris' ? 'ephemeris/' : ''
  const part = world ? '/world' : cities ? '/cities' : ''
  return `#/${prefix}${route.year}${route.page ? `/${route.page}` : ''}${part}${query}`
}

/** The same page in the other method, moved to the nearest year that method covers. */
export function withMethod(route: Route, method: Method): Route {
  const [min, max] = YEARS[method]
  return { ...route, method, year: Math.min(max, Math.max(min, route.year)) }
}

const subscribe = (fn: () => void) => {
  window.addEventListener('hashchange', fn)
  return () => window.removeEventListener('hashchange', fn)
}
export const useRoute = () =>
  parseRoute(useSyncExternalStore(subscribe, () => window.location.hash))
