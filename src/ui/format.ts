/** Keeps signs, digits and marks in left-to-right order inside Arabic text. */
const ltr = (text: string) => `\u2066${text}\u2069`

const pad = (n: number) => String(n).padStart(2, '0')

/** Arc minutes as degrees and minutes, for example 4°14′. */
export const degrees = (minutes: number) => ltr(`${Math.floor(minutes / 60)}°${pad(minutes % 60)}′`)

/** Decimal degrees as degrees, minutes and seconds, for example −0°50′36″. */
export function dms(value: number) {
  const s = Math.round(Math.abs(value) * 3600)
  const sign = value < 0 && s > 0 ? '−' : ''
  return ltr(`${sign}${Math.floor(s / 3600)}°${pad(Math.floor(s / 60) % 60)}′${pad(s % 60)}″`)
}

/** A signed value with a fixed number of decimals, for example −0.284. */
export function signedNumber(value: number, digits: number, number: (n: number, digits: number) => string) {
  const size = Math.abs(Number(value.toFixed(digits)))
  return ltr(`${value < 0 && size > 0 ? '−' : ''}${number(size, digits)}`)
}

/**
 * Degrees with one decimal, or more when rounding would move the value across the limit:
 * 2.97 beside a limit of 3 stays 2.97, not 3.0.
 */
export function roundedBeside(value: number, limit: number, number: (n: number, digits: number) => string) {
  let digits = 1
  while (digits < 4 && Number(value.toFixed(digits)) >= limit !== value >= limit) digits++
  const size = Math.abs(Number(value.toFixed(digits)))
  return ltr(`${value < 0 && size > 0 ? '−' : ''}${number(size, digits)}°`)
}
