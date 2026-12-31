import type { Sky } from '../ephemeris/calc.ts'
import { hilalView } from '../ephemeris/hilal.ts'
import { ZONES } from '../ephemeris/places.ts'
import { useT } from '../i18n.ts'

/** Units per degree, the same across and up, so angles look right. */
const SCALE = 22
const WIDTH = 680
/** Smallest distance between two labels, enough for the larger text on a phone. */
const LABEL_GAP = 26

export function Crescent({ x, y, r, lit, tilt, thin }: { x: number; y: number; r: number; lit: number; tilt: number; thin: number }) {
  // A real young crescent is too thin to print, so it never gets thinner than `thin`.
  const inner = r - Math.max(thin, 2 * r * lit)
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
      <circle r={r} className="moon-dark" />
      <path className="moon-lit" d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${inner} ${r} 0 0 0 0 ${-r}Z`} />
    </g>
  )
}

/** Where the sun and the crescent stand, seen from above with north at the top. */
export function Compass({ sky, label }: { sky: Sky; label: string }) {
  const h = useT().hilal
  const at = (azimuth: number, r: number) =>
    [100 + r * Math.sin((azimuth * Math.PI) / 180), 100 - r * Math.cos((azimuth * Math.PI) / 180)] as const
  const [sunX, sunY] = at(sky.sunAzimuth, 70)
  const [moonX, moonY] = at(sky.moonAzimuth, 58)
  const { up } = hilalView(sky)
  return (
    <svg viewBox="0 0 200 200" direction="ltr" role="img" aria-label={label}>
      <circle className="ring" cx="100" cy="100" r="74" />
      <text x="100" y="17" textAnchor="middle">{h.north}</text>
      <text x="188" y="105" textAnchor="middle">{h.east}</text>
      <text x="100" y="194" textAnchor="middle">{h.south}</text>
      <text x="12" y="105" textAnchor="middle">{h.west}</text>
      <line className="to-sun" x1="100" y1="100" x2={sunX} y2={sunY} />
      <circle className="sun-disc" cx={sunX} cy={sunY} r="6" />
      {up && (
        <g className="needle">
          <line className="to-moon" x1="100" y1="100" x2={moonX} y2={moonY} />
          <path
            className="head"
            d="M14 0L-2 -7V7Z"
            transform={`translate(${moonX} ${moonY}) rotate(${sky.moonAzimuth - 90})`}
          />
        </g>
      )}
      <circle className="head" cx="100" cy="100" r="4" />
    </svg>
  )
}

interface Props {
  sky: Sky
  month: { year: number; month: number }
  start: number
  /** The smallest height that counts, drawn as a line. */
  limit?: number
  /** The positions come from Ephemeris although the page is Classical. */
  borrowed?: boolean
}

/** Direction, position and shape of the crescent on the evening to look. */
export function Hilal({ sky, month, start, limit, borrowed }: Props) {
  const t = useT()
  const h = t.hilal
  const v = hilalView(sky)
  const zone = sky.place.zone
  const deg = (n: number, digits = 1) =>
    `\u2066${n < -0.05 ? '−' : ''}${t.number(Math.abs(n), digits)}°\u2069`
  const clock = (time: number) => t.time(Math.round((time + zone) * 60))

  // The scene
  const middle = sky.sunAzimuth + v.besideSun / 2
  const top = Math.max(8, sky.altitude + 1.5, (limit ?? 0) + 1)
  const bottom = Math.min(-2.2, sky.altitude - 1.3)
  const horizon = top * SCALE
  const ground = (top - bottom) * SCALE
  const X = (azimuth: number) => WIDTH / 2 + (azimuth - middle) * SCALE
  const Y = (altitude: number) => horizon - altitude * SCALE
  const right = v.besideSun >= 0
  const ticks = Array.from({ length: 7 }, (_, i) => (Math.round(middle / 5) + i - 3) * 5).filter(
    (a) => Math.min(X(a), WIDTH - X(a)) > (a === 270 ? 62 : 30),
  )

  // Labels stand on the side away from the sun, pushed up where the moon is low.
  const points = [
    { text: v.up ? h.moon : h.moonDown, azimuth: sky.moonAzimuth, altitude: sky.altitude, gap: 14 },
    ...(v.up
      ? [
          { text: `${h.best}${t.comma}${clock(v.best)}`, ...v.bestPosition, gap: 6 },
          { text: `${h.moonset}${t.comma}${clock(v.moonset)}`, ...v.path[8], gap: 4 },
        ]
      : []),
  ]
  const side = right ? 1 : -1
  const edge = X(sky.moonAzimuth) + side * 34
  const heights = points.map((p) => Y(p.altitude))
  for (let i = heights.length - 2; i >= 0; i--)
    heights[i] = Math.min(heights[i], heights[i + 1] - LABEL_GAP)
  const labels = points.map((p, i) => ({ ...p, y: heights[i] }))

  const say = !v.up ? h.set : Math.abs(v.fromWest) < 0.5 ? h.faceWest : h.face(deg(Math.abs(v.fromWest)), v.fromWest > 0)
  const facts = [
    [`${h.sunsetTime} (${ZONES[zone]})`, clock(sky.sunset)],
    ...(v.up
      ? [
          [h.best, clock(v.best)],
          [h.moonset, clock(v.moonset)],
        ]
      : []),
    [h.azimuth, deg(sky.moonAzimuth)],
    [h.height, deg(sky.altitude)],
    [h.fromSun, `${h.side(deg(Math.abs(v.besideSun)), right)}${t.comma}${h.level(deg(Math.abs(v.aboveSun)), v.aboveSun > 0)}`],
    [h.lit, `${t.number(v.lit * 100, 2)}%`],
  ]

  return (
    <article className="sheet hilal">
      <header className="sheet-head">
        <h2>
          {t.monthName(month.month)} {t.hijri(month.year)}
        </h2>
        <p>
          {t.startsOn}: {t.fullDate(start)}
        </p>
      </header>
      <p className="hilal-from">{h.from(t.fullDate(sky.evening), t.placeName(sky.place))}</p>
      <p className="hilal-say">{say}</p>
      <p className={borrowed ? 'hilal-source' : 'data-label'}>{borrowed ? h.source : t.calculated}</p>

      <h3>{h.horizon}</h3>
      <svg className="scene" viewBox={`0 0 ${WIDTH} ${ground + 32}`} direction="ltr" role="img" aria-label={`${h.horizon}. ${say}`}>
        <rect className="sky" width={WIDTH} height={horizon} />
        <rect className="dusk" y={horizon - 34} width={WIDTH} height="34" />
        <rect className="ground" y={horizon} width={WIDTH} height={ground - horizon} />
        {limit !== undefined && limit > 0 && (
          <>
            {/* It stops at the moon, so it never crosses the labels. */}
            <line
              className="limit"
              x1={right ? 0 : WIDTH}
              x2={X(sky.moonAzimuth) + side * 22}
              y1={Y(limit)}
              y2={Y(limit)}
            />
            <text
              className="in-sky limit-text"
              x={right ? 12 : WIDTH - 12}
              y={Y(limit) - 8}
              textAnchor={right ? 'start' : 'end'}
            >
              {h.limit(deg(limit))}
            </text>
          </>
        )}
        {ticks.map((a) => (
          <g key={a}>
            <line className="tick" x1={X(a)} x2={X(a)} y1={ground} y2={ground + 6} />
            <text x={X(a)} y={ground + 25} textAnchor="middle">
              {a === 270 ? `270° ${h.westTick}` : `${(a + 360) % 360}°`}
            </text>
          </g>
        ))}
        <circle className="sun-disc" cx={X(sky.sunAzimuth)} cy={Y(sky.sunAltitude)} r="11" />
        <text
          className="in-sky"
          x={X(sky.sunAzimuth) - side * 18}
          y={Y(sky.sunAltitude) + 5}
          textAnchor={right ? 'end' : 'start'}
        >
          {h.sun}
          {t.comma}
          {clock(sky.sunset)}
        </text>
        {v.up && (
          <>
            <polyline className="path" points={v.path.map((p) => `${X(p.azimuth)},${Y(p.altitude)}`).join(' ')} />
            <circle className="best-dot" cx={X(v.bestPosition.azimuth)} cy={Y(v.bestPosition.altitude)} r="4" />
          </>
        )}
        {labels.map((p) => (
          <g key={p.text}>
            <line
              className="leader"
              x1={X(p.azimuth) + side * p.gap}
              y1={Y(p.altitude)}
              x2={edge - side * 5}
              y2={p.y}
            />
            <text className="in-sky" x={edge} y={p.y + 5} textAnchor={right ? 'start' : 'end'}>
              {p.text}
            </text>
          </g>
        ))}
        <Crescent x={X(sky.moonAzimuth)} y={Y(sky.altitude)} r={11} lit={v.lit} tilt={v.tilt} thin={3} />
      </svg>

      <div className={v.up ? 'hilal-more' : 'hilal-more no-shape'}>
        <section>
          <h3>{h.compass}</h3>
          <Compass sky={sky} label={say} />
        </section>
        {v.up && (
          <section>
            <h3>{h.shape}</h3>
            <svg viewBox="0 0 200 200" role="img" aria-label={h.shape}>
              <rect className="sky" x="10" y="10" width="180" height="180" rx="8" />
              <Crescent x={100} y={100} r={66} lit={v.lit} tilt={v.tilt} thin={4} />
            </svg>
          </section>
        )}
        <dl>
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="hilal-notes">
        <p>{h.scale}</p>
        {v.up && <p>{h.bestNote}</p>}
      </div>
    </article>
  )
}
