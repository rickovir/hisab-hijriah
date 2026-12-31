/** The moon's shape: `lit` is the bright part, 0 to 1. A growing moon is bright on the right. */
export function Moon({ lit, waxing }: { lit: number; waxing: boolean }) {
  const rx = (Math.abs(1 - 2 * lit) * 10).toFixed(2)
  return (
    <svg className="moon" viewBox="-11 -11 22 22" aria-hidden="true">
      <circle r="10" className="moon-dark" />
      <path
        className="moon-lit"
        transform={waxing ? undefined : 'scale(-1 1)'}
        d={`M0 -10A10 10 0 0 1 0 10A${rx} 10 0 0 ${lit < 0.5 ? 0 : 1} 0 -10Z`}
      />
    </svg>
  )
}
