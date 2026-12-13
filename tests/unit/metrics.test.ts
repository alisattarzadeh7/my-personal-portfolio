import { it, expect } from 'vitest'
import { displayMetric, reduction } from '../../src/lib/metrics'
import { vitals } from '../../src/config/profile'
it('reports relative changes rounded only after division', () => {
  expect(reduction(4.6, 1.5)).toBe(67)
  expect(reduction(822, 180)).toBe(78)
  expect(reduction(100, 111)).toBe(-11)
})
it('retains the precision of zero layout shift', () => {
  expect(displayMetric(0, vitals[2])).toBe('0.00')
  expect(displayMetric(1.5, vitals[0])).toBe('1.5s')
})
it('rejects invalid measurements instead of showing an infinite or fabricated improvement', () => {
  for (const value of [0, NaN, -1, Infinity]) expect(() => reduction(value, 1)).toThrow(RangeError)
})
