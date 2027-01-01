# Hisab Hijriah

**Open the app: https://hisab-hijriah.onrender.com**

A web app that works out when each Hijri month starts. It runs entirely in the browser and has
two methods:

- **Classical** (hisab taqribi), from `cariburujbulan-corrected.xlsx`, for 1392 to 1480 H. The
  calculation follows *Sullam an-Nayyirain* by Guru Muhammad Mansur (1925), and the default limit
  of 7° follows Habib Utsman bin Yahya. Guru Mansur himself accepted sightings below 7°
- **Ephemeris**, following the steps of Kemenag's *Ephemeris Hisab Rukyat*, for 1000 to 1600 H.
  The sun and moon data are **calculated by the app, not official Kemenag data**.

## Run it

```
npm install
npm run dev
```

`npm test` checks the calculation, and `npm run build` makes the files to publish in `dist/`.

## Publish it

`render.yaml` has the settings for a free static site on [Render](https://render.com). In the Render
Dashboard, choose New > Blueprint and pick this repository. After that, every push to `main` is
tested, built and published. If a test fails, the version already online stays.

## Pages

| Address | Page |
|---|---|
| `#/` or empty | Landing page: next important dates, a small world map, how to use the app, methods, verses and hadiths, questions |
| `#/1448` | Year report, like sheet `Tahunan` |
| `#/1448/calendar` | The year on one A4 page, with important days |
| `#/1448/wall` | Wall calendar, 12 A4 pages with the moon and Javanese market days |
| `#/1448/9` | One month's working, like sheet `TABEL` (13 is Muharram of the next year) |
| `#/1448/all` | All 13 workings, to save as one PDF |

Add `?limit=5` to use another visibility limit. The default is 7, as in the workbook.

Ephemeris pages start with `#/ephemeris/`, for example `#/ephemeris/1448/9`. Their options are
`place` (default `jakarta`), `alt` (minimum height, default 3) and `elong` (minimum elongation,
default 6.4). The defaults are the MABIMS criteria.

`#/ephemeris/1448/9/cities` shows that month in all 18 cities, on a map and in a table. Only
Ephemeris has this page, because the classical tables give no positions per city.

`#/ephemeris/1448/9/world` shows on a world map where the hilal can be seen. It opens on the evening
Indonesia looks. `evening=1` is the day of the conjunction (its date in UT) and `evening=2` the next
day. `rule=yallop` uses Yallop's rule in place of Odeh's.

## Where things are

- `src/classical/calc.ts`: the calculation
- `src/classical/sheet.ts`: every number on sheet `TABEL`, keyed by its cell
- `src/classical/tables.json`: tables 1 to 7, exported from sheet `Jadwal`
- `src/classical/fixtures/`: values read from Excel, used by the tests
- `src/ephemeris/positions.ts`: hourly sun and moon data, from the `astronomy-engine` package
- `src/ephemeris/calc.ts`: the Ephemeris steps
- `src/ephemeris/places.ts`: the cities. Add a line to add a city
- `src/ephemeris/cities.ts`, `src/ui/CitiesPage.tsx` and `src/ui/CitiesMap.tsx`: one month in every
  city. A new city gets its map label below its mark; set another position in `CitiesMap.tsx`
- `src/map/indonesia.svg`: the map outline, made by `scripts/make-map.mjs`
- `src/ephemeris/visibility.ts`: the Odeh and Yallop rules, with their sources and zone limits
- `src/ephemeris/world.ts`: the world map's evenings, places and grid of points
- `src/ui/WorldPage.tsx`, `src/ui/WorldMap.tsx`, `src/ui/useShapes.ts` and `src/ui/useWorldGrid.ts`:
  the world map. The grid is calculated in short pieces, so the page stays responsive
- `src/ui/HomeMap.tsx` and `src/ui/worldSummary.ts`: the small map on the landing page, and the sentence both maps share
- `src/map/contour.ts` and `src/map/letters.ts`: turn the grid into smooth zone edges, and find room
  for each zone's letter
- `src/map/world.svg`: the coastline, also made by `scripts/make-map.mjs`
- `src/ephemeris/hilal.ts` and `src/ui/Hilal.tsx`: direction, position and shape of the crescent
- `src/ui/Home.tsx` and `src/ui/HomeSky.tsx`: the landing page and its sky drawings
- `src/ui/MovingSky.tsx` and `src/ui/useSeen.ts`: the crescent's movement to moonset, and starting motion when a part is in view
- `src/home/text.ts`: the landing page's text in all three languages
- `src/home/dalil.ts`: the verses and hadiths, with sources, grades, numbering and short meanings. `more: true` keeps a text folded until the reader opens it
- `src/home/methods.ts`: sources for the two methods, and the example that compares their heights
- `src/home/next.ts`: finds the next important month and dates for the landing page
- `src/calendar.ts`: calendar months, important days, market days and moon shapes for both methods
- `src/i18n.ts`: Indonesian and English text, and all date and number formats
- `src/i18n.ar.ts`: Arabic text. The app switches to right-to-left when Arabic is chosen

## Verses and hadiths

The Arabic was copied from quran.com and an open hadith database, and compared with other sources.
`src/home/dalil.ts` says which. The meanings are short summaries written for this app, not a
published translation or a ruling. A knowledgeable person should still review them, and a fluent
reader should review the Arabic interface text. The page presents the different views on sighting and
calculation without choosing one.

## Changing a table value

Edit the workbook's `Jadwal` sheet, save it, then run:

```
python scripts/export-tables.py ../cariburujbulan-corrected.xlsx
npm test
```

The tests compare against the old Excel results, so they fail for the months the change affects.
Check those months in Excel before updating the fixtures.

Three values were inferred from their neighbours and still need checking against the printed
tables: `K67` (17), `T115` (1) and `U100` (35).

## How exact each method is

**Ephemeris.** For 1448 H, conjunctions are within 10 seconds of NASA JPL Horizons, heights within
30 arc seconds, and conjunctions within 5 seconds of the times BMKG published. Far from today the
earth's rotation is less certain, so times can be off by more than a minute. The height compared
with the limit is to the moon's centre, seen from the place, without refraction. The horizon is at
sea level. Official decisions consider all of Indonesia, not one city.

**All cities.** When the conjunction falls between two cities' sunsets, their month pages look on
different evenings. The all-cities page shows every city on the earliest of those evenings, and marks
the cities where the conjunction comes after sunset. Each start date is still the city's own result.
The page also gives one date for all of Indonesia *if one city is enough*. A Kemenag expert
[explained it that way in 2022](https://www.merdeka.com/peristiwa/read/7753858/secara-hisab-hilal-awal-syawal-1443-h-dimungkinkan-berhasil-dirukyat),
but no written regulation was found, and official decisions can also use sighting reports. The app's
date is not an official decision.

**World map.** Odeh and Yallop are rules for judging whether the hilal can be seen, not calculation
methods. Both use the app's Ephemeris positions at the best time, and neither changes when a month
starts. The map assumes clear skies. The same letter means different things in the two rules.

- Odeh: M. Sh. Odeh, [New Criterion for Lunar Crescent Visibility](https://astronomycenter.net/pdf/2006_cri.pdf),
  *Experimental Astronomy* 18 (2004)
- Yallop: B. D. Yallop, *A Method for Predicting the First Sighting of the New Crescent Moon*, NAO
  Technical Note 69 (1997)

What the tests measure:

- Yallop: at the 14 points printed on
  [Utrecht University's maps](https://webspace.science.uu.nl/~gent0113/islam/islam_lunvis_next_year.htm)
  for three evenings of 1448 H, q is within 0.0007 of the zone limit
- Odeh: for 34 evening records from Table VI of the paper, V is within 0.06 at the time the paper
  prints. At the app's own best time it is within 0.07 for places up to 335 m high
- For higher places the app's V can differ more, by up to 0.31 in these records (1500 m). The paper
  counts the observer's elevation: from a mountain the sun sets later, so the best time was up to
  12 minutes later. Allowing for elevation, and for moonset of the moon's upper edge, brings every
  record within 0.08. The app keeps a sea-level horizon everywhere, so mountain places can differ
- The map is drawn from points 2° apart. Up to 50° latitude the drawn V is within 0.01 of the exact
  one, and beyond that within 0.03. Tapping a place always calculates it exactly

The dashed line shows where the height and elongation limits are met at sunset, as on the other pages.
Times are in UT, because places abroad have no time zone in the app.

The hilal drawings use Ephemeris positions for both methods, because the classical tables give no
direction. Classical pages say so and always use Jakarta. The best time to look is sunset plus 4/9
of the time the moon stays up.

**Classical.** Compared with real new moons, conjunctions average about 1 hour early and are at most about
2.5 hours off. The crescent height is a rough rule and is usually too high.

## License

MIT. See [LICENSE](LICENSE). The photos in `src/home/photos/` are not covered by it. They are used
under the [Unsplash License](https://unsplash.com/license):

- `crescent-*.webp`: [Moonset](https://unsplash.com/photos/photo-of-crescent-moon-over-trees-at-night-a7fr9EcQRw0) by Terry Richmond
- `mosque-*.webp`: [Mosque with green domes at dusk](https://unsplash.com/photos/brown-concrete-mosque-surrounded-by-trees-during-sunset-8tzj2c0MPNk) by Giovanni Alfarizi

The map outlines in `src/map/` are made from [Natural Earth](https://www.naturalearthdata.com), which is
in the public domain, through the `countries-10m.json` file of
[world-atlas](https://github.com/topojson/world-atlas) 2.0.2.
