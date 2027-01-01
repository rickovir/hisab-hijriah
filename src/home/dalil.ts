import type { Lang } from '../i18n.ts'

/**
 * The verses and hadiths on the landing page, kept together so they are easy to review.
 *
 * Quran: Uthmani text from quran.com, compared with the Tanzil text and the Kemenag-style text at
 * equran.id. Hadith: text and grades from github.com/fawazahmed0/hadith-api, compared with Arabic
 * Wikisource. "…" marks a shortened verse. Do not retype the Arabic: copy it from a source.
 *
 * Numbering: Bukhari follows Fath al-Bari, Muslim follows Abdul Baqi, Abu Dawud and Tirmidhi use the
 * common numbers, as on sunnah.com. The meanings are short summaries, not published translations.
 */
type Words = Record<Lang, string>

export interface Dalil {
  arabic: string
  source: Words
  link: string
  meaning: Words
  /** Who graded the hadith and how, where the page shows it. */
  grade?: Words
  /** Shown only after the reader opens the rest of its group. */
  more?: true
}

const quran = (id: string, ar: string, en: string, surah: number, verse: number) => ({
  source: { id: `QS ${id}: ${verse}`, en: `Quran, ${en} ${surah}:${verse}`, ar: `سورة ${ar}: ${verse}` },
  link: `https://quran.com/${surah}/${verse}`,
})
const bukhari = (n: number, muslim: number) => ({
  source: {
    id: `HR Bukhari ${n}. Yang semakna: Muslim ${muslim}`,
    en: `Bukhari ${n}. Similar: Muslim ${muslim}`,
    ar: `البخاري ${n}، وبمعناه مسلم ${muslim}`,
  },
  link: `https://sunnah.com/bukhari:${n}`,
})

/** The sun, the moon and time in general. */
export const GENERAL: Dalil[] = [
  {
    arabic: 'يَسْـَٔلُونَكَ عَنِ ٱلْأَهِلَّةِ ۖ قُلْ هِىَ مَوَٰقِيتُ لِلنَّاسِ وَٱلْحَجِّ …',
    ...quran('Al-Baqarah', 'البقرة', 'Al-Baqarah', 2, 189),
    meaning: {
      id: 'Hilal menjadi penanda waktu bagi manusia dan untuk haji.',
      en: 'The crescents mark times for people and for the hajj.',
      ar: 'الأهلة علامات يعرف بها الناس أوقاتهم ووقت الحج.',
    },
  },
  {
    arabic: 'هُوَ ٱلَّذِى جَعَلَ ٱلشَّمْسَ ضِيَآءً وَٱلْقَمَرَ نُورًا وَقَدَّرَهُۥ مَنَازِلَ لِتَعْلَمُوا۟ عَدَدَ ٱلسِّنِينَ وَٱلْحِسَابَ …',
    ...quran('Yunus', 'يونس', 'Yunus', 10, 5),
    meaning: {
      id: 'Allah menjadikan matahari bersinar dan bulan bercahaya, dan menetapkan tahap-tahap bulan agar manusia mengetahui bilangan tahun dan perhitungan.',
      en: 'Allah gave the sun its brightness and the moon its light, and set stages for the moon so that people know the number of years and the reckoning.',
      ar: 'جعل الله للقمر منازل ليعرف الناس عدد السنين والحساب.',
    },
  },
  {
    arabic: 'وَٱلْقَمَرَ قَدَّرْنَـٰهُ مَنَازِلَ حَتَّىٰ عَادَ كَٱلْعُرْجُونِ ٱلْقَدِيمِ',
    more: true,
    ...quran('Yasin', 'يس', 'Ya-Sin', 36, 39),
    meaning: {
      id: 'Bulan melewati tahap-tahapnya sampai kembali tipis seperti tangkai kurma yang tua.',
      en: 'The moon passes through its stages until it is thin again, like an old date stalk.',
      ar: 'يمر القمر بمنازله حتى يعود دقيقًا كعود النخلة القديم.',
    },
  },
  {
    arabic: 'ٱلشَّمْسُ وَٱلْقَمَرُ بِحُسْبَانٍ',
    more: true,
    ...quran('Ar-Rahman', 'الرحمن', 'Ar-Rahman', 55, 5),
    meaning: {
      id: 'Matahari dan bulan beredar menurut perhitungan.',
      en: 'The sun and the moon run by a reckoning.',
      ar: 'تجري الشمس والقمر بحساب.',
    },
  },
]

/** The three occasions, by the month they begin or fall in. */
export const OCCASIONS: { month: 9 | 10 | 12; dalil: Dalil[] }[] = [
  {
    month: 9,
    dalil: [
      {
        arabic: '… فَمَن شَهِدَ مِنكُمُ ٱلشَّهْرَ فَلْيَصُمْهُ …',
        more: true,
        ...quran('Al-Baqarah', 'البقرة', 'Al-Baqarah', 2, 185),
        meaning: {
          id: 'Siapa yang hadir pada bulan Ramadhan hendaknya berpuasa.',
          en: 'Whoever is present in the month of Ramadan should fast it.',
          ar: 'من حضر شهر رمضان فليصمه.',
        },
      },
      {
        arabic: 'صُومُوا لِرُؤْيَتِهِ، وَأَفْطِرُوا لِرُؤْيَتِهِ، فَإِنْ غُبِّيَ عَلَيْكُمْ فَأَكْمِلُوا عِدَّةَ شَعْبَانَ ثَلاَثِينَ',
        ...bukhari(1909, 1081),
        meaning: {
          id: 'Mulailah puasa karena melihat hilal, dan akhirilah karena melihatnya. Jika hilal tertutup, genapkan Sya’ban menjadi 30 hari.',
          en: 'Begin the fast on seeing the crescent and end it on seeing it. If it is hidden, complete 30 days of Sha’ban.',
          ar: 'يبدأ الصوم برؤية الهلال وينتهي برؤيته، فإن خفي أُكمل شعبان ثلاثين يومًا.',
        },
      },
    ],
  },
  {
    month: 10,
    dalil: [
      {
        arabic: '… وَلِتُكْمِلُوا۟ ٱلْعِدَّةَ وَلِتُكَبِّرُوا۟ ٱللَّهَ عَلَىٰ مَا هَدَىٰكُمْ …',
        more: true,
        ...quran('Al-Baqarah', 'البقرة', 'Al-Baqarah', 2, 185),
        meaning: {
          id: 'Sempurnakan bilangan harinya, lalu agungkan Allah atas petunjuk-Nya.',
          en: 'Complete the number of days, and glorify Allah for His guidance.',
          ar: 'أكملوا عدد الأيام وكبروا الله على هدايته.',
        },
      },
      {
        arabic: 'لاَ تَصُومُوا حَتَّى تَرَوُا الْهِلاَلَ، وَلاَ تُفْطِرُوا حَتَّى تَرَوْهُ، فَإِنْ غُمَّ عَلَيْكُمْ فَاقْدُرُوا لَهُ',
        ...bukhari(1906, 1080),
        meaning: {
          id: 'Jangan mulai atau mengakhiri puasa sebelum melihat hilal. Jika tertutup awan, “faqduru lah”. Arti kata ini dibahas di bawah.',
          en: 'Do not begin or end the fast until you see the crescent. If it is clouded, “faqduru lah”. The meaning of these words is discussed below.',
          ar: 'لا يبدأ الصوم ولا ينتهي حتى يُرى الهلال، فإن حجبه الغيم «فاقدروا له»، ومعنى هذه العبارة مذكور أدناه.',
        },
      },
      {
        arabic: 'اخْتَلَفَ النَّاسُ فِي آخِرِ يَوْمٍ مِنْ رَمَضَانَ فَقَدِمَ أَعْرَابِيَّانِ فَشَهِدَا عِنْدَ رَسُولِ اللَّهِ صلى الله عليه وسلم بِاللَّهِ لأَهَلاَّ الْهِلاَلَ أَمْسِ عَشِيَّةً فَأَمَرَ رَسُولُ اللَّهِ صلى الله عليه وسلم النَّاسَ أَنْ يُفْطِرُوا',
        more: true,
        source: { id: 'HR Abu Dawud 2339', en: 'Abu Dawud 2339', ar: 'أبو داود 2339' },
        link: 'https://sunnah.com/abudawud:2339',
        meaning: {
          id: 'Orang-orang berbeda pendapat tentang hari terakhir Ramadhan. Dua orang Arab pedalaman bersaksi bahwa mereka melihat hilal kemarin sore, lalu Rasulullah ﷺ menyuruh orang-orang berbuka.',
          en: 'People differed over the last day of Ramadan. Two desert Arabs testified that they had seen the crescent the evening before, so the Messenger of Allah ﷺ told the people to end the fast.',
          ar: 'اختلف الناس في آخر رمضان، فشهد أعرابيان برؤية الهلال مساء أمس، فأمر رسول الله ﷺ الناس بالفطر.',
        },
      },
    ],
  },
  {
    month: 12,
    dalil: [
      {
        arabic: 'عَهِدَ إِلَيْنَا رَسُولُ اللَّهِ صلى الله عليه وسلم أَنْ نَنْسُكَ لِلرُّؤْيَةِ فَإِنْ لَمْ نَرَهُ وَشَهِدَ شَاهِدَا عَدْلٍ نَسَكْنَا بِشَهَادَتِهِمَا',
        source: { id: 'HR Abu Dawud 2338', en: 'Abu Dawud 2338', ar: 'أبو داود 2338' },
        link: 'https://sunnah.com/abudawud:2338',
        grade: {
          id: 'Hasan menurut Al-Arnaut',
          en: 'Hasan according to Al-Arnaut',
          ar: 'حسنه الأرناؤوط',
        },
        meaning: {
          id: 'Gubernur Makkah berkata: Rasulullah ﷺ berpesan agar kami menjalankan ibadah haji berdasarkan rukyat. Jika kami tidak melihat hilal tetapi dua saksi yang adil melihatnya, kami mengikuti kesaksian mereka.',
          en: 'The governor of Makkah said: the Messenger of Allah ﷺ instructed us to perform the rites of hajj by sighting. If we do not see the crescent but two trustworthy witnesses do, we follow their testimony.',
          ar: 'قال أمير مكة إن رسول الله ﷺ عهد إليهم أن يؤدوا النسك بناءً على الرؤية، فإن لم يروا الهلال وشهد شاهدان عدلان عملوا بشهادتهما.',
        },
      },
      {
        arabic: 'الصَّوْمُ يَوْمَ تَصُومُونَ وَالْفِطْرُ يَوْمَ تُفْطِرُونَ وَالأَضْحَى يَوْمَ تُضَحُّونَ',
        more: true,
        source: { id: 'HR Tirmidzi 697', en: 'Tirmidhi 697', ar: 'الترمذي 697' },
        link: 'https://sunnah.com/tirmidhi:697',
        grade: {
          id: 'Hasan gharib menurut Tirmidzi',
          en: 'Hasan gharib according to Tirmidhi',
          ar: 'قال الترمذي: حسن غريب',
        },
        meaning: {
          id: 'Puasa, Idul Fitri, dan Idul Adha adalah pada hari kalian semua melakukannya. Tirmidzi menyebut penjelasan sebagian ulama: lakukan bersama masyarakat.',
          en: 'The fast, Eid al-Fitr and Eid al-Adha are on the days when you all observe them. Tirmidhi notes that some scholars explain this as: observe them together with the community.',
          ar: 'الصوم والفطر والأضحى في الأيام التي تؤدونها فيها جميعًا. ونقل الترمذي عن بعض أهل العلم أن معناه أداؤها مع الجماعة.',
        },
      },
    ],
  },
]

/** The hadith at the centre of the discussion about calculation. */
export const CALCULATION: Dalil = {
  arabic: 'إِنَّا أُمَّةٌ أُمِّيَّةٌ، لاَ نَكْتُبُ وَلاَ نَحْسُبُ الشَّهْرُ هَكَذَا وَهَكَذَا',
  ...bukhari(1913, 1080),
  meaning: {
    id: 'Kami umat yang ummi, tidak menulis dan tidak menghitung. Sebulan itu sekian dan sekian, yaitu kadang 29 dan kadang 30 hari.',
    en: 'We are an unlettered community; we do not write or calculate. The month is like this and like this, meaning sometimes 29 and sometimes 30 days.',
    ar: 'نحن أمة أمية لا نكتب ولا نحسب، والشهر يكون مرة تسعة وعشرين يومًا ومرة ثلاثين.',
  },
}
