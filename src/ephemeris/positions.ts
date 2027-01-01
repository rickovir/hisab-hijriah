import {
  Body,
  EclipticGeoMoon,
  EquatorFromVector,
  GeoVector,
  KM_PER_AU,
  MakeTime,
  RotateVector,
  Rotation_EQJ_EQD,
  SiderealTime,
  SunPosition,
} from 'astronomy-engine'

/**
 * The hourly sun and moon figures that Kemenag's Ephemeris Hisab Rukyat prints as tables.
 * Here they are calculated with Astronomy Engine, so they are NOT Kemenag's own data.
 * Angles are in degrees, times in hours. All positions are geocentric and apparent.
 */
export interface HourData {
  /** Whole hours after 2000-01-01 00:00 UT. */
  hour: number
  /** Ecliptic longitude of the sun (ELM) and the moon (ALB). */
  sunLongitude: number
  moonLongitude: number
  sunRa: number
  sunDec: number
  sunRadius: number
  /** Equation of time, in hours. */
  equationOfTime: number
  moonRa: number
  moonDec: number
  /** Horizontal parallax (HP) and semi-diameter (SD) of the moon. */
  moonParallax: number
  moonRadius: number
  /** Illuminated fraction of the moon (FIB), 0 to 1. */
  illumination: number
}

const RAD = Math.PI / 180
const EPOCH = Date.UTC(2000, 0, 1)
const EARTH_RADIUS_KM = 6378.137

/** Brings an angle into -180..180. */
export const signed = (a: number) => a - 360 * Math.round(a / 360)

const cache = new Map<number, HourData>()

export function hourData(hour: number): HourData {
  const known = cache.get(hour)
  if (known) return known
  const time = MakeTime(new Date(EPOCH + hour * 3_600_000))
  const toDate = Rotation_EQJ_EQD(time)
  const sun = EquatorFromVector(RotateVector(toDate, GeoVector(Body.Sun, time, true)))
  const moon = EquatorFromVector(RotateVector(toDate, GeoVector(Body.Moon, time, true)))
  const sunLongitude = SunPosition(time).elon
  const moonEcliptic = EclipticGeoMoon(time)
  const parallax = Math.asin(EARTH_RADIUS_KM / (moon.dist * KM_PER_AU))
  const apart = Math.acos(
    Math.cos(moonEcliptic.lat * RAD) * Math.cos((moonEcliptic.lon - sunLongitude) * RAD),
  )
  const phase = Math.atan2(sun.dist * Math.sin(apart), moon.dist - sun.dist * Math.cos(apart))
  const ut = ((hour % 24) + 24) % 24
  const data: HourData = {
    hour,
    sunLongitude,
    moonLongitude: moonEcliptic.lon,
    sunRa: sun.ra * 15,
    sunDec: sun.dec,
    sunRadius: 959.63 / 3600 / sun.dist,
    equationOfTime: signed((SiderealTime(time) - sun.ra + 12 - ut) * 15) / 15,
    moonRa: moon.ra * 15,
    moonDec: moon.dec,
    moonParallax: parallax / RAD,
    moonRadius: Math.asin(0.272481 * Math.sin(parallax)) / RAD,
    illumination: (1 + Math.cos(phase)) / 2,
  }
  if (cache.size > 5000) cache.clear()
  cache.set(hour, data)
  return data
}

/** These go round from 360 to 0. The others are interpolated as plain numbers. */
const ANGLES = ['sunLongitude', 'moonLongitude', 'sunRa', 'moonRa'] as const
const NUMBERS = [
  'hour', 'sunDec', 'sunRadius', 'equationOfTime', 'moonDec', 'moonParallax', 'moonRadius', 'illumination',
] as const

/** Straight-line interpolation between two whole hours, as with the printed tables. */
export function interpolate(at: number): HourData {
  const hour = Math.floor(at)
  const part = at - hour
  const a = hourData(hour)
  const b = hourData(hour + 1)
  const out = { ...a }
  for (const key of ANGLES) out[key] = (a[key] + signed(b[key] - a[key]) * part + 360) % 360
  for (const key of NUMBERS) out[key] = a[key] + (b[key] - a[key]) * part
  return out
}
