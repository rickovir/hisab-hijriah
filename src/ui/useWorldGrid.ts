import { useEffect, useState } from 'react'
import { fillGrid, type WorldGrid } from '../ephemeris/world.ts'

const done = new Map<number, WorldGrid>()

/**
 * The map's grid for one evening, or nothing while it is being calculated. The work is cut into
 * short pieces, so a slow phone still answers to touch.
 */
export function useWorldGrid(evening: number, conjunction: number): WorldGrid | undefined {
  const [, redraw] = useState(0)
  useEffect(() => {
    if (done.has(evening)) return
    const rows = fillGrid(evening, conjunction)
    // Messages wait for touches and drawing, without the delay that timers add between pieces.
    const { port1, port2 } = new MessageChannel()
    const work = () => {
      const pause = performance.now() + 20
      while (performance.now() < pause) {
        const step = rows.next()
        if (!step.done) continue
        if (done.size > 12) done.clear()
        done.set(evening, step.value)
        redraw((n) => n + 1)
        return
      }
      port2.postMessage(0)
    }
    port1.onmessage = work
    port2.postMessage(0)
    return () => port1.close()
  }, [evening, conjunction])
  return done.get(evening)
}
