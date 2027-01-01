import { useEffect, useState } from 'react'
import { LangContext, LANGS, translator, type Lang } from './i18n.ts'
import { HOME_TEXT } from './home/text.ts'
import { HOME, useRoute } from './route.ts'
import { CalendarPage } from './ui/CalendarPage.tsx'
import { CitiesPage } from './ui/CitiesPage.tsx'
import { ClassicalView } from './ui/ClassicalView.tsx'
import { Controls } from './ui/Controls.tsx'
import { EphemerisView } from './ui/EphemerisView.tsx'
import { WorldPage } from './ui/WorldPage.tsx'
import { Home } from './ui/Home.tsx'
import { MonthNav, Tabs } from './ui/Tabs.tsx'
import { Today } from './ui/Today.tsx'

const langs = Object.keys(LANGS) as Lang[]

function storedLang(): Lang {
  try {
    return langs.find((l) => l === localStorage.getItem('lang')) ?? 'id'
  } catch {
    return 'id'
  }
}

export default function App() {
  const route = useRoute()
  const [lang, setLang] = useState(storedLang)
  const t = translator(lang)
  const { page, method, year, cities, world } = route
  const isCalendar = page === 'calendar' || page === 'wall'

  const pageTitle =
    page === 'home'
      ? HOME_TEXT[lang].title
      : !page
        ? t.yearTitle(year)
        : isCalendar
          ? t.calendarTitle(year)
          : page === 'all'
            ? t.allTitle(year)
            : `${t.monthName(page === 13 ? 1 : page)} ${t.hijri(page === 13 ? year + 1 : year)}`

  const title = world ? t.world.title(pageTitle) : cities ? t.cities.title(pageTitle) : pageTitle

  // The page title is also the suggested file name when saving a PDF.
  const fileTitle = `${title} - ${page === 'home' ? t.app : t.methods[method]}`
  useEffect(() => {
    document.title = fileTitle
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
  }, [fileTitle, lang, t.dir])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page, cities, world])

  const chooseLang = (next: Lang) => {
    setLang(next)
    try {
      localStorage.setItem('lang', next)
    } catch {
      // The choice still applies until the page is closed.
    }
  }
  const View = isCalendar ? CalendarPage : world ? WorldPage : cities ? CitiesPage : method === 'ephemeris' ? EphemerisView : ClassicalView
  const landscape = !page || page === 'wall'

  return (
    <LangContext value={t}>
      <style>{`@page { size: A4 ${landscape ? 'landscape' : 'portrait'}; margin: ${isCalendar ? 10 : 12}mm; }`}</style>
      <header className="bar no-print">
        <div className="bar-in">
          <a className="brand" href={HOME}>
            {t.app}
          </a>
          <Today route={route} />
          <div className="langs" role="group" aria-label="Bahasa / Language / اللغة">
            {langs.map((l) => (
              <button key={l} lang={l} aria-pressed={lang === l} onClick={() => chooseLang(l)}>
                {LANGS[l]}
              </button>
            ))}
          </div>
        </div>
      </header>
      {page === 'home' ? (
        <Home route={route} />
      ) : (
        <>
          <div className="toolbar no-print">
            <Controls route={route} />
          </div>
          <main>
            <Tabs route={route} />
            {page && !isCalendar && <MonthNav route={route} />}
            <View route={route} title={title} />
          </main>
        </>
      )}
    </LangContext>
  )
}
