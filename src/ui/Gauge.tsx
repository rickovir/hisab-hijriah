/** A small bar showing a value against its limit. */
export function Gauge({ value, limit, max }: { value: number; limit: number; max: number }) {
  const x = (n: number) => Math.min(1, Math.max(0, n / max)) * 65
  return (
    <svg viewBox="0 0 65 12" width="65" height="12" aria-hidden="true">
      <rect y="4" width="65" height="4" className="g-track" />
      <rect y="4" width={x(value)} height="4" className="g-fill" />
      <rect x={Math.min(x(limit), 63.5)} width="1.5" height="12" className="g-limit" />
    </svg>
  )
}
