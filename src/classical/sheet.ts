import { toAngle, toClock, type MonthResult } from './calc.ts'

export const WEEKDAYS = ['Sabtu', 'Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']

const split = (v: number): [number, number] => [v % 60, Math.floor(v / 60)]

/** Every number shown on sheet TABEL, keyed by its cell. */
export function sheetValues(r: MonthResult) {
  const c: Record<string, number | string> = {}
  const put = (cells: string, values: (number | string)[]) =>
    cells.split(' ').forEach((cell, i) => (c[cell] = values[i]))

  // Table values and totals
  r.rows.forEach((row, i) => {
    const n = i + 5
    put(`D${n} E${n} F${n}`, row.auj ?? toAngle(r.auj))
    put(`G${n} H${n} I${n}`, row.markaz)
    put(`J${n} K${n} L${n}`, row.khassah)
    put(`M${n} N${n} O${n}`, row.alamah)
  })
  put('G8 H8 I8', toAngle(r.markaz))
  put('J8 K8 L8', toAngle(r.khassah))
  put('M8 N8 O8', toClock(r.alamah))

  // The sun's position and the corrected gap
  put('O11 P11', split(r.moonEquation))
  put('O12 P12', split(r.sunEquation))
  put('O13 P13', split(r.gap))
  const share = r.gapShareTenths / 10
  put('O15 P15', split(share))
  put('O16 P16', split(r.sunTotalTenths / 10))
  put('O19 P19 Q19', toAngle(r.meanSun))
  put('O21 P21 Q21', toAngle(r.trueSunTenths / 10))
  c.O23 = r.timeEquation
  c.A24 = r.correctedGap
  const gap = Math.abs(r.correctedGap)
  const [gapMin, gapDeg] = split(gap)
  put('O24 P24', [gapMin, gapDeg])

  // Long multiplication: gap x hour share
  const [s, m, h] = r.hourShare
  put('N25 O25 P25', [s, m, h])
  put('P26 Q26', split(gapDeg * h))
  put('O27 P27', split(gapMin * h))
  put('O28 P28', split(gapDeg * m))
  put('N29 O29', split(gapMin * m))
  put('N30 O30', split(gapDeg * s))
  put('M31 N31', split(gapMin * s))
  const minutes = Math.floor(r.correctionSeconds / 60)
  put('M32 N32', [r.correctionThirds, r.correctionSeconds % 60])
  put('O32 P32 Q32', toClock(minutes))
  put('O36 P36 Q36', toClock(r.correction))
  put('O37 P37 Q37', toClock(r.conjunctionInWeek))

  // The three closing sentences
  const [min, hour, day] = toClock(r.conjunctionInWeek)
  c.P39 = WEEKDAYS[day]
  put('C39 B39', [min, (hour + 6) % 12])
  put('R41 C40', split(r.age))
  c.G40 = WEEKDAYS[(day + 1) % 7]
  put('F41 H41', split(r.height))
  c.D41 = (r.age % 2) * 30

  // Height x 1°05'
  const [hm, hd] = split(r.height)
  put('C28 D28', [hm, hd])
  c.D30 = hd
  c.C31 = hm
  put('C32 D32', split(5 * hd))
  put('B33 C33', split(5 * hm))
  const product = r.height * 65
  put('B34 C34 D34', [product % 60, Math.floor(product / 60) % 60, Math.floor(product / 3600)])
  return c
}
