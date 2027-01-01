import type { T } from '../i18n.ts'
import { sightingOn, stateOf, type Rule, type SpotState } from '../ephemeris/visibility.ts'
import type { Spot } from '../ephemeris/calc.ts'
import { WORLD_PLACES } from '../ephemeris/world.ts'

/** How the summary sentence speaks of each zone. */
const GROUPS = ['eye', 'maybe', 'aid', 'none'] as const
const groupOf = (rule: Rule, state: SpotState): (typeof GROUPS)[number] =>
  state === 'A' ? 'eye' : state === 'B' ? 'maybe' : state === 'C' || (rule === 'yallop' && state === 'D') ? 'aid' : 'none'

/** How one place sees the crescent on one evening. */
export function seenFrom<S extends Spot>(spot: S, evening: number, conjunction: number, rule: Rule) {
  const s = sightingOn(evening, spot, conjunction)
  return { ...s, state: stateOf(rule, s.values[rule], s.sky.lag, s.age) }
}

/** The map in one sentence, for the eight named cities. */
export function worldSummary(t: T, evening: number, conjunction: number, rule: Rule) {
  const places = WORLD_PLACES.map((p) => seenFrom(p, evening, conjunction, rule))
  const list = new Intl.ListFormat(t.lang)
  const parts = GROUPS.flatMap((group) => {
    const names = places.filter((s) => groupOf(rule, s.state) === group).map((s) => t.placeName(s.sky.place))
    return names.length ? t.world[group](list.format(names)) : []
  })
  return {
    places,
    summary: t.world.summary(t.fullDate(evening), t.world.rules[rule], parts.join(t.lang === 'ar' ? '؛ ' : '; ')),
  }
}
