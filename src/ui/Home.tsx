import { useMemo, type CSSProperties, type ReactNode } from 'react'
import { moonAt, today } from '../calendar.ts'
import { DEFAULT_LIMIT } from '../classical/calc.ts'
import { MABIMS } from '../ephemeris/calc.ts'
import crescentSmall from '../home/photos/crescent-900.webp'
import crescentLarge from '../home/photos/crescent-1920.webp'
import mosqueSmall from '../home/photos/mosque-800.webp'
import mosqueLarge from '../home/photos/mosque-1600.webp'
import { CALCULATION, GENERAL, OCCASIONS, type Dalil } from '../home/dalil.ts'
import { classicalHeightLimit, EXAMPLE, exampleHeights, SOURCES } from '../home/methods.ts'
import { landingYear } from '../home/next.ts'
import { HOME_TEXT } from '../home/text.ts'
import { useT } from '../i18n.ts'
import { LIMITS, toHash, YEARS, type Route } from '../route.ts'
import { Gauge } from './Gauge.tsx'
import { Compass } from './Hilal.tsx'
import { HomeMap } from './HomeMap.tsx'
import { Moon } from './Moon.tsx'
import { MovingSky } from './MovingSky.tsx'
import { useSeen } from './useSeen.ts'

const PHOTOS = [
  ['Terry Richmond', 'https://unsplash.com/photos/photo-of-crescent-moon-over-trees-at-night-a7fr9EcQRw0'],
  ['Giovanni Alfarizi', 'https://unsplash.com/photos/brown-concrete-mosque-surrounded-by-trees-during-sunset-8tzj2c0MPNk'],
]
const REPOSITORY = 'https://github.com/rickovir/hisab-hijriah'

/** The address belongs to the pages, so links inside this page scroll instead. */
const jump = (id: string) => () => {
  const target = document.getElementById(id)
  target?.focus({ preventScroll: true })
  target?.scrollIntoView()
}

/** The main texts of a group, with the others folded under them. */
function Texts({ items }: { items: Dalil[] }) {
  const t = useT()
  const more = items.filter((d) => d.more)
  return (
    <>
      <Figures items={items.filter((d) => !d.more)} />
      {more.length > 0 && (
        <details className="more">
          <summary>{HOME_TEXT[t.lang].more(more.length)}</summary>
          <Figures items={more} />
        </details>
      )}
    </>
  )
}

function Figures({ items }: { items: Dalil[] }) {
  const t = useT()
  const h = HOME_TEXT[t.lang]
  return items.map((d) => (
    <figure key={d.arabic} className="dalil">
      <blockquote lang="ar" dir="rtl">
        {/* The mark for a shortened verse stays on the same line as a word. */}
        {d.arabic.replace('… ', '…\u00a0').replace(' …', '\u00a0…')}
      </blockquote>
      <p>
        <b>{h.meaning}:</b> {d.meaning[t.lang]}
      </p>
      <figcaption>
        <a href={d.link} target="_blank" rel="noreferrer">
          {d.source[t.lang]}
        </a>
        {d.grade && <span>{d.grade[t.lang]}</span>}
      </figcaption>
    </figure>
  ))
}

/** A step's picture. Its motion starts when it is in view. */
function Picture({ children }: { children: ReactNode }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.6)
  return (
    <div ref={ref} className={seen ? 'picture seen' : 'picture'} aria-hidden="true">
      {children}
    </div>
  )
}

export function Home({ route }: { route: Route }) {
  const t = useT()
  const h = HOME_TEXT[t.lang]
  const day = today()
  const { year, rows, next, dates } = useMemo(() => landingYear(day), [day])
  const { place } = next
  const share = (degrees: number) => `${(degrees / 12) * 100}%`
  const heights = useMemo(() => exampleHeights(), [])
  const app: Route = { ...route, year, page: undefined }
  const nextMonth = `${t.monthName(next.month)} ${t.hijri(next.year)}`
  const deg = (n: number) => `\u2066${n < 0 ? '−' : ''}${t.number(Math.abs(n))}°\u2069`

  const steps: { href?: string; picture: ReactNode }[] = [
    {
      // The settings are on every page, and the next step opens the first one.
      picture: (
        <div className="mini-settings">
          <span>{t.methods.classical}</span>
          <span className="chosen">{t.methods.ephemeris}</span>
          <small>
            {t.placeName(place)} · {t.hijri(year)}
          </small>
        </div>
      ),
    },
    {
      href: toHash(app),
      picture: (
        <div className="mini-report">
          {rows.slice(8, 11).map((r) => (
            <div key={r.month}>
              <span>{t.monthName(r.month)}</span>
              <span className="gauge">
                <Gauge value={r.altitude} limit={MABIMS.altitude} max={LIMITS.altitude.max} />
              </span>
              <span>{deg(r.altitude)}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      href: toHash({ ...app, page: 'calendar' }),
      picture: (
        <div className="mini-calendar">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={i === 0 ? 'event' : undefined} style={{ '--i': i } as CSSProperties}>
              <b>{t.hijriDigits(i + 1)}</b>
              <Moon {...moonAt(next.start + i, place.zone)} />
            </span>
          ))}
        </div>
      ),
    },
    {
      href: toHash({ ...app, year: next.year, page: next.month }),
      picture: (
        <div className="hilal mini-compass">
          <Compass sky={next} label={t.hilal.compass} />
        </div>
      ),
    },
  ]

  return (
    <main className="home">
      <section className="hero">
        <img
          src={crescentLarge}
          srcSet={`${crescentSmall} 900w, ${crescentLarge} 1920w`}
          sizes="(max-width: 640px) 1000px, 100vw"
          alt=""
          fetchPriority="high"
        />
        <div className="wide">
          <h1>{h.title}</h1>
          <p>{h.lead}</p>
          <div className="hero-links">
            <a className="call" href={toHash(app)}>
              {h.open}
            </a>
            <button type="button" onClick={jump('map')}>
              {h.toMap}
            </button>
            <button type="button" onClick={jump('how')}>
              {h.toHow}
            </button>
            <button type="button" onClick={jump('dalil')}>
              {h.toDalil}
            </button>
          </div>
        </div>
      </section>

      <section className="next">
        <div className="wide dates">
          <h2>{h.dates}</h2>
          <dl>
            {dates.map((d) => (
              <div key={d.month}>
                <dt>
                  {d.month === 10 ? t.events.fitr : d.month === 12 ? t.events.adha : t.events.ramadan} {t.hijri(d.year)}
                </dt>
                <dd>{t.fullDate(d.day)}</dd>
              </div>
            ))}
          </dl>
          <p>{h.notOfficial}</p>
        </div>
        <div className="wide next-in">
          <MovingSky sky={next} label={`${h.seen(t.placeName(place))} ${t.altitude}: ${deg(next.altitude)}`} />
          <div>
            <h2>{h.nextTitle(nextMonth)}</h2>
            <dl>
              {[
                [h.evening, t.fullDate(next.evening)],
                [t.altitude, deg(next.altitude)],
                [t.elongation, deg(next.elongation)],
                [h.starts, t.fullDate(next.start)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <a href={toHash({ ...app, year: next.year, page: next.month })}>{h.details}</a>
          </div>
        </div>
      </section>

      <section className="wide" id="map" tabIndex={-1}>
        <h2>{h.mapTitle}</h2>
        <p className="intro">{h.map(nextMonth)}</p>
        <HomeMap year={next.year} month={next.month} />
        <p>{h.mapNote}</p>
        <p className="map-links">
          <a href={toHash({ ...app, year: next.year, page: next.month, cities: true, world: true })}>{h.openMap}</a>
          <a href={toHash({ ...app, year: next.year, page: next.month, cities: true })}>{h.openCities}</a>
        </p>
      </section>

      <section className="wide" id="how" tabIndex={-1}>
        <h2>{h.howTitle}</h2>
        <ol className="steps-four">
          {steps.map(({ href, picture }, i) => (
            <li key={h.steps[i].title}>
              <Picture>{picture}</Picture>
              <h3>
                {i + 1}. {h.steps[i].title}
              </h3>
              <p>{h.steps[i].text}</p>
              {href && <a href={href}>{h.stepLinks[i - 1]}</a>}
            </li>
          ))}
        </ol>
        <p className="intro">{h.pdf}</p>
      </section>

      <section className="wide methods">
        <h2>{h.aboutTitle}</h2>
        <p className="intro">{h.about}</p>
        <div className="methods-two">
          {(['classical', 'ephemeris'] as const).map((method) => (
            <div key={method}>
              <h3>{t.methods[method]}</h3>
              <p className="range">{h.range(...YEARS[method])}</p>
              <dl>
                {(['calc', 'limit', 'use'] as const).map((fact) => (
                  <div key={fact}>
                    <dt>{h.facts[fact]}</dt>
                    <dd>{h.methods[method][fact]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <details className="reasons">
          <summary>{h.reasons}</summary>
          <div className="methods-two">
            {(['classical', 'ephemeris'] as const).map((method) => (
              <div key={method}>
                <h3>{`${t.methods[method]}: ${h.facts.why.toLocaleLowerCase(t.lang)}`}</h3>
                <p>{h.methods[method].why}</p>
              </div>
            ))}
          </div>
          <div className="compare">
            <div>
              <h3>{h.compareTitle}</h3>
              {h.compare.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <figure>
              <figcaption>{h.compareExample(`${t.monthName(EXAMPLE.month)} ${t.hijri(EXAMPLE.year)}`)}</figcaption>
              {(
                [
                  ['classical', DEFAULT_LIMIT, classicalHeightLimit(DEFAULT_LIMIT)],
                  ['ephemeris', MABIMS.altitude, MABIMS.altitude],
                ] as const
              ).map(([method, limit, at]) => (
                <div key={method}>
                  <b>{t.methods[method]}</b>
                  <b>{deg(heights[method])}</b>
                  <span className="bar" aria-hidden="true">
                    <span style={{ width: share(heights[method]) }} />
                    <i style={{ insetInlineStart: share(at) }} />
                  </span>
                  <small>{h.limitAt(`\u2066${limit}°\u2069`)}</small>
                </div>
              ))}
            </figure>
          </div>

          <div className="sources">
            <h3>{h.sourcesTitle}</h3>
            <p>{h.sourcesNote}</p>
            <dl>
              {SOURCES.map(({ topic, links }) => (
                <div key={topic}>
                  <dt>{h.sources[topic]}</dt>
                  {links.map(([name, link]) => (
                    <dd key={link}>
                      <a href={link} target="_blank" rel="noreferrer">
                        {name}
                      </a>
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </details>
      </section>

      <section className="texts" id="dalil" tabIndex={-1}>
        <div className="wide">
          <h2>{h.dalilTitle}</h2>
          <p className="review">{h.dalilNote}</p>

          <div className="occasion">
            <div>
              <h3>{h.general}</h3>
              <p>{h.generalText}</p>
            </div>
            <div>
              <Texts items={GENERAL} />
            </div>
          </div>

          {OCCASIONS.map(({ month, dalil }) => (
            <div className="occasion" key={month}>
              <div>
                <h3>{h.occasions[month]}</h3>
              </div>
              <div>
                <Texts items={dalil} />
              </div>
            </div>
          ))}

          <div className="occasion">
            <div>
              <h3>{h.viewsTitle}</h3>
              <p>{h.viewsEnd}</p>
            </div>
            <div>
              <Texts items={[CALCULATION]} />
              <p>{h.viewsText}</p>
              <dl className="views">
                {h.views.map((v) => (
                  <div key={v.title}>
                    <dt>{v.title}</dt>
                    <dd>{v.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="wide faq">
        <h2>{h.faqTitle}</h2>
        <div>
          {h.faq.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="ending">
        <img
          src={mosqueLarge}
          srcSet={`${mosqueSmall} 800w, ${mosqueLarge} 1600w`}
          sizes="100vw"
          alt=""
          loading="lazy"
        />
        <div className="wide">
          <h2>{h.endTitle}</h2>
          <p>{h.end}</p>
          <a className="call" href={toHash(app)}>
            {h.open}
          </a>
        </div>
      </section>
      <footer className="credits">
        <div className="wide">
          <p>
            {h.photos}{' '}
            {PHOTOS.map(([name, link], i) => (
              <span key={name}>
                {i > 0 && t.comma}
                <a href={link} target="_blank" rel="noreferrer">
                  {name}
                </a>
              </span>
            ))}
          </p>
          <a href={REPOSITORY} target="_blank" rel="noreferrer">
            {h.code}
          </a>
        </div>
      </footer>
    </main>
  )
}
