export function reduction(before: number, after: number) {
  if (before <= 0 || after < 0 || !Number.isFinite(before + after))
    throw new RangeError('Expected a positive baseline and a nonnegative result')
  return Math.round((1 - after / before) * 100)
}
export function displayMetric(value: number, metric: { digits: number; unit: string }) {
  return value.toFixed(metric.digits) + metric.unit
}
