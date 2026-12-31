import { useEffect, useRef, useState } from 'react'

/** Becomes true once, when the element has scrolled into view. */
export function useSeen<E extends Element>(share = 0.4) {
  const ref = useRef<E>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        watcher.disconnect()
      },
      { threshold: share },
    )
    watcher.observe(ref.current)
    return () => watcher.disconnect()
  }, [share])
  return [ref, seen] as const
}
