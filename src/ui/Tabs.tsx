import { useEffect, useRef } from 'react'
import { hijriDate, today } from '../calendar.ts'
import { useT } from '../i18n.ts'
import { toHash, type Route } from '../route.ts'

export function Tabs({ route }: { route: Route }) {
  const t = useT()
  const { page } = route
  const now = hijriDate(route, today())
  const month = now?.year === route.year ? now.month : 1
  const current = !page ? 'report' : page === 'calendar' || page === 'wall' ? 'calendar' : 'working'
  const tabs = [
    ['report', undefined],
    ['calendar', 'calendar'],
    ['working', month],
  ] as const
  return (
    <nav className="tabs no-print" aria-label={t.pages}>
      {tabs.map(([name, target]) => (
        <a
          key={name}
          href={toHash({ ...route, page: target })}
          aria-current={name === current ? 'page' : undefined}
        >
          {t[name]}
        </a>
      ))}
    </nav>
  )
}

/** Jumps between the months' working. */
export function MonthNav({ route }: { route: Route }) {
  const t = useT()
  const nav = useRef<HTMLElement>(null)
  // On a phone the list scrolls sideways, so bring the chosen month to the middle.
  useEffect(() => {
    const box = nav.current
    const chosen = box?.querySelector('[aria-current]')
    if (!box || !chosen) return
    const a = box.getBoundingClientRect()
    const b = chosen.getBoundingClientRect()
    box.scrollLeft += b.left + b.width / 2 - (a.left + a.width / 2)
  }, [route.page, t.lang])
  const item = (page: number | 'all', label: string) => (
    <a
      key={page}
      href={toHash({ ...route, page })}
      aria-current={page === route.page ? 'page' : undefined}
    >
      {label}
    </a>
  )
  return (
    <nav ref={nav} className="months no-print" aria-label={t.month}>
      {Array.from({ length: 12 }, (_, i) => item(i + 1, t.monthName(i + 1)))}
      {item(13, `${t.monthName(1)} ${route.year + 1}`)}
      {item('all', t.allMonths)}
    </nav>
  )
}
