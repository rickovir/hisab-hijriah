import { acos, altitudeOf, azimuthOf, cos, sin, skyOn, type Sky, type Spot } from './calc.ts'
import { interpolate, signed } from './positions.ts'

/**
 * Whether the crescent can be seen, by two published rules. They are not methods: both only judge
 * the Ephemeris positions, and neither changes when a month starts.
 *
 * Odeh: M. Sh. Odeh, "New Criterion for Lunar Crescent Visibility", Experimental Astronomy 18
 * (2004), section 5, https://astronomycenter.net/pdf/2006_cri.pdf
 * Yallop: B. D. Yallop, "A Method for Predicting the First Sighting of the New Crescent Moon",
 * NAO Technical Note 69 (1997).
 */
export const RULES = {
  odeh: { A: 5.65, B: 2, C: -0.96, D: -Infinity },
  yallop: { A: 0.216, B: -0.014, C: -0.16, D: -0.232, E: -0.293, F: -Infinity },
} as const
export type Rule = keyof typeof RULES
export type Zone = 'A' | 'B' | 'C' | 'D' | 'E' | 'F'
/** 'set': the moon sets before the sun. 'early': the conjunction comes after sunset. */
export type SpotState = Zone | 'set' | 'early'

/** Every zone of a rule with its lowest value, from the easiest to see. */
export const zonesOf = (rule: Rule) => Object.entries(RULES[rule]) as [Zone, number][]

/** What both rules need at one moment. Angles are degrees, and the width is arc minutes. */
export function crescentAt(time: number, { latitude, longitude }: Spot) {
  const d = interpolate(time)
  const sunAngle = (time + 12 + d.equationOfTime) * 15 + longitude
  const moonAngle = sunAngle + d.sunRa - d.moonRa
  const sunAltitude = altitudeOf(latitude, d.sunDec, sunAngle)
  const geocentric = altitudeOf(latitude, d.moonDec, moonAngle)
  const altitude = geocentric - d.moonParallax * cos(geocentric)
  // Parallax lowers the moon but leaves its azimuth.
  const sideways = signed(azimuthOf(latitude, d.moonDec, moonAngle) - azimuthOf(latitude, d.sunDec, sunAngle))

  /** Width of the crescent, for the moon at this height above or below the sun. */
  const radius = 0.27245 * d.moonParallax * 60 * (1 + sin(altitude) * sin(d.moonParallax))
  const seenAt = (height: number) => {
    const elongation = acos(cos(height) * cos(sideways))
    return { height, elongation, width: radius * (1 - cos(elongation)) }
  }
  return {
    sideways,
    topocentric: seenAt(altitude - sunAltitude),
    geocentric: seenAt(geocentric - sunAltitude),
  }
}

const curve = (width: number) => -6.3226 * width + 0.7319 * width ** 2 - 0.1018 * width ** 3

/** The value each rule compares with its limits, at one moment. */
export function valuesAt(time: number, spot: Spot): Record<Rule, number> {
  const { topocentric, geocentric } = crescentAt(time, spot)
  return {
    odeh: topocentric.height - (7.1651 + curve(topocentric.width)),
    yallop: (geocentric.height - (11.8371 + curve(geocentric.width))) / 10,
  }
}

export interface Sighting<S extends Spot = Spot> {
  sky: Sky<S>
  /** Sunset plus 4/9 of the time until moonset, or just sunset when the moon sets first. */
  best: number
  values: Record<Rule, number>
  /** Hours from the conjunction to this sunset. Negative if the conjunction comes later. */
  age: number
}

export function sightingOn<S extends Spot>(evening: number, spot: S, conjunction: number): Sighting<S> {
  const sky = skyOn(evening, spot)
  const best = sky.sunset + (Math.max(0, sky.lag) * 4) / 9
  return { sky, best, values: valuesAt(best, spot), age: sky.sunset - conjunction }
}

export function stateOf(rule: Rule, value: number, lag: number, age: number): SpotState {
  if (age < 0) return 'early'
  if (lag <= 0) return 'set'
  return zonesOf(rule).find(([, limit]) => value >= limit)![0]
}
