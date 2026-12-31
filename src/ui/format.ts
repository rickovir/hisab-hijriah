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
