import raw from './tables.json'

/**
 * The classical (hisab taqribi) calculation, ported from cariburujbulan-corrected.xlsx.
 * Angles are whole arc minutes (a sign is 30 degrees, a circle 12 signs) and times are
 * whole minutes counted from sunset, taken as 18:00. Row numbers refer to sheet TABEL.
 */
const tables = raw as unknown as {
  decade: Record<string, number[]>
  year: Record<string, number[]>
  month: Record<string, number[]>
  moon: number[][]
  sun: number[][]
  time: number[][]
  hourShare: Record<string, [number, number, number]>
}

export const MIN_YEAR = 1392
export const MAX_YEAR = 1480
export const DEFAULT_LIMIT = 7

const CIRCLE = 21600
const WEEK = 10080
const DAY = 1440
const MEAN_MONTH = 29.530588861 * DAY
/** Mean new moon of Muharram 1448, in minutes after 2000-01-01 00:00 WIB (Meeus, ch. 49). */
const MEAN_MUHARRAM_1448 = (5.88933 + 29.530588861 * 327) * DAY

const mod = (a: number, n: number) => ((a % n) + n) % n

/** [minutes, degrees, signs] or [minutes, hours, days] */
export type Triple = [number, number, number]
const angle = ([m, d, s]: Triple) => m + 60 * d + 1800 * s
const clock = ([m, h, d]: Triple) => m + 60 * h + DAY * d
export const toAngle = (v: number): Triple => [v % 60, Math.floor(v / 60) % 30, Math.floor(v / 1800)]
export const toClock = (v: number): Triple => [v % 60, Math.floor(v / 60) % 24, Math.floor(v / DAY)]

export interface TableRow {
  auj?: Triple
  markaz: Triple
  khassah: Triple
  alamah: Triple
}

export interface MonthResult {
  year: number
  /** 1 = Muharram ... 12 = Dzulhijjah */
  month: number
  /** The table keys: the last completed year (decade + unit) and month. */
  key: { decade: number; unit: number; month: number }
  rows: [TableRow, TableRow, TableRow]
  auj: number
  markaz: number
  khassah: number
  alamah: number
  moonEquation: number
  sunEquation: number
  gap: number
  /** A twelfth of the gap, in tenths of an arc minute, as the sheet rounds it. */
  gapShareTenths: number
  sunTotalTenths: number
  meanSun: number
  trueSunTenths: number
  timeEquation: number
  /** Signed. A small negative gap means the correction is added, not subtracted. */
  correctedGap: number
  hourShareKey: string
  /** [seconds, minutes, hours] */
  hourShare: [number, number, number]
  /** The correction to the alamah: magnitude in thirds of the sheet and rounded minutes. */
  correctionSeconds: number
  correctionThirds: number
  correction: number
  /** Minutes after Friday 18:00. */
  conjunctionInWeek: number
  /** Conjunction in minutes after 2000-01-01 00:00 WIB. */
  conjunction: number
  /** Minutes from the conjunction to the next sunset. */
  age: number
  /** Crescent height in whole arc minutes: half the age. */
  height: number
  /** Day number (days after 2000-01-01) of the evening to look. */
  evening: number
}

/** The nearest multiple of five degrees, 0-355, from whole degrees. */
const nearestFive = (degrees: number) => mod(Math.floor((degrees + 2) / 5) * 5, 360)

function equation(table: number[][], value: number) {
  const degrees = Math.floor((value + 30) / 60) % 360
  const sign = Math.floor(degrees / 30)
  const row = table[degrees % 30]
  return row[2 * sign] + 60 * row[2 * sign + 1]
}

export function calculateMonth(year: number, month: number): MonthResult {
  const completedYear = month === 1 ? year - 1 : year
  const completedMonth = month === 1 ? 12 : month - 1
  const decade = Math.floor((completedYear - 1) / 10) * 10
  const unit = completedYear - decade
  const d = tables.decade[decade]
  const y = tables.year[unit]
  const m = tables.month[completedMonth]
  if (!d || !y || !m) throw new RangeError(`No table values for ${month}/${year}`)

  const part = (row: number[], at: number) => row.slice(at, at + 3) as Triple
  const full = (row: number[]): TableRow => ({
    auj: part(row, 0),
    markaz: part(row, 3),
    khassah: part(row, 6),
    alamah: part(row, 9),
  })
  const rows: MonthResult['rows'] = [
    full(d),
    full(y),
    { markaz: part(m, 0), khassah: part(m, 3), alamah: part(m, 6) },
  ]
  const auj = (angle(rows[0].auj!) + angle(rows[1].auj!)) % CIRCLE
  const markaz = rows.reduce((t, r) => t + angle(r.markaz), 0) % CIRCLE
  const khassah = rows.reduce((t, r) => t + angle(r.khassah), 0) % CIRCLE
  const alamah = rows.reduce((t, r) => t + clock(r.alamah), 0) % WEEK

  const moonEquation = equation(tables.moon, khassah)
  const sunEquation = equation(tables.sun, markaz)
  const gap = moonEquation + sunEquation

  const over = gap % 60
  const gapShareTenths =
    Math.floor(gap / 60) * 50 +
    (over % 12 > 6 ? Math.floor((over * 10) / 12) : Math.floor(over / 12) * 10)
  const sunTotalTenths = sunEquation * 10 + gapShareTenths
  const meanSun = (markaz + auj) % CIRCLE
  const trueSunTenths = mod(meanSun * 10 - sunTotalTenths, CIRCLE * 10)

  const sunDegrees = nearestFive(Math.floor(trueSunTenths / 600))
  const timeEquation = tables.time[(sunDegrees % 30) / 5][Math.floor(sunDegrees / 30)]
  const correctedGap = gap - timeEquation

  const moonDegrees = nearestFive(Math.floor(khassah / 60))
  // Table 7 has a single row for the whole first sign.
  const hourShareKey =
    moonDegrees < 30 ? '0-0' : `${moonDegrees % 30}-${Math.floor(moonDegrees / 30)}`
  const hourShare = tables.hourShare[hourShareKey]
  const [s, min, h] = hourShare
  const thirds = Math.abs(correctedGap) * (h * 3600 + min * 60 + s)
  const correctionSeconds = Math.floor(thirds / 60)
  const correctionThirds = thirds % 60
  const correction = Math.floor((correctionSeconds + 30) / 60)

  const conjunctionInWeek = mod(alamah - Math.sign(correctedGap) * correction, WEEK)

  // The tables only give a time within the week. The mean new moon picks the week.
  // 2000-01-01 was a Saturday, and the week here starts the evening before it.
  const mean = MEAN_MUHARRAM_1448 + MEAN_MONTH * ((year - 1448) * 12 + month - 1)
  const inWeek = conjunctionInWeek - 360
  const conjunction = inWeek + WEEK * Math.round((mean - inWeek) / WEEK)
  const age = DAY - (conjunctionInWeek % DAY)

  return {
    year,
    month,
    key: { decade, unit, month: completedMonth },
    rows,
    auj,
    markaz,
    khassah,
    alamah,
    moonEquation,
    sunEquation,
    gap,
    gapShareTenths,
    sunTotalTenths,
    meanSun,
    trueSunTenths,
    timeEquation,
    correctedGap,
    hourShareKey,
    hourShare,
    correctionSeconds,
    correctionThirds,
    correction,
    conjunctionInWeek,
    conjunction,
    age,
    height: Math.floor(age / 2),
    evening: Math.floor((conjunction + 360) / DAY),
  }
}

/** The value the sheet compares with the limit: height x 1°05', in degrees. */
export const visibility = (r: MonthResult) => (r.height * 65) / 3600
export const isVisible = (r: MonthResult, limit: number) => r.height * 65 >= limit * 3600 - 1e-6

export interface YearRow extends MonthResult {
  visible: boolean
  /** Day numbers of the first daytime of the month. */
  startByLimit: number
  startIfAccepted: number
  /** Missing on the last row, which is Muharram of the next year. */
  daysByLimit?: number
  daysIfAccepted?: number
}

/** The 12 months of a year, then Muharram of the next year. */
export function calculateYear(year: number, limit: number): YearRow[] {
  const rows: YearRow[] = Array.from({ length: 13 }, (_, i) => {
    const r = i < 12 ? calculateMonth(year, i + 1) : calculateMonth(year + 1, 1)
    const visible = isVisible(r, limit)
    return {
      ...r,
      visible,
      startIfAccepted: r.evening + 1,
      startByLimit: r.evening + (visible ? 1 : 2),
    }
  })
  for (let i = 0; i < 12; i++) {
    rows[i].daysByLimit = rows[i + 1].startByLimit - rows[i].startByLimit
    rows[i].daysIfAccepted = rows[i + 1].startIfAccepted - rows[i].startIfAccepted
  }
  return rows
}
