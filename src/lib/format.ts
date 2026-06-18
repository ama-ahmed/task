/** Format a number as USD, e.g. 27.98 -> "$27.98". */
export function money(n: number): string {
  return `$${n.toFixed(2)}`
}

/** Round to cents, avoiding floating-point drift in running totals. */
export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100
}
