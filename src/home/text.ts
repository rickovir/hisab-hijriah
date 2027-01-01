import type { Lang } from '../i18n.ts'

const id = {
  title: 'Kapan bulan Hijriah dimulai?',
  lead: 'Hitung posisi hilal dan awal setiap bulan, lalu periksa sendiri langkah-langkah hitungannya.',
  open: 'Buka aplikasi',
  toHow: 'Lihat cara memakai',
  toDalil: 'Baca dalilnya',

  nextTitle: (month: string) => `Hilal awal ${month}`,
  evening: 'Malam rukyat',
  starts: 'Perkiraan awal bulan',
  seen: (place: string) => `Langit barat sejak magrib, dilihat dari ${place}.`,
  play: 'Putar gerak hilal',
  stop: 'Berhenti',
  notOfficial: 'Angka ini dihitung oleh aplikasi, bukan data resmi Kemenag. Untuk ibadah, ikuti pengumuman resmi.',
  details: 'Lihat perhitungannya',

  aboutTitle: 'Dua cara menghitung, satu aplikasi',
  about: 'Hisab Hijriah menghitung kapan setiap bulan Hijriah dimulai. Anda bisa memakai dua metode dan membandingkan hasilnya.',
  facts: { calc: 'Cara hitung', limit: 'Batas', why: 'Alasan batas' },
  methods: {
    classical: {
      calc: 'Mengikuti kitab Sullam an-Nayyirain karya Guru Muhammad Mansur dari Jembatan Lima, Jakarta (1344 H / 1925 M). Angkanya dijumlahkan dari tabel, seperti hisab dengan tangan. Tinggi hilal adalah setengah dari lama waktu antara ijtimak dan magrib: 12 jam menjadi 6°.',
      limit: '7°, mengikuti Habib Utsman bin Yahya, Mufti Betawi (1822–1913), dalam Tamyiz al-Haqq dan Iqazh an-Niyam.',
      why: 'Menurut beliau, di bawah 7° hilal terlalu kecil dan terlalu dekat dengan matahari, sehingga kesaksian melihatnya tidak diterima. Dalam sebagian keadaan, hilal baru terlihat pada 8° atau lebih.',
    },
    ephemeris: {
      calc: 'Menghitung posisi matahari dan bulan untuk 18 kota di Indonesia, mengikuti langkah Ephemeris Hisab Rukyat dari Kemenag. Datanya dihitung oleh aplikasi, bukan data resmi Kemenag.',
      limit: 'Tinggi 3° dan elongasi 6,4°. Ini kriteria MABIMS: kesepakatan menteri agama Brunei Darussalam, Indonesia, Malaysia, dan Singapura. Kemenag memakainya sejak 2022.',
      why: 'Batas sebelumnya adalah tinggi 2°, elongasi 3°, dan umur bulan 8 jam. Pada batas itu sabit masih sangat tipis dan sulit dilihat. Angka 6,4° berasal dari catatan rukyat jangka panjang yang dikaji Odeh (2006).',
    },
  },
  range: (a: number, b: number) => `Tahun ${a} sampai ${b} H`,

  compareTitle: 'Mengapa 7° dan 3° tidak bisa dibandingkan langsung',
  compare: [
    'Kedua batas itu dipakai pada hitungan yang berbeda. Metode tabel biasanya memberi tinggi hilal yang lebih besar. Untuk tahun 1440 sampai 1460 H di Jakarta, hasilnya rata-rata 2,3° lebih tinggi daripada Ephemeris di aplikasi ini.',
    'Ulama juga berbeda pendapat tentang 7°. Guru Mansur sendiri berpendapat bahwa hilal bisa dilihat di bawah 7°. Karena itu hitungan dan batasnya disebut terpisah di sini, dan Anda bisa mengubah batasnya.',
  ],
  compareExample: (month: string) => `Tinggi hilal ${month} di Jakarta, pada malam yang sama`,
  limitAt: (deg: string) => `batas ${deg}`,
  sourcesTitle: 'Sumber penjelasan metode',
  sourcesNote: 'Kitab aslinya belum kami baca langsung. Penjelasan di atas diambil dari kajian dan kutipan berikut.',
  sources: { sullam: 'Sullam an-Nayyirain', seven: 'Batas 7°', mabims: 'Kriteria MABIMS' },

  howTitle: 'Cara memakai',
  steps: [
    { title: 'Pilih metode, tahun, dan kota', text: 'Pengaturannya ada di bagian atas setiap halaman. Pilihan kota ada di metode Ephemeris.' },
    { title: 'Baca laporan setahun', text: 'Tab Laporan menampilkan tinggi hilal dan awal setiap bulan. Garis merah adalah batasnya.' },
    { title: 'Buka kalender', text: 'Tab Kalender punya dua bentuk: setahun dalam 1 halaman, atau kalender dinding 12 halaman.' },
    { title: 'Periksa hitungannya', text: 'Tab Perhitungan menampilkan setiap langkah, juga arah, letak, dan bentuk hilal.' },
  ],
  stepLinks: ['Pilih pengaturan', 'Buka laporan', 'Buka kalender', 'Buka perhitungan'],
  pdf: 'Semua halaman aplikasi bisa disimpan sebagai PDF. Tekan “Simpan PDF” di halaman itu.',

  dalilTitle: 'Dalil tentang hilal, rukyat, dan hisab',
  dalilNote: 'Makna di bagian ini adalah ringkasan singkat yang ditulis untuk aplikasi ini, bukan terjemahan resmi dan bukan fatwa. Periksa sumbernya, dan bertanyalah kepada ulama yang Anda percaya.',
  meaning: 'Makna',
  general: 'Matahari, bulan, dan waktu',
  generalText: 'Ayat-ayat ini berbicara tentang peredaran bulan dan perhitungan waktu secara umum. Ulama berbeda pendapat tentang penerapannya untuk awal bulan.',
  occasions: { 9: 'Memulai puasa Ramadhan', 10: 'Mengakhiri puasa: Idul Fitri', 12: 'Idul Adha' },
  skyMeets: (month: string, evening: string, height: string) => `${month}: pada ${evening} tinggi hilal di Jakarta ${height}. Batas terpenuhi, jadi bulan baru dimulai malam itu.`,
  skyLow: (month: string, evening: string, height: string, before: string, days: number) => `${month}: pada ${evening} tinggi hilal di Jakarta ${height}. Batas belum terpenuhi, jadi ${before} dihitung ${days} hari.`,
  skySet: (month: string, evening: string, before: string, days: number) => `${month}: pada ${evening} bulan terbenam sebelum matahari di Jakarta, jadi ${before} dihitung ${days} hari.`,

  viewsTitle: 'Perbedaan pendapat tentang hisab',
  viewsText: 'Kata “faqduru lah” pada Bukhari 1906 dipahami dengan dua cara. Mayoritas ulama memahaminya: genapkan menjadi 30 hari. Sebagian ulama memahaminya: perkirakan dengan perhitungan. Hadis di atas juga dibahas dalam masalah ini.',
  views: [
    { title: 'Rukyat', text: 'Awal bulan ditetapkan dengan melihat hilal. Jika hilal tidak terlihat, bulan digenapkan 30 hari.' },
    { title: 'Rukyat dengan bantuan hisab', text: 'Hisab memandu waktu dan arah melihat hilal, dan membantu memeriksa kesaksian. Penetapannya tetap dengan rukyat.' },
    { title: 'Hisab', text: 'Awal bulan ditetapkan dengan perhitungan, menurut kriteria yang disepakati.' },
  ],
  viewsEnd: 'Aplikasi ini hanya menghitung. Aplikasi ini tidak memilih salah satu pendapat dan tidak menetapkan hari ibadah.',

  faqTitle: 'Pertanyaan umum',
  faq: [
    ['Apakah hasilnya resmi?', 'Tidak. Semua hasil dihitung oleh aplikasi ini dan bukan data resmi Kemenag. Untuk puasa, Idul Fitri, dan Idul Adha, ikuti pengumuman resmi.'],
    ['Mengapa tanggalnya bisa berbeda dari kalender lain?', 'Setiap kalender bisa memakai metode, batas, dan lokasi yang berbeda. Aplikasi ini menghitung untuk satu kota, sedangkan penetapan resmi di Indonesia melihat seluruh wilayah.'],
    ['Metode mana yang sebaiknya saya pakai?', 'Pakai Ephemeris untuk melihat posisi hilal yang lebih teliti. Pakai Klasik untuk mempelajari atau memeriksa hisab dengan tabel.'],
    ['Mengapa batas metode Klasik 7°?', 'Batas ini mengikuti pendapat Habib Utsman bin Yahya. Lembar kerja asal aplikasi ini mengalikan tinggi hilal dengan 1°05′ sebelum membandingkannya dengan 7, dan aplikasi mengikutinya. Jadi pada tinggi hilalnya sendiri, batas itu sekitar 6°28′. Anda bisa mengubah batas di bagian pengaturan.'],
    ['Apa arti 3° dan 6,4°?', 'Ini kriteria MABIMS. Saat magrib, tinggi hilal minimal 3° di atas ufuk, dan jarak sudut bulan dari matahari (elongasi) minimal 6,4°. Di aplikasi ini, tinggi diukur ke pusat bulan tanpa refraksi, dan elongasi dihitung dari pusat bumi.'],
    ['Seberapa teliti hasilnya?', 'Untuk 1448 H, waktu ijtimak Ephemeris berbeda paling banyak 10 detik dari data NASA JPL, dan tingginya paling banyak 30 detik busur. Metode Klasik adalah perkiraan: ijtimaknya rata-rata sekitar 1 jam lebih awal dan bisa meleset sampai sekitar 2,5 jam.'],
    ['Mengapa tanggal Hijriah dimulai saat magrib?', 'Dalam penanggalan Hijriah, malam datang sebelum siangnya. Jadi 1 Ramadhan sudah dimulai pada magrib hari sebelumnya. Tanggal di laporan adalah siang pertamanya.'],
    ['Bisakah saya mengganti kota atau batasnya?', 'Bisa. Di metode Ephemeris, pilih salah satu dari 18 kota dan ubah tinggi atau elongasi minimalnya. Alamat halaman ikut berubah, jadi Anda bisa menyimpan atau membagikannya.'],
    ['Bagaimana cara menyimpan PDF?', 'Tekan “Simpan PDF”, lalu pilih “Simpan sebagai PDF” di jendela cetak.'],
    ['Apakah saya perlu akun?', 'Tidak. Semua hitungan berjalan di browser Anda. Aplikasi hanya menyimpan pilihan bahasa di perangkat Anda.'],
  ] as [string, string][],

  endTitle: 'Lihat awal bulan tahun ini',
  end: 'Untuk puasa dan hari raya, tetap ikuti pengumuman resmi.',
  photos: 'Foto dari Unsplash:',
  code: 'Kode sumber di GitHub',
}
export type HomeText = typeof id

const en: HomeText = {
  title: 'When does a Hijri month start?',
  lead: 'Calculate where the crescent is and when each month begins, then check every step yourself.',
  open: 'Open the app',
  toHow: 'See how to use it',
  toDalil: 'Read the texts',

  nextTitle: (month) => `The crescent for ${month}`,
  evening: 'Evening to look',
  starts: 'Estimated month start',
  seen: (place) => `The western sky from sunset, seen from ${place}.`,
  play: 'Play the crescent’s path',
  stop: 'Stop',
  notOfficial: 'These figures are calculated by the app. They are not official Kemenag data. For worship dates, follow the official announcement.',
  details: 'See the working',

  aboutTitle: 'Two methods, one app',
  about: 'Hijri Calculator works out when each Hijri month begins. You can use two methods and compare the results.',
  facts: { calc: 'How it calculates', limit: 'Limit', why: 'Reason for the limit' },
  methods: {
    classical: {
      calc: 'Follows the book Sullam an-Nayyirain by Guru Muhammad Mansur of Jembatan Lima, Jakarta (1344 H / 1925 CE). The numbers are added up from tables, as it is done by hand. The crescent height is half the time between the conjunction and sunset: 12 hours gives 6°.',
      limit: '7°, following Habib Uthman bin Yahya, Mufti of Batavia (1822–1913), in Tamyiz al-Haqq and Iqazh an-Niyam.',
      why: 'In his view, below 7° the crescent is too small and too close to the sun, so testimony of seeing it is not accepted. In some conditions it is only visible at 8° or more.',
    },
    ephemeris: {
      calc: 'Calculates the positions of the sun and moon for 18 Indonesian cities, following the steps of Kemenag’s Ephemeris Hisab Rukyat. The data are calculated by the app and are not official Kemenag data.',
      limit: 'Height 3° and elongation 6.4°. These are the MABIMS criteria, agreed by the religious affairs ministers of Brunei Darussalam, Indonesia, Malaysia and Singapore. Kemenag has used them since 2022.',
      why: 'The earlier limits were height 2°, elongation 3° and a moon age of 8 hours. At those limits the crescent is still very thin and hard to see. The figure 6.4° comes from long-term sighting records studied by Odeh (2006).',
    },
  },
  range: (a, b) => `Years ${a} to ${b} H`,

  compareTitle: 'Why 7° and 3° cannot be compared directly',
  compare: [
    'The two limits belong to different calculations. The table method usually gives a greater crescent height. For the years 1440 to 1460 H in Jakarta, it is on average 2.3° higher than Ephemeris in this app.',
    'Scholars also differ about 7°. Guru Mansur himself held that the crescent can be seen below 7°. That is why the calculation and the limit are credited separately here, and you can change the limit.',
  ],
  compareExample: (month) => `Crescent height for ${month} in Jakarta, on the same evening`,
  limitAt: (deg) => `limit ${deg}`,
  sourcesTitle: 'Sources for the methods',
  sourcesNote: 'We have not read the original books directly. The explanation above comes from these studies and the passages they quote.',
  sources: { sullam: 'Sullam an-Nayyirain', seven: 'The 7° limit', mabims: 'The MABIMS criteria' },

  howTitle: 'How to use it',
  steps: [
    { title: 'Choose a method, year and city', text: 'The settings are at the top of every page. Cities are available in the Ephemeris method.' },
    { title: 'Read the year report', text: 'The Report tab shows the crescent height and the start of each month. The red line is the limit.' },
    { title: 'Open the calendar', text: 'The Calendar tab has two formats: a year on one page, or a 12-page wall calendar.' },
    { title: 'Check the working', text: 'The Working tab shows every step, and the direction, position and shape of the crescent.' },
  ],
  stepLinks: ['Choose settings', 'Open the report', 'Open the calendar', 'Open the working'],
  pdf: 'Every page of the app can be saved as a PDF. Press “Save PDF” on that page.',

  dalilTitle: 'Texts on the crescent, sighting and calculation',
  dalilNote: 'The meanings here are short summaries written for this app. They are not an official translation or a religious ruling. Check the sources, and ask a scholar you trust.',
  meaning: 'Meaning',
  general: 'The sun, the moon and time',
  generalText: 'These verses speak of the moon’s course and the reckoning of time in general. Scholars differ on how they apply to the start of a month.',
  occasions: { 9: 'Beginning the Ramadan fast', 10: 'Ending the fast: Eid al-Fitr', 12: 'Eid al-Adha' },
  skyMeets: (month, evening, height) => `${month}: on ${evening} the crescent is ${height} high in Jakarta. The limits are met, so the new month begins that evening.`,
  skyLow: (month, evening, height, before, days) => `${month}: on ${evening} the crescent is ${height} high in Jakarta. The limits are not met, so ${before} is counted as ${days} days.`,
  skySet: (month, evening, before, days) => `${month}: on ${evening} the moon sets before the sun in Jakarta, so ${before} is counted as ${days} days.`,

  viewsTitle: 'Different views on calculation',
  viewsText: 'The words “faqduru lah” in Bukhari 1906 are understood in two ways. Most scholars read them as: complete 30 days. Some read them as: estimate it by calculation. The hadith above is also part of this discussion.',
  views: [
    { title: 'Sighting', text: 'The month is set by seeing the crescent. If it is not seen, the month is completed as 30 days.' },
    { title: 'Sighting, supported by calculation', text: 'Calculation shows when and where to look and helps to check testimony. The decision still rests on sighting.' },
    { title: 'Calculation', text: 'The month is set by calculation, using agreed criteria.' },
  ],
  viewsEnd: 'This app only calculates. It does not choose between these views or set the days of worship.',

  faqTitle: 'Common questions',
  faq: [
    ['Are the results official?', 'No. All results are calculated by this app and are not official Kemenag data. For fasting, Eid al-Fitr and Eid al-Adha, follow the official announcement.'],
    ['Why can the date differ from another calendar?', 'Calendars can use different methods, limits and locations. This app calculates for one city, while official decisions in Indonesia consider the whole country.'],
    ['Which method should I use?', 'Use Ephemeris for a more exact position of the crescent. Use Classical to study or check calculation from tables.'],
    ['Why is the Classical limit 7°?', 'It follows the view of Habib Uthman bin Yahya. The worksheet this app is based on multiplies the crescent height by 1°05′ before comparing it with 7, and the app does the same. So on the height itself the limit is about 6°28′. You can change the limit in the settings.'],
    ['What do 3° and 6.4° mean?', 'These are the MABIMS criteria. At sunset the crescent must be at least 3° above the horizon, and the angle between the moon and the sun (elongation) at least 6.4°. In this app the height is measured to the centre of the moon, without refraction, and the elongation is taken from the centre of the earth.'],
    ['How exact is it?', 'For 1448 H, Ephemeris conjunctions are within 10 seconds of NASA JPL data, and heights within 30 arc seconds. The Classical method is an estimate: conjunctions average about 1 hour early and can be off by up to about 2.5 hours.'],
    ['Why does a Hijri date begin at sunset?', 'In the Hijri calendar the night comes before its day. So 1 Ramadan begins at sunset the evening before. The date in the report is the first daytime.'],
    ['Can I change the city or the limits?', 'Yes. In the Ephemeris method, choose one of 18 cities and change the minimum height or elongation. The page address changes too, so you can save or share it.'],
    ['How do I save a PDF?', 'Press “Save PDF”, then choose “Save as PDF” in the print window.'],
    ['Do I need an account?', 'No. All calculation runs in your browser. The app only saves your language choice on your device.'],
  ],

  endTitle: 'See this year’s month starts',
  end: 'For fasting and Eid, always follow the official announcement.',
  photos: 'Photos from Unsplash:',
  code: 'Source code on GitHub',
}

const ar: HomeText = {
  title: 'متى يبدأ الشهر الهجري؟',
  lead: 'احسب موضع الهلال وبداية كل شهر، ثم راجع خطوات الحساب بنفسك.',
  open: 'افتح التطبيق',
  toHow: 'طريقة الاستعمال',
  toDalil: 'اقرأ الأدلة',

  nextTitle: (month) => `هلال ${month}`,
  evening: 'ليلة التحري',
  starts: 'البداية المتوقعة للشهر',
  seen: (place) => `السماء الغربية منذ المغرب من ${place}.`,
  play: 'شغّل حركة الهلال',
  stop: 'إيقاف',
  notOfficial: 'هذه الأرقام محسوبة في التطبيق، وليست بيانات رسمية من وزارة الشؤون الدينية الإندونيسية (Kemenag). في العبادات اتبع الإعلان الرسمي.',
  details: 'اعرض الحساب',

  aboutTitle: 'طريقتان للحساب في تطبيق واحد',
  about: 'يحسب هذا التطبيق متى يبدأ كل شهر هجري. يمكنك استعمال طريقتين والمقارنة بين نتائجهما.',
  facts: { calc: 'طريقة الحساب', limit: 'الحد', why: 'سبب الحد' },
  methods: {
    classical: {
      calc: 'تتبع كتاب «سلم النيرين» للشيخ محمد منصور من جمباتن ليما في جاكرتا (1344 هـ / 1925 م). تُجمع الأرقام من الجداول كما يُجرى الحساب باليد. وارتفاع الهلال نصف المدة بين الاقتران والمغرب: 12 ساعة تعطي 6°.',
      limit: '7°، اتباعًا للحبيب عثمان بن يحيى مفتي بتاوي (1822–1913 م) في كتابيه «تمييز الحق» و«إيقاظ النيام».',
      why: 'يرى أن الهلال دون 7° صغير جدًا وقريب جدًا من الشمس، فلا تُقبل الشهادة برؤيته. وفي بعض الأحوال لا يُرى إلا على 8° أو أكثر.',
    },
    ephemeris: {
      calc: 'تحسب مواضع الشمس والقمر لثماني عشرة مدينة إندونيسية، وفق خطوات كتاب Ephemeris Hisab Rukyat الصادر عن Kemenag. البيانات محسوبة في التطبيق، وليست بيانات رسمية من Kemenag.',
      limit: 'الارتفاع 3° والاستطالة 6.4°. هذا معيار MABIMS الذي اتفق عليه وزراء الشؤون الدينية في بروناي دار السلام وإندونيسيا وماليزيا وسنغافورة. وتعمل به Kemenag منذ عام 2022.',
      why: 'كانت الحدود السابقة: ارتفاع 2° واستطالة 3° وعمر القمر 8 ساعات. وعند تلك الحدود يكون الهلال رقيقًا جدًا وتصعب رؤيته. أما 6.4° فمصدرها سجلات رصد طويلة درسها عودة (2006).',
    },
  },
  range: (a, b) => `من سنة ${a} إلى ${b} هـ`,

  compareTitle: 'لماذا لا تصح المقارنة المباشرة بين 7° و3°',
  compare: [
    'كل حد منهما يخص حسابًا مختلفًا. وطريقة الجداول تعطي عادةً ارتفاعًا أكبر للهلال. فللسنوات من 1440 إلى 1460 هـ في جاكرتا يزيد ارتفاعها على الإفيميريس في هذا التطبيق 2.3° في المتوسط.',
    'واختلف العلماء أيضًا في حد 7°. فالشيخ محمد منصور نفسه يرى أن الهلال يمكن أن يُرى دون 7°. لذلك نذكر هنا مصدر الحساب ومصدر الحد منفصلين، ويمكنك تغيير الحد.',
  ],
  compareExample: (month) => `ارتفاع هلال ${month} في جاكرتا، في الليلة نفسها`,
  limitAt: (deg) => `الحد ${deg}`,
  sourcesTitle: 'مصادر شرح الطريقتين',
  sourcesNote: 'لم نطلع على الكتب الأصلية مباشرة. والشرح أعلاه مأخوذ من الدراسات الآتية وما نقلته من نصوص.',
  sources: { sullam: 'سلم النيرين', seven: 'حد 7°', mabims: 'معيار MABIMS' },

  howTitle: 'طريقة الاستعمال',
  steps: [
    { title: 'اختر الطريقة والسنة والمدينة', text: 'الإعدادات في أعلى كل صفحة. اختيار المدينة متاح في طريقة الإفيميريس.' },
    { title: 'اقرأ تقرير السنة', text: 'يعرض تبويب «التقرير» ارتفاع الهلال وبداية كل شهر. الخط الأحمر هو الحد.' },
    { title: 'افتح التقويم', text: 'لتبويب «التقويم» شكلان: السنة في صفحة واحدة، أو تقويم حائط من 12 صفحة.' },
    { title: 'راجع الحساب', text: 'يعرض تبويب «الحساب» كل خطوة، مع اتجاه الهلال وموضعه وشكله.' },
  ],
  stepLinks: ['اختر الإعدادات', 'افتح التقرير', 'افتح التقويم', 'افتح الحساب'],
  pdf: 'يمكن حفظ كل صفحات التطبيق بصيغة PDF. اضغط «حفظ PDF» في الصفحة.',

  dalilTitle: 'أدلة الهلال والرؤية والحساب',
  dalilNote: 'المعاني هنا ملخصات قصيرة كُتبت لهذا التطبيق، وليست تفسيرًا معتمدًا ولا فتوى. راجع المصادر، واسأل عالمًا تثق به.',
  meaning: 'المعنى',
  general: 'الشمس والقمر والوقت',
  generalText: 'تتحدث هذه الآيات عن سير القمر وحساب الوقت عمومًا. وقد اختلف العلماء في تطبيقها على بداية الشهر.',
  occasions: { 9: 'بدء صيام رمضان', 10: 'انتهاء الصيام: عيد الفطر', 12: 'عيد الأضحى' },
  skyMeets: (month, evening, height) => `${month}: مساء ${evening} يكون ارتفاع الهلال في جاكرتا ${height}. الحدود مستوفاة، فيبدأ الشهر الجديد ذلك المساء.`,
  skyLow: (month, evening, height, before, days) => `${month}: مساء ${evening} يكون ارتفاع الهلال في جاكرتا ${height}. الحدود غير مستوفاة، فيُحسب شهر ${before} ${days} يومًا.`,
  skySet: (month, evening, before, days) => `${month}: مساء ${evening} يغرب القمر قبل الشمس في جاكرتا، فيُحسب شهر ${before} ${days} يومًا.`,

  viewsTitle: 'اختلاف الآراء في الحساب',
  viewsText: 'فُهمت عبارة «فاقدروا له» في حديث البخاري 1906 على وجهين. فهمها أكثر العلماء: أكملوا ثلاثين يومًا، وفهمها بعضهم: قدّروه بالحساب. والحديث المذكور أعلاه جزء من هذا النقاش أيضًا.',
  views: [
    { title: 'الرؤية', text: 'يثبت الشهر برؤية الهلال. فإن لم يُر أُكمل الشهر ثلاثين يومًا.' },
    { title: 'الرؤية مع الاستعانة بالحساب', text: 'يبين الحساب وقت التحري وجهته، ويساعد في فحص الشهادة. ويبقى القرار للرؤية.' },
    { title: 'الحساب', text: 'يثبت الشهر بالحساب وفق معيار متفق عليه.' },
  ],
  viewsEnd: 'هذا التطبيق يحسب فقط. لا يرجح رأيًا على آخر، ولا يحدد أيام العبادة.',

  faqTitle: 'أسئلة شائعة',
  faq: [
    ['هل النتائج رسمية؟', 'لا. كل النتائج محسوبة في هذا التطبيق، وليست بيانات رسمية من Kemenag. في الصيام وعيد الفطر وعيد الأضحى اتبع الإعلان الرسمي.'],
    ['لماذا قد يختلف التاريخ عن تقويم آخر؟', 'قد تختلف التقاويم في الطريقة والحدود والموقع. يحسب هذا التطبيق لمدينة واحدة، أما القرار الرسمي في إندونيسيا فيراعي البلاد كلها.'],
    ['أي طريقة أستعمل؟', 'استعمل الإفيميريس لمعرفة موضع الهلال بدقة أكبر. واستعمل الطريقة الكلاسيكية لدراسة الحساب بالجداول أو مراجعته.'],
    ['لماذا حد الطريقة الكلاسيكية 7°؟', 'يتبع هذا الحد رأي الحبيب عثمان بن يحيى. وورقة العمل التي بُني عليها التطبيق تضرب ارتفاع الهلال في 1°05′ قبل مقارنته بالعدد 7، والتطبيق يفعل ذلك أيضًا. فيكون الحد على الارتفاع نفسه نحو 6°28′. ويمكنك تغيير الحد في الإعدادات.'],
    ['ما معنى 3° و6.4°؟', 'هذا معيار MABIMS. عند المغرب يجب ألا يقل ارتفاع الهلال فوق الأفق عن 3°، وألا تقل الزاوية بين القمر والشمس (الاستطالة) عن 6.4°. في هذا التطبيق يقاس الارتفاع إلى مركز القمر دون انكسار، وتُحسب الاستطالة من مركز الأرض.'],
    ['ما مدى دقة النتائج؟', 'لسنة 1448 هـ لا يزيد فرق وقت الاقتران في الإفيميريس على 10 ثوانٍ مقارنة ببيانات NASA JPL، ولا يزيد فرق الارتفاع على 30 ثانية قوسية. أما الطريقة الكلاسيكية فتقديرية: يتقدم الاقتران فيها نحو ساعة في المتوسط، وقد يصل الخطأ إلى نحو ساعتين ونصف.'],
    ['لماذا يبدأ التاريخ الهجري عند المغرب؟', 'في التقويم الهجري يسبق الليل نهاره. لذلك يبدأ 1 رمضان عند مغرب اليوم السابق. والتاريخ في التقرير هو أول نهار.'],
    ['هل يمكنني تغيير المدينة أو الحدود؟', 'نعم. في طريقة الإفيميريس اختر واحدة من 18 مدينة، وغيّر أدنى ارتفاع أو استطالة. يتغير عنوان الصفحة أيضًا، فيمكنك حفظه أو مشاركته.'],
    ['كيف أحفظ ملف PDF؟', 'اضغط «حفظ PDF»، ثم اختر «حفظ بتنسيق PDF» في نافذة الطباعة.'],
    ['هل أحتاج إلى حساب مستخدم؟', 'لا. تجري كل العمليات في متصفحك. ولا يحفظ التطبيق إلا اختيار اللغة على جهازك.'],
  ],

  endTitle: 'اعرف بدايات شهور هذه السنة',
  end: 'في الصيام والعيدين اتبع الإعلان الرسمي دائمًا.',
  photos: 'الصور من Unsplash:',
  code: 'الشيفرة المصدرية على GitHub',
}

export const HOME_TEXT: Record<Lang, HomeText> = { id, en, ar }
