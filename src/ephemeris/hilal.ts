import { moonPosition, type Sky } from './calc.ts'
import { signed } from './positions.ts'

const RAD = Math.PI / 180

/** What someone looking west that evening needs to know. Angles in degrees, times in hours UT. */
export function hilalView(sky: Sky) {
  const { sunset, lag, place, sunAzimuth, sunAltitude, moonAzimuth, altitude } = sky
  /** The moon is still above the horizon when the sun has set. */
  const up = lag > 0
  // Yallop's rule for the best moment: 4/9 of the way from sunset to moonset.
  const best = sunset + (lag * 4) / 9
  const moonset = sunset + lag
  const path = up
    ? Array.from({ length: 9 }, (_, i) => moonPosition(sunset + (lag * i) / 8, place))
    : []

  // Direction from the moon to the sun, which the bright edge faces: 0 is right, 90 is down.
  const across = signed(sunAzimuth - moonAzimuth) * RAD
  const x = Math.cos(sunAltitude * RAD) * Math.sin(across)
  const y =
    Math.sin(sunAltitude * RAD) * Math.cos(altitude * RAD) -
    Math.cos(sunAltitude * RAD) * Math.sin(altitude * RAD) * Math.cos(across)

  return {
    up,
    best,
    bestPosition: moonPosition(best, place),
    moonset,
    path,
    /** Positive is right of due west, which is north. */
    fromWest: signed(moonAzimuth - 270),
    /** Positive is right of the sun, and higher than the sun. */
    besideSun: signed(moonAzimuth - sunAzimuth),
    aboveSun: altitude - sunAltitude,
    tilt: Math.atan2(-y, x) / RAD,
    lit: sky.atSunset.illumination,
  }
}
