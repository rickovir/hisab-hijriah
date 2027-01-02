import { calculateMonth } from '../classical/calc.ts'
import { calculateYear, MABIMS } from '../ephemeris/calc.ts'
import { DEFAULT_PLACE } from '../ephemeris/places.ts'

/**
 * Studies that describe the two methods. The books themselves (Taqwim an-Nayyirain, Tamyiz al-Haqq and
 * Iqazh an-Niyam) were not read directly: what the page says about them comes from these pages.
 */
export const SOURCES: { topic: 'taqwim' | 'seven' | 'mabims'; links: [string, string][] }[] = [
  {
    topic: 'taqwim',
    links: [
      ['Jakarta Islamic Centre', 'https://islamic-center.or.id/sejarah-dan-perkembangan-rukyatul-hilal-di-betawi/'],
      ['NU Online Jakarta', 'https://jakarta.nu.or.id/literatur/jejak-dedikasi-guru-madjid-dalam-menyebarkan-dakwah-islam-di-tanah-betawi-9dAC2'],
    ],
  },
  {
    topic: 'seven',
    links: [
      ['OIF UMSU', 'https://oif.umsu.ac.id/imkan-rukyat-7-derajat/'],
      ['Kulminasi', 'https://journal.ar-raniry.ac.id/index.php/kulminasi/article/download/5547/2663/16276'],
      ['NU Online', 'https://www.nu.or.id/fragmen/polemik-keras-rukyatul-hilal-di-kalangan-ulama-betawi-abad-19-20-m-2-QWok2'],
    ],
  },
  {
    topic: 'mabims',
    links: [
      ['CNN Indonesia, 2022', 'https://www.cnnindonesia.com/nasional/20220223192803-20-763150/kriteria-baru-kemenag-untuk-awal-bulan-hijriah-tinggi-hilal-3-derajat'],
      ['Koran Jakarta, 2026', 'https://koran-jakarta.com/2026-03-19/perkembangan-kriteria-mabims-dalam-penentuan-awal-bulan-hijriah'],
      ['Astroislamica', 'https://journal.iainlhokseumawe.ac.id/index.php/ASTROISLAMICA/article/download/2762/1330/13061'],
    ],
  },
]

/** The sheet compares the height x 1°05' with 7, so on the height itself the limit is a little lower. */
export const classicalHeightLimit = (limit: number) => (limit * 60) / 65

/** Ramadan 1448, the same evening in both methods, in degrees. The text on the page names this month. */
export const EXAMPLE = { year: 1448, month: 9 }
export function exampleHeights() {
  const row = calculateYear(EXAMPLE.year, DEFAULT_PLACE, MABIMS)[EXAMPLE.month - 1]
  return {
    classical: calculateMonth(EXAMPLE.year, EXAMPLE.month).height / 60,
    ephemeris: row.altitude,
  }
}
