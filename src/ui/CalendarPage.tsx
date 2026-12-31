import {
  EVENTS,
  eventOn,
  monthsOf,
  moonAt,
  pasaran,
  placeOf,
  today,
  weekdayIndex,
  type CalendarMonth,
} from '../calendar.ts'
import { arabicDigits, arabicMonth, useT } from '../i18n.ts'
import { toHash, type Route } from '../route.ts'
import { Moon } from './Moon.tsx'
import { PrintButton } from './PrintButton.tsx'

const gregorian = (day: number) => new Date(Date.UTC(2000, 0, 1 + day))

/** Weeks of seven, Sunday first, with nothing in the places outside the month. */
function weeksOf(m: CalendarMonth) {
  const lead = weekdayIndex(m.start)
  const weeks = Math.ceil((lead + m.days) / 7)
  return Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, i) => {
      const date = w * 7 + i - lead + 1
      return date >= 1 && date <= m.days ? { date, day: m.start + date - 1 } : undefined
    }),
  )
}

const dayClass = (i: number) => (i === 0 ? 'sun' : i === 5 ? 'fri' : undefined)

export function CalendarPage({ route, title }: { route: Route; title: string }) {
  const t = useT()
  const months = monthsOf(route)
  const zone = route.method === 'ephemeris' ? placeOf(route).zone : 7
  const basis =
    route.method === 'classical'
      ? `${t.methodName.classical} · ${t.limit} ${t.number(route.limit)}`
      : `${t.methodName.ephemeris} · ${t.placeName(placeOf(route))} · ${t.minAltitude} ${t.number(route.altitude)} · ${t.minElongation} ${t.number(route.elongation)}`
  return (
    <>
      <div className="page-head no-print">
        <h1>{title}</h1>
        <div className="actions">
          <nav className="segmented" aria-label={t.format}>
            {(['calendar', 'wall'] as const).map((page) => (
              <a
                key={page}
                href={toHash({ ...route, page })}
                aria-current={route.page === page ? 'page' : undefined}
              >
                {page === 'wall' ? t.wall : t.poster}
              </a>
            ))}
          </nav>
          <PrintButton />
        </div>
      </div>
      {route.page === 'wall' ? (
        <Wall months={months} zone={zone} basis={basis} />
      ) : (
        <Poster months={months} route={route} basis={basis} />
      )}
    </>
  )
}

function Poster({ months, route, basis }: { months: CalendarMonth[]; route: Route; basis: string }) {
  const t = useT()
  const now = today()
  const last = months[11]
  return (
    <article className="poster">
      <header className="poster-head">
        <div>
          <h2>{t.hijri(t.hijriDigits(months[0].year))}</h2>
          <p>
            {t.monthYear(months[0].start)} – {t.monthYear(last.start + last.days - 1)}
          </p>
        </div>
        {t.lang !== 'ar' && (
          <p className="poster-arabic ar" lang="ar" dir="rtl">
            {arabicDigits(months[0].year)} هـ
          </p>
        )}
      </header>
      <div className="poster-months">
        {months.map((m) => (
          <section key={m.month}>
            <h3>
              <a href={toHash({ ...route, page: m.month })}>{t.monthName(m.month)}</a>
              {t.lang !== 'ar' && (
                <span className="ar" lang="ar" dir="rtl">
                  {arabicMonth(m.month)}
                </span>
              )}
            </h3>
            <p className="span">
              {t.dayMonth(m.start)} – {t.dayMonth(m.start + m.days - 1)}
            </p>
            <table>
              <thead>
                <tr>
                  {t.shortDays.map((d, i) => (
                    <th key={i} className={dayClass(i)}>
                      {d}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weeksOf(m).map((week, w) => (
                  <tr key={w}>
                    {week.map((cell, i) => {
                      if (!cell) return <td key={i} />
                      const event = eventOn(m.month, cell.date)
                      const g = gregorian(cell.day)
                      return (
                        <td
                          key={i}
                          className={[dayClass(i), event && 'event', cell.day === now && 'now']
                            .filter(Boolean)
                            .join(' ')}
                          title={`${event ? `${t.events[event.key]}${t.comma}` : ''}${t.fullDate(cell.day)}`}
                        >
                          <b>{t.hijriDigits(cell.date)}</b>
                          <small>
                            {g.getUTCDate() === 1 ? `1/${g.getUTCMonth() + 1}` : g.getUTCDate()}
                          </small>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
      <section className="events">
        <h3>{t.importantDays}</h3>
        <ul>
          {EVENTS.map((e) => {
            const first = months[e.month - 1].start + e.from - 1
            const range = e.to > e.from
            return (
              <li key={e.key}>
                <b>{t.events[e.key]}</b>
                <span>
                  {t.hijriDigits(e.from)}
                  {range && `–${t.hijriDigits(e.to)}`} {t.monthName(e.month)}
                </span>
                <span>
                  {range
                    ? `${t.dayMonth(first)} – ${t.date(first + e.to - e.from)}`
                    : t.fullDate(first)}
                </span>
              </li>
            )
          })}
        </ul>
      </section>
      <footer className="calendar-note">
        <p>{basis}</p>
        <p>{t.calendarNote}</p>
      </footer>
    </article>
  )
}

function Wall({ months, zone, basis }: { months: CalendarMonth[]; zone: number; basis: string }) {
  const t = useT()
  const now = today()
  return months.map((m) => (
    <article className="wall" key={m.month}>
      <header className="wall-head">
        <h2>
          {t.monthName(m.month)} {t.hijri(t.hijriDigits(m.year))}
        </h2>
        <p>
          {t.date(m.start)} – {t.date(m.start + m.days - 1)}
        </p>
        {t.lang !== 'ar' && (
          <span className="ar" lang="ar" dir="rtl">
            {arabicMonth(m.month)}
          </span>
        )}
      </header>
      <table>
        <thead>
          <tr>
            {t.shortDays.map((short, i) => (
              <th key={i} className={dayClass(i)}>
                {/* Day 1 of the count was a Sunday. */}
                <span className="long">{t.weekday(i + 1)}</span>
                <span className="short">{short}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeksOf(m).map((week, w) => (
            <tr key={w}>
              {week.map((cell, i) => {
                if (!cell) return <td key={i} className="outside" />
                const event = eventOn(m.month, cell.date)
                return (
                  <td
                    key={i}
                    className={[dayClass(i), event && 'event', cell.day === now && 'now']
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <div className="cell">
                      <b>{t.hijriDigits(cell.date)}</b>
                      <Moon {...moonAt(cell.day, zone)} />
                      {event && <em>{t.events[event.key]}</em>}
                      <small>
                        <span>{t.dayMonth(cell.day)}</span>
                        <span className="market">{t.marketDay(pasaran(cell.day))}</span>
                      </small>
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="wall-events">
        {EVENTS.filter((e) => e.month === m.month).map((e) => (
          <li key={e.key}>
            <b>
              {t.hijriDigits(e.from)}
              {e.to > e.from && `–${t.hijriDigits(e.to)}`}
            </b>{' '}
            {t.events[e.key]}
          </li>
        ))}
      </ul>
      <footer className="calendar-note">
        <p>
          {basis}. {t.moonNote}
        </p>
        <p>{t.calendarNote}</p>
      </footer>
    </article>
  ))
}
