import { hourData, interpolate, signed, type HourData } from './positions.ts'

/**
 * Month starts by the steps of Kemenag's Ephemeris Hisab Rukyat, using calculated
 * positions. Times are hours after 2000-01-01 00:00 UT, and angles are degrees.
 */
export interface Spot {
  latitude: number
  longitude: number
}

export interface Place extends Spot {
  id: string
  name: string
  /** Hours ahead of UT: 7 WIB, 8 WITA, 9 WIT. */
  zone: 7 | 8 | 9
}

export interface Criteria {
  altitude: number
  elongation: number
}
/** The MABIMS criteria used in Indonesia since 2022. */
export const MABIMS: Criteria = { altitude: 3, elongation: 6.4 }

// Years before 1000 H reach back past the Gregorian calendar; far years lose accuracy.
export const MIN_YEAR = 1000
export const MAX_YEAR = 1600

const RAD = Math.PI / 180
export const sin = (a: number) => Math.sin(a * RAD)
export const cos = (a: number) => Math.cos(a * RAD)
const asin = (x: number) => Math.asin(x) / RAD
export const acos = (x: number) => Math.acos(Math.min(1, Math.max(-1, x))) / RAD
const atan2 = (y: number, x: number) => Math.atan2(y, x) / RAD

/** Refraction at the horizon, 34'30". The horizon is taken at sea level, so no dip. */
export const HORIZON_REFRACTION = 34.5 / 60

const MEAN_MONTH = 29.530588861 * 24
/** Mean new moon of Muharram 1448, in hours UT (Meeus, ch. 49). */
const MEAN_MUHARRAM_1448 = (5.59766 + 29.530588861 * 327) * 24

/** The sun and the crescent at sunset on one evening. */
export interface Sky<S extends Spot = Place> {
  place: S
  /** Sunset on the evening to look. */
  evening: number
  sunset: number
  sunsetBefore: HourData
  sunsetAfter: HourData
  atSunset: HourData
  sunAltitude: number
  sunHourAngle: number
  /** The crescent at that sunset. */
  moonHourAngle: number
  geocentricAltitude: number
  parallax: number
  /** Height of the moon's centre from the place itself, without refraction. */
  altitude: number
  refraction: number
  apparentAltitude: number
  elongation: number
  sunAzimuth: number
  moonAzimuth: number
  /** Hours from sunset until the moon's centre sets. Negative if it sets first. */
  lag: number
}

export interface EphemerisMonth extends Sky {
  year: number
  month: number
  /** Conjunction: the two table hours around it, hourly motions and the result. */
  before: HourData
  after: HourData
  sunMotion: number
  moonMotion: number
  distance: number
  conjunction: number
  age: number
}

export const altitudeOf = (lat: number, dec: number, hourAngle: number) =>
  asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(hourAngle))

/** Azimuth from north through east. */
export const azimuthOf = (lat: number, dec: number, hourAngle: number) =>
  (atan2(-sin(hourAngle), Math.tan(dec * RAD) * cos(lat) - sin(lat) * cos(hourAngle)) + 360) % 360

/** Hour angle at which a body with this declination reaches this altitude. */
const hourAngleAt = (lat: number, dec: number, altitude: number) =>
  acos((sin(altitude) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec)))

/** Refraction in degrees for a true altitude (Saemundsson, as given by Meeus). */
const refractionAt = (h: number) => (h < -1 ? 0 : 1.02 / Math.tan((h + 10.3 / (h + 5.11)) * RAD) / 60)

const solarAltitudeAtSunset = (d: HourData) => -(d.sunRadius + HORIZON_REFRACTION)

function sunsetOn(day: number, place: Spot) {
  let time = day * 24 + 18 - place.longitude / 15
  for (let i = 0; i < 4; i++) {
    const d = interpolate(time)
    const hourAngle = hourAngleAt(place.latitude, d.sunDec, solarAltitudeAtSunset(d))
    time = day * 24 + 12 - d.equationOfTime + (hourAngle - place.longitude) / 15
  }
  return time
}

export function calculateConjunction(year: number, month: number) {
  const mean = MEAN_MUHARRAM_1448 + MEAN_MONTH * ((year - 1448) * 12 + month - 1)
  let hour = Math.floor(mean)
  // Step to the last whole hour at which the moon has not yet passed the sun.
  for (let i = 0; i < 6; i++) {
    const d = hourData(hour)
    const ahead = signed(d.moonLongitude - d.sunLongitude)
    const step = Math.floor(-ahead / 0.51)
    if (Math.abs(ahead) < 1) break
    hour += step
  }
  const behind = (h: number) => signed(hourData(h).sunLongitude - hourData(h).moonLongitude)
  while (behind(hour) < 0) hour--
  while (behind(hour + 1) >= 0) hour++
  const before = hourData(hour)
  const after = hourData(hour + 1)
  const sunMotion = signed(after.sunLongitude - before.sunLongitude)
  const moonMotion = signed(after.moonLongitude - before.moonLongitude)
  const distance = behind(hour)
  const conjunction = hour + distance / (moonMotion - sunMotion)
  return { before, after, sunMotion, moonMotion, distance, conjunction }
}

/** The sky at sunset on an evening, given as a day number. */
export function skyOn<S extends Spot>(evening: number, place: S): Sky<S> {
  const sunset = sunsetOn(evening, place)
  const lat = place.latitude
  const atSunset = interpolate(sunset)
  const sunAltitude = solarAltitudeAtSunset(atSunset)
  const sunHourAngle = hourAngleAt(lat, atSunset.sunDec, sunAltitude)
  const moonHourAngle = signed(atSunset.sunRa - atSunset.moonRa + sunHourAngle)
  const geocentricAltitude = altitudeOf(lat, atSunset.moonDec, moonHourAngle)
  const parallax = atSunset.moonParallax * cos(geocentricAltitude)
  const altitude = geocentricAltitude - parallax
  const refraction = refractionAt(altitude)
  const elongation = acos(
    sin(atSunset.sunDec) * sin(atSunset.moonDec) +
      cos(atSunset.sunDec) * cos(atSunset.moonDec) * cos(atSunset.sunRa - atSunset.moonRa),
  )

  let moonset = sunset
  for (let i = 0; i < 5; i++) {
    const d = interpolate(moonset)
    const sunAngle = (moonset + 12 + d.equationOfTime) * 15 + place.longitude
    const moonAngle = signed(sunAngle + d.sunRa - d.moonRa)
    const setting = hourAngleAt(lat, d.moonDec, d.moonParallax - HORIZON_REFRACTION)
    moonset += (setting - moonAngle) / 14.5
  }

  return {
    place,
    evening,
    sunset,
    sunsetBefore: hourData(Math.floor(sunset)),
    sunsetAfter: hourData(Math.floor(sunset) + 1),
    atSunset,
    sunAltitude,
    sunHourAngle,
    moonHourAngle,
    geocentricAltitude,
    parallax,
    altitude,
    refraction,
    apparentAltitude: altitude + refraction,
    elongation,
    sunAzimuth: azimuthOf(lat, atSunset.sunDec, sunHourAngle),
    moonAzimuth: azimuthOf(lat, atSunset.moonDec, moonHourAngle),
    lag: moonset - sunset,
  }
}

/** Where the moon's centre stands at a time, without refraction. */
export function moonPosition(time: number, place: Place) {
  const d = interpolate(time)
  const hourAngle = (time + 12 + d.equationOfTime) * 15 + place.longitude + d.sunRa - d.moonRa
  const geocentric = altitudeOf(place.latitude, d.moonDec, hourAngle)
  return {
    azimuth: azimuthOf(place.latitude, d.moonDec, hourAngle),
    altitude: geocentric - d.moonParallax * cos(geocentric),
  }
}

export function calculateMonth(year: number, month: number, place: Place): EphemerisMonth {
  const found = calculateConjunction(year, month)
  const { conjunction } = found

  // The evening to look is the first sunset after the conjunction.
  let evening = Math.floor((conjunction + place.zone) / 24)
  let sunset = sunsetOn(evening, place)
  if (sunset < conjunction) sunset = sunsetOn(++evening, place)

  return { ...found, year, month, ...skyOn(evening, place), age: sunset - conjunction }
}

export const meets = (r: Pick<Sky, 'altitude' | 'elongation'>, c: Criteria) =>
  r.altitude >= c.altitude && r.elongation >= c.elongation

export interface EphemerisRow extends EphemerisMonth {
  visible: boolean
  /** Day number (days after 2000-01-01) of the first daytime of the month. */
  start: number
  days?: number
}

/** The 12 months of a year, then Muharram of the next year. */
export function calculateYear(year: number, place: Place, criteria: Criteria): EphemerisRow[] {
  const rows: EphemerisRow[] = Array.from({ length: 13 }, (_, i) => {
    const r = i < 12 ? calculateMonth(year, i + 1, place) : calculateMonth(year + 1, 1, place)
    const visible = meets(r, criteria)
    return { ...r, visible, start: r.evening + (visible ? 1 : 2) }
  })
  for (let i = 0; i < 12; i++) rows[i].days = rows[i + 1].start - rows[i].start
  return rows
}
