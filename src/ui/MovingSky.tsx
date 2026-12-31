import { useEffect, useState } from 'react'
import type { Sky } from '../ephemeris/calc.ts'
import { ZONES } from '../ephemeris/places.ts'
import { HOME_TEXT } from '../home/text.ts'
import { useT } from '../i18n.ts'
import { HomeSky } from './HomeSky.tsx'
import { useSeen } from './useSeen.ts'

/** Milliseconds from sunset to moonset, then a rest before the drawing returns to sunset. */
const RUN = 9000
const REST = 1500

/** The evening sky in motion: the crescent goes down its calculated path until it sets. */
export function MovingSky({ sky, label }: { sky: Sky; label: string }) {
  const t = useT()
  const h = HOME_TEXT[t.lang]
  const [ref, seen] = useSeen<HTMLDivElement>(0.6)
  const [share, setShare] = useState(0)
  const [playing, setPlaying] = useState(false)
  // It plays once by itself, except for people who ask for less motion.
  const [started, setStarted] = useState(false)
  if (seen && !started) {
    setStarted(true)
    setPlaying(sky.lag > 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  }

  useEffect(() => {
    if (!playing) return
    let frame = 0
    let from: number | undefined
    const step = (now: number) => {
      from ??= now
      const past = now - from
      if (past > RUN + REST) {
        setShare(0)
        setPlaying(false)
        return
      }
      setShare(Math.min(1, past / RUN))
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [playing])

  const minutes = Math.round((sky.sunset + sky.lag * share + sky.place.zone) * 60)
  return (
    <div className="hilal" ref={ref}>
      <HomeSky sky={sky} label={label} share={share} />
      <div className="sky-foot">
        <p>{h.seen(t.placeName(sky.place))}</p>
        {sky.lag > 0 && (
          <>
            <b className="sky-clock">
              {t.time(minutes)} {ZONES[sky.place.zone as keyof typeof ZONES]}
            </b>
            <button
              type="button"
              onClick={() => {
                setShare(0)
                setPlaying(!playing)
              }}
            >
              {playing ? h.stop : h.play}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
