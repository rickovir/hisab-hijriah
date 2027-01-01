import { expect, it } from 'vitest'
import { roundedBeside } from './format.ts'

it('never rounds a height across the limit', () => {
  const show = (value: number) =>
    roundedBeside(value, 3, (n, digits) => n.toFixed(digits)).replace(/[\u2066\u2069]/g, '')
  expect(show(3.82)).toBe('3.8°')
  expect(show(2.927)).toBe('2.9°')
  expect(show(2.97)).toBe('2.97°')
  expect(show(2.9996)).toBe('2.9996°')
  expect(show(-1.42)).toBe('−1.4°')
  expect(show(-0.02)).toBe('0.0°')
})
