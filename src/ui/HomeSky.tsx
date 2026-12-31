import { useId } from 'react'
import { MABIMS, type Sky } from '../ephemeris/calc.ts'
import { hilalView } from '../ephemeris/hilal.ts'
import { useT } from '../i18n.ts'
import { Crescent } from './Hilal.tsx'

const WIDTH = 480
const HEIGHT = 270

interface Props {
  sky: Sky
  label: string
  plain?: boolean
  /** How far the evening has gone: 0 is sunset, 1 is moonset. */
  share?: number
}

/** The western sky for the landing page: the calculated position and the height limit. */
export function HomeSky({ sky, label, plain, share = 0 }: Props) {
  const t = useT()
  const glow = useId()
  const v = hilalView(sky)
  const top = Math.max(8, sky.altitude + 2)
  const bottom = Math.min(-2.2, sky.altitude - 1.3)
  // Units per degree, the same across and up, so angles look right.
  const scale = HEIGHT / (top - bottom)
  const middle = sky.sunAzimuth + v.besideSun / 2
  const X = (azimuth: number) => WIDTH / 2 + (azimuth - middle) * scale
  const Y = (altitude: number) => (top - altitude) * scale
  const deg = (n: number) => `\u2066${t.number(n)}°\u2069`
  // The drawing runs left to right in every language, but an Arabic label does not.
  const words = (s: string) => (t.dir === 'rtl' ? `\u2067${s}\u2069` : s)
  // Between the calculated points of the path the moon moves in a straight line.
  const place = share * (v.path.length - 1)
  const [a, b] = [v.path[Math.floor(place)], v.path[Math.ceil(place)]]
  const between = (p: number, q: number) => p + (q - p) * (place % 1)
  const moon =
    share > 0 && a && b
      ? { azimuth: between(a.azimuth, b.azimuth), altitude: between(a.altitude, b.altitude) }
      : { azimuth: sky.moonAzimuth, altitude: sky.altitude }
  const [x, y] = [X(moon.azimuth), Y(moon.altitude)]
  // The labels stand on the side away from the sun.
  const side = v.besideSun >= 0 ? 1 : -1
  return (
    <svg className="home-sky" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} direction="ltr" role="img" aria-label={label}>
      <defs>
        <linearGradient id={glow} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5a3c" stopOpacity="0" />
          <stop offset="1" stopColor="#c0764a" />
        </linearGradient>
      </defs>
      <rect className="sky" width={WIDTH} height={Y(0)} />
      <rect y={Y(4)} width={WIDTH} height={Y(0) - Y(4)} fill={`url(#${glow})`} opacity={1 - share * 0.75} />
      <rect className="ground" y={Y(0)} width={WIDTH} height={HEIGHT - Y(0)} />
      <circle className="sun-disc" cx={X(sky.sunAzimuth)} cy={Y(sky.sunAltitude)} r="13" opacity={Math.max(0, 1 - share * 4)} />
      <line className="limit" x1="0" x2={WIDTH} y1={Y(MABIMS.altitude)} y2={Y(MABIMS.altitude)} />
      {!plain && (
        <text className="in-sky limit-text" x={side > 0 ? 14 : WIDTH - 14} y={Y(MABIMS.altitude) - 9} textAnchor={side > 0 ? 'start' : 'end'}>
          {words(t.hilal.limit(deg(MABIMS.altitude)))}
        </text>
      )}
      {v.up && <polyline className="path" points={v.path.map((p) => `${X(p.azimuth)},${Y(p.altitude)}`).join(' ')} />}
      <g className={v.up ? undefined : 'below'}>
        <Crescent x={x} y={y} r={13} lit={v.lit} tilt={v.tilt} thin={3.5} />
      </g>
      {!plain && (
        <text className="in-sky" x={x + side * 24} y={y + 6} textAnchor={side > 0 ? 'start' : 'end'}>
          {words(`${v.up ? t.hilal.moon : t.hilal.moonDown}${t.comma}${deg(Math.abs(moon.altitude) < 0.05 ? 0 : moon.altitude).replace('-', '−')}`)}
        </text>
      )}
    </svg>
  )
}
