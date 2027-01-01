import { useEffect, useRef } from 'react'
import { hijriDate, today } from '../calendar.ts'
import { useT } from '../i18n.ts'
import { toHash, type Route } from '../route.ts'

/** Chooses between the two maps of the page with every city. */
export function AreaSwitch({ route }: { route: Route }) {
  const t = useT()
  return (
    <nav className="segmented" aria-label={t.world.area}>
      {[false, true].map((world) => (
        <a
          key={String(world)}
          href={toHash({ ...route, world, evening: undefined })}
          aria-current={world === Boolean(route.world) ? 'page' : undefined}
        >
          {world ? t.world.world : t.world.indonesia}
        </a>
      ))}
    </nav>
  )
}

export function Tabs({ route }: { route: Route }) {
  const t = useT()
  const { page, cities } = route
  const now = hijriDate(route, today())
  const month = now?.year === route.year ? now.month : 1
  const open = typeof page === 'number' ? page : month
  const current = !page ? 'report' : page === 'calendar' || page === 'wall' ? 'calendar' : cities ? 'cities' : 'working'
  const tabs = [
    { name: 'report', label: t.report, page: undefined },
    { name: 'calendar', label: t.calendar, page: 'calendar' },
    { name: 'working', label: t.working, page: cities ? open : month },
    // The classical tables give no positions per city.
    ...(route.method === 'ephemeris'
      ? [{ name: 'cities', label: t.cities.tab, page: open, cities: true, world: false } as const]
      : []),
  ] as const
  return (
    <nav className="tabs no-print" aria-label={t.pages}>
      {tabs.map(({ name, label, ...target }) => (
        <a
          key={name}
          href={toHash({ ...route, cities: false, ...target })}
          aria-current={name === current ? 'page' : undefined}
        >
          {label}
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
      href={toHash({ ...route, page, evening: undefined })}
      aria-current={page === route.page ? 'page' : undefined}
    >
      {label}
    </a>
  )
  return (
    <nav ref={nav} className="months no-print" aria-label={t.month}>
      {Array.from({ length: 12 }, (_, i) => item(i + 1, t.monthName(i + 1)))}
      {item(13, `${t.monthName(1)} ${route.year + 1}`)}
      {!route.cities && item('all', t.allMonths)}
    </nav>
  )
}
