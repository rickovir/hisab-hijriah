import type { Lang } from '../i18n.ts'

const id = {
  title: 'Kapan bulan Hijriah dimulai?',
  lead: 'Hitung awal setiap bulan, lihat di mana hilal bisa terlihat di dunia, dan periksa sendiri langkah hitungannya.',
  open: 'Buka aplikasi',
  toHow: 'Cara memakai',
  toDalil: 'Dalil',
  toMap: 'Peta hilal',

  nextTitle: (month: string) => `Hilal awal ${month}`,
  evening: 'Malam rukyat',
  starts: 'Perkiraan awal bulan',
  seen: (place: string) => `Langit barat sejak magrib, dilihat dari ${place}.`,
  play: 'Putar gerak hilal',
  stop: 'Berhenti',
  notOfficial: 'Angka ini dihitung oleh aplikasi, bukan data resmi Kemenag. Untuk ibadah, ikuti pengumuman resmi.',
  details: 'Lihat perhitungannya',
  dates: 'Tanggal penting berikutnya',

  mapTitle: 'Di mana hilal bisa terlihat?',
  map: (month: string) => `Pada malam yang sama, hilal bisa terlihat di satu tempat tetapi tidak di tempat lain. Peta ini menghitungnya untuk awal ${month}, dengan anggapan langit cerah.`,
  mapNote: 'Peta ini hanya menilai kemungkinan melihat hilal. Peta ini tidak menentukan awal bulan.',
  openMap: 'Buka peta dunia',
  openCities: 'Lihat 18 kota di Indonesia',

  aboutTitle: 'Dua cara menghitung, satu aplikasi',
  about: 'Hisab Hijriah menghitung kapan setiap bulan Hijriah dimulai. Anda bisa memakai dua metode dan membandingkan hasilnya.',
  facts: { calc: 'Cara hitung', limit: 'Batas', why: 'Alasan batas', use: 'Cocok untuk' },
  methods: {
    classical: {
      calc: 'Mengikuti kitab Sullam an-Nayyirain karya Guru Muhammad Mansur dari Jembatan Lima, Jakarta (1344 H / 1925 M). Angkanya dijumlahkan dari tabel, seperti hisab dengan tangan. Tinggi hilal adalah setengah dari lama waktu antara ijtimak dan magrib: 12 jam menjadi 6°.',
      limit: '7°, mengikuti Habib Utsman bin Yahya, Mufti Betawi (1822–1913), dalam Tamyiz al-Haqq dan Iqazh an-Niyam.',
      why: 'Menurut Habib Utsman, di bawah 7° hilal terlalu kecil dan terlalu dekat dengan matahari, sehingga kesaksian melihatnya tidak diterima. Dalam sebagian keadaan, hilal baru terlihat pada 8° atau lebih.',
      use: 'Mempelajari atau memeriksa hisab dengan tabel.',
    },
    ephemeris: {
      calc: 'Menghitung posisi matahari dan bulan untuk 18 kota di Indonesia, mengikuti langkah Ephemeris Hisab Rukyat dari Kemenag. Datanya dihitung oleh aplikasi, bukan data resmi Kemenag.',
      limit: 'Tinggi 3° dan elongasi 6,4°. Ini kriteria MABIMS: kesepakatan menteri agama Brunei Darussalam, Indonesia, Malaysia, dan Singapura. Kemenag memakainya sejak 2022.',
      why: 'Batas sebelumnya adalah tinggi 2°, elongasi 3°, dan umur bulan 8 jam. Pada batas itu sabit masih sangat tipis dan sulit dilihat. Angka 6,4° berasal dari catatan rukyat jangka panjang yang dikaji Odeh (2006).',
      use: 'Melihat posisi hilal yang lebih teliti.',
    },
  },
  range: (a: number, b: number) => `Tahun ${a} sampai ${b} H`,

  compareTitle: 'Mengapa 7° dan 3° tidak bisa dibandingkan langsung',
  compare: [
    'Kedua batas itu dipakai pada hitungan yang berbeda. Metode tabel biasanya memberi tinggi hilal yang lebih besar. Untuk tahun 1440 sampai 1460 H di Jakarta, hasilnya rata-rata 2,3° lebih tinggi daripada Ephemeris di aplikasi ini.',
    'Ulama juga berbeda pendapat tentang 7°. Guru Mansur sendiri berpendapat bahwa hilal bisa dilihat di bawah 7°. Karena itu hitungan dan batasnya disebut terpisah di sini, dan Anda bisa mengubah batasnya.',
    'Lembar kerja asal aplikasi ini mengalikan tinggi hilal dengan 1°05′ sebelum membandingkannya dengan 7, dan aplikasi mengikutinya. Jadi pada tinggi hilalnya sendiri, batas metode Klasik sekitar 6°28′.',
  ],
  compareExample: (month: string) => `Tinggi hilal ${month} di Jakarta, pada malam yang sama`,
  limitAt: (deg: string) => `batas ${deg}`,
  reasons: 'Alasan batas dan sumbernya',
  sourcesTitle: 'Sumber penjelasan metode',
  sourcesNote: 'Kitab aslinya belum kami baca langsung. Penjelasan di atas diambil dari kajian dan kutipan berikut.',
  sources: { sullam: 'Sullam an-Nayyirain', seven: 'Batas 7°', mabims: 'Kriteria MABIMS' },

  howTitle: 'Cara memakai',
  steps: [
    { title: 'Pilih metode, tahun, dan kota', text: 'Pengaturannya ada di bagian atas setiap halaman. Di metode Ephemeris ada 18 kota. Batasnya juga bisa diubah.' },
    { title: 'Baca laporan setahun', text: 'Tab Laporan menampilkan tinggi hilal dan awal setiap bulan. Garis merah adalah batasnya.' },
    { title: 'Buka kalender', text: 'Tab Kalender punya dua bentuk: setahun dalam 1 halaman, atau kalender dinding 12 halaman.' },
    { title: 'Periksa hitungannya', text: 'Tab Perhitungan menampilkan setiap langkah, juga arah, letak, dan bentuk hilal.' },
  ],
  stepLinks: ['Buka laporan', 'Buka kalender', 'Buka perhitungan'],
  pdf: 'Untuk menyimpan halaman aplikasi, tekan “Simpan PDF”, lalu pilih “Simpan sebagai PDF” di jendela cetak. Pilihan Anda tersimpan di alamat halaman, jadi alamat itu bisa dibagikan.',

  dalilTitle: 'Dalil tentang hilal, rukyat, dan hisab',
  dalilNote: 'Makna di bagian ini adalah ringkasan singkat yang ditulis untuk aplikasi ini, bukan terjemahan resmi dan bukan fatwa. Periksa sumbernya, dan bertanyalah kepada ulama yang Anda percaya.',
  meaning: 'Makna',
  more: (n: number) => `Tampilkan ${n} teks lain`,
  general: 'Matahari, bulan, dan waktu',
  generalText: 'Ayat-ayat ini berbicara tentang peredaran bulan dan perhitungan waktu secara umum. Ulama berbeda pendapat tentang penerapannya untuk awal bulan.',
  occasions: { 9: 'Memulai puasa Ramadhan', 10: 'Mengakhiri puasa: Idul Fitri', 12: 'Idul Adha' },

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
    ['Mengapa peta hilal bisa berbeda dari awal bulan di laporan?', 'Keduanya menjawab pertanyaan yang berbeda. Peta memakai kriteria Odeh atau Yallop untuk menilai apakah hilal bisa dilihat. Laporan memakai batas tinggi dan elongasi untuk menentukan awal bulan. Hilal bisa memenuhi batas itu walaupun masih sulit dilihat.'],
    ['Apa arti 3° dan 6,4°?', 'Ini kriteria MABIMS. Saat magrib, tinggi hilal minimal 3° di atas ufuk, dan jarak sudut bulan dari matahari (elongasi) minimal 6,4°. Di aplikasi ini, tinggi diukur ke pusat bulan tanpa refraksi, dan elongasi dihitung dari pusat bumi.'],
    ['Seberapa teliti hasilnya?', 'Untuk 1448 H, waktu ijtimak Ephemeris berbeda paling banyak 10 detik dari data NASA JPL, dan tingginya paling banyak 30 detik busur. Metode Klasik adalah perkiraan: ijtimaknya rata-rata sekitar 1 jam lebih awal dan bisa meleset sampai sekitar 2,5 jam.'],
    ['Mengapa tanggal Hijriah dimulai saat magrib?', 'Dalam penanggalan Hijriah, malam datang sebelum siangnya. Jadi 1 Ramadhan sudah dimulai pada magrib hari sebelumnya. Tanggal di laporan adalah siang pertamanya.'],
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
  lead: 'Calculate when each month begins, see where in the world the crescent can be seen, and check every step yourself.',
  open: 'Open the app',
  toHow: 'How to use it',
  toDalil: 'Religious texts',
  toMap: 'Crescent map',

  nextTitle: (month) => `The crescent for ${month}`,
  evening: 'Evening to look',
  starts: 'Estimated month start',
  seen: (place) => `The western sky from sunset, seen from ${place}.`,
  play: 'Play the crescent’s path',
  stop: 'Stop',
  notOfficial: 'These figures are calculated by the app. They are not official Kemenag data. For worship dates, follow the official announcement.',
  details: 'See the working',
  dates: 'Next important dates',

  mapTitle: 'Where can the crescent be seen?',
  map: (month) => `On the same evening, the crescent can be seen in one place but not in another. This map calculates it for the start of ${month}, assuming clear skies.`,
  mapNote: 'The map only judges whether the crescent can be seen. It does not decide when the month starts.',
  openMap: 'Open the world map',
  openCities: 'See 18 cities in Indonesia',

  aboutTitle: 'Two methods, one app',
  about: 'Hijri Calculator works out when each Hijri month begins. You can use two methods and compare the results.',
  facts: { calc: 'How it calculates', limit: 'Limit', why: 'Reason for the limit', use: 'Good for' },
  methods: {
    classical: {
      calc: 'Follows the book Sullam an-Nayyirain by Guru Muhammad Mansur of Jembatan Lima, Jakarta (1344 H / 1925 CE). The numbers are added up from tables, as it is done by hand. The crescent height is half the time between the conjunction and sunset: 12 hours gives 6°.',
      limit: '7°, following Habib Uthman bin Yahya, Mufti of Batavia (1822–1913), in Tamyiz al-Haqq and Iqazh an-Niyam.',
      why: 'In the view of Habib Uthman, below 7° the crescent is too small and too close to the sun, so testimony of seeing it is not accepted. In some conditions it is only visible at 8° or more.',
      use: 'Studying or checking calculation from tables.',
    },
    ephemeris: {
      calc: 'Calculates the positions of the sun and moon for 18 Indonesian cities, following the steps of Kemenag’s Ephemeris Hisab Rukyat. The data are calculated by the app and are not official Kemenag data.',
      limit: 'Height 3° and elongation 6.4°. These are the MABIMS criteria, agreed by the religious affairs ministers of Brunei Darussalam, Indonesia, Malaysia and Singapore. Kemenag has used them since 2022.',
      why: 'The earlier limits were height 2°, elongation 3° and a moon age of 8 hours. At those limits the crescent is still very thin and hard to see. The figure 6.4° comes from long-term sighting records studied by Odeh (2006).',
      use: 'A more exact position of the crescent.',
    },
  },
  range: (a, b) => `Years ${a} to ${b} H`,

  compareTitle: 'Why 7° and 3° cannot be compared directly',
  compare: [
    'The two limits belong to different calculations. The table method usually gives a greater crescent height. For the years 1440 to 1460 H in Jakarta, it is on average 2.3° higher than Ephemeris in this app.',
    'Scholars also differ about 7°. Guru Mansur himself held that the crescent can be seen below 7°. That is why the calculation and the limit are credited separately here, and you can change the limit.',
    'The worksheet this app is based on multiplies the crescent height by 1°05′ before comparing it with 7, and the app does the same. So on the height itself, the Classical limit is about 6°28′.',
  ],
  compareExample: (month) => `Crescent height for ${month} in Jakarta, on the same evening`,
  limitAt: (deg) => `limit ${deg}`,
  reasons: 'Reasons for the limits, and sources',
  sourcesTitle: 'Sources for the methods',
  sourcesNote: 'We have not read the original books directly. The explanation above comes from these studies and the passages they quote.',
  sources: { sullam: 'Sullam an-Nayyirain', seven: 'The 7° limit', mabims: 'The MABIMS criteria' },

  howTitle: 'How to use it',
  steps: [
    { title: 'Choose a method, year and city', text: 'The settings are at the top of every page. The Ephemeris method has 18 cities. You can also change the limits.' },
    { title: 'Read the year report', text: 'The Report tab shows the crescent height and the start of each month. The red line is the limit.' },
    { title: 'Open the calendar', text: 'The Calendar tab has two formats: a year on one page, or a 12-page wall calendar.' },
    { title: 'Check the working', text: 'The Working tab shows every step, and the direction, position and shape of the crescent.' },
  ],
  stepLinks: ['Open the report', 'Open the calendar', 'Open the working'],
  pdf: 'To save a page of the app, press “Save PDF”, then choose “Save as PDF” in the print window. Your choices are kept in the page address, so you can share it.',

  dalilTitle: 'Texts on the crescent, sighting and calculation',
  dalilNote: 'The meanings here are short summaries written for this app. They are not an official translation or a religious ruling. Check the sources, and ask a scholar you trust.',
  meaning: 'Meaning',
  more: (n) => `Show ${n} more ${n === 1 ? 'text' : 'texts'}`,
  general: 'The sun, the moon and time',
  generalText: 'These verses speak of the moon’s course and the reckoning of time in general. Scholars differ on how they apply to the start of a month.',
  occasions: { 9: 'Beginning the Ramadan fast', 10: 'Ending the fast: Eid al-Fitr', 12: 'Eid al-Adha' },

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
    ['Why can the crescent map differ from the month start in the report?', 'They answer different questions. The map uses the Odeh or Yallop rule to judge whether the crescent can be seen. The report uses the height and elongation limits to set the month start. The crescent can meet those limits and still be hard to see.'],
    ['What do 3° and 6.4° mean?', 'These are the MABIMS criteria. At sunset the crescent must be at least 3° above the horizon, and the angle between the moon and the sun (elongation) at least 6.4°. In this app the height is measured to the centre of the moon, without refraction, and the elongation is taken from the centre of the earth.'],
    ['How exact is it?', 'For 1448 H, Ephemeris conjunctions are within 10 seconds of NASA JPL data, and heights within 30 arc seconds. The Classical method is an estimate: conjunctions average about 1 hour early and can be off by up to about 2.5 hours.'],
    ['Why does a Hijri date begin at sunset?', 'In the Hijri calendar the night comes before its day. So 1 Ramadan begins at sunset the evening before. The date in the report is the first daytime.'],
    ['Do I need an account?', 'No. All calculation runs in your browser. The app only saves your language choice on your device.'],
  ],

  endTitle: 'See this year’s month starts',
  end: 'For fasting and Eid, always follow the official announcement.',
  photos: 'Photos from Unsplash:',
  code: 'Source code on GitHub',
}

const ar: HomeText = {
  title: 'متى يبدأ الشهر الهجري؟',
  lead: 'احسب بداية كل شهر، واعرف أين يمكن أن يُرى الهلال في العالم، وراجع خطوات الحساب بنفسك.',
  open: 'افتح التطبيق',
  toHow: 'طريقة الاستعمال',
  toDalil: 'الأدلة',
  toMap: 'خريطة الهلال',

  nextTitle: (month) => `هلال ${month}`,
  evening: 'ليلة التحري',
  starts: 'البداية المتوقعة للشهر',
  seen: (place) => `السماء الغربية منذ المغرب من ${place}.`,
  play: 'شغّل حركة الهلال',
  stop: 'إيقاف',
  notOfficial: 'هذه الأرقام محسوبة في التطبيق، وليست بيانات رسمية من وزارة الشؤون الدينية الإندونيسية (Kemenag). في العبادات اتبع الإعلان الرسمي.',
  details: 'اعرض الحساب',
  dates: 'التواريخ المهمة القادمة',

  mapTitle: 'أين يمكن أن يُرى الهلال؟',
  map: (month) => `قد يُرى الهلال في مكان ولا يُرى في آخر في المساء نفسه. تحسب هذه الخريطة إمكان رؤيته لبداية ${month}، على افتراض أن السماء صافية.`,
  mapNote: 'تقدّر الخريطة إمكان رؤية الهلال فقط، ولا تحدد بداية الشهر.',
  openMap: 'افتح خريطة العالم',
  openCities: 'اعرض 18 مدينة في إندونيسيا',

  aboutTitle: 'طريقتان للحساب في تطبيق واحد',
  about: 'يحسب هذا التطبيق متى يبدأ كل شهر هجري. يمكنك استعمال طريقتين والمقارنة بين نتائجهما.',
  facts: { calc: 'طريقة الحساب', limit: 'الحد', why: 'سبب الحد', use: 'تناسب' },
  methods: {
    classical: {
      calc: 'تتبع كتاب «سلم النيرين» للشيخ محمد منصور من جمباتن ليما في جاكرتا (1344 هـ / 1925 م). تُجمع الأرقام من الجداول كما يُجرى الحساب باليد. وارتفاع الهلال نصف المدة بين الاقتران والمغرب: 12 ساعة تعطي 6°.',
      limit: '7°، اتباعًا للحبيب عثمان بن يحيى مفتي بتاوي (1822–1913 م) في كتابيه «تمييز الحق» و«إيقاظ النيام».',
      why: 'يرى الحبيب عثمان أن الهلال دون 7° صغير جدًا وقريب جدًا من الشمس، فلا تُقبل الشهادة برؤيته. وفي بعض الأحوال لا يُرى إلا على 8° أو أكثر.',
      use: 'دراسة الحساب بالجداول أو مراجعته.',
    },
    ephemeris: {
      calc: 'تحسب مواضع الشمس والقمر لثماني عشرة مدينة إندونيسية، وفق خطوات كتاب Ephemeris Hisab Rukyat الصادر عن Kemenag. البيانات محسوبة في التطبيق، وليست بيانات رسمية من Kemenag.',
      limit: 'الارتفاع 3° والاستطالة 6.4°. هذا معيار MABIMS الذي اتفق عليه وزراء الشؤون الدينية في بروناي دار السلام وإندونيسيا وماليزيا وسنغافورة. وتعمل به Kemenag منذ عام 2022.',
      why: 'كانت الحدود السابقة: ارتفاع 2° واستطالة 3° وعمر القمر 8 ساعات. وعند تلك الحدود يكون الهلال رقيقًا جدًا وتصعب رؤيته. أما 6.4° فمصدرها سجلات رصد طويلة درسها عودة (2006).',
      use: 'معرفة موضع الهلال بدقة أكبر.',
    },
  },
  range: (a, b) => `من سنة ${a} إلى ${b} هـ`,

  compareTitle: 'لماذا لا تصح المقارنة المباشرة بين 7° و3°',
  compare: [
    'كل حد منهما يخص حسابًا مختلفًا. وطريقة الجداول تعطي عادةً ارتفاعًا أكبر للهلال. فللسنوات من 1440 إلى 1460 هـ في جاكرتا يزيد ارتفاعها على الإفيميريس في هذا التطبيق 2.3° في المتوسط.',
    'واختلف العلماء أيضًا في حد 7°. فالشيخ محمد منصور نفسه يرى أن الهلال يمكن أن يُرى دون 7°. لذلك نذكر هنا مصدر الحساب ومصدر الحد منفصلين، ويمكنك تغيير الحد.',
    'ورقة العمل التي بُني عليها التطبيق تضرب ارتفاع الهلال في 1°05′ قبل مقارنته بالعدد 7، والتطبيق يفعل ذلك أيضًا. فيكون حد الطريقة الكلاسيكية على الارتفاع نفسه نحو 6°28′.',
  ],
  compareExample: (month) => `ارتفاع هلال ${month} في جاكرتا، في الليلة نفسها`,
  limitAt: (deg) => `الحد ${deg}`,
  reasons: 'أسباب الحدود ومصادرها',
  sourcesTitle: 'مصادر شرح الطريقتين',
  sourcesNote: 'لم نطلع على الكتب الأصلية مباشرة. والشرح أعلاه مأخوذ من الدراسات الآتية وما نقلته من نصوص.',
  sources: { sullam: 'سلم النيرين', seven: 'حد 7°', mabims: 'معيار MABIMS' },

  howTitle: 'طريقة الاستعمال',
  steps: [
    { title: 'اختر الطريقة والسنة والمدينة', text: 'الإعدادات في أعلى كل صفحة. وفي طريقة الإفيميريس 18 مدينة. ويمكنك أيضًا تغيير الحدود.' },
    { title: 'اقرأ تقرير السنة', text: 'يعرض تبويب «التقرير» ارتفاع الهلال وبداية كل شهر. الخط الأحمر هو الحد.' },
    { title: 'افتح التقويم', text: 'لتبويب «التقويم» شكلان: السنة في صفحة واحدة، أو تقويم حائط من 12 صفحة.' },
    { title: 'راجع الحساب', text: 'يعرض تبويب «الحساب» كل خطوة، مع اتجاه الهلال وموضعه وشكله.' },
  ],
  stepLinks: ['افتح التقرير', 'افتح التقويم', 'افتح الحساب'],
  pdf: 'لحفظ صفحة من التطبيق اضغط «حفظ PDF»، ثم اختر «حفظ بتنسيق PDF» في نافذة الطباعة. تُحفظ اختياراتك في عنوان الصفحة، فيمكنك مشاركته.',

  dalilTitle: 'أدلة الهلال والرؤية والحساب',
  dalilNote: 'المعاني هنا ملخصات قصيرة كُتبت لهذا التطبيق، وليست تفسيرًا معتمدًا ولا فتوى. راجع المصادر، واسأل عالمًا تثق به.',
  meaning: 'المعنى',
  more: (n) => (n === 1 ? 'اعرض نصًا آخر' : n === 2 ? 'اعرض نصين آخرين' : `اعرض ${n} نصوص أخرى`),
  general: 'الشمس والقمر والوقت',
  generalText: 'تتحدث هذه الآيات عن سير القمر وحساب الوقت عمومًا. وقد اختلف العلماء في تطبيقها على بداية الشهر.',
  occasions: { 9: 'بدء صيام رمضان', 10: 'انتهاء الصيام: عيد الفطر', 12: 'عيد الأضحى' },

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
    ['لماذا قد تختلف خريطة الهلال عن بداية الشهر في التقرير؟', 'لأن كلًا منهما يجيب عن سؤال مختلف. تستعمل الخريطة معيار عودة أو يالوب لتقدير إمكان رؤية الهلال، ويستعمل التقرير حدّي الارتفاع والاستطالة لتحديد بداية الشهر. وقد يستوفي الهلال الحدين وتبقى رؤيته صعبة.'],
    ['ما معنى 3° و6.4°؟', 'هذا معيار MABIMS. عند المغرب يجب ألا يقل ارتفاع الهلال فوق الأفق عن 3°، وألا تقل الزاوية بين القمر والشمس (الاستطالة) عن 6.4°. في هذا التطبيق يقاس الارتفاع إلى مركز القمر دون انكسار، وتُحسب الاستطالة من مركز الأرض.'],
    ['ما مدى دقة النتائج؟', 'لسنة 1448 هـ لا يزيد فرق وقت الاقتران في الإفيميريس على 10 ثوانٍ مقارنة ببيانات NASA JPL، ولا يزيد فرق الارتفاع على 30 ثانية قوسية. أما الطريقة الكلاسيكية فتقديرية: يتقدم الاقتران فيها نحو ساعة في المتوسط، وقد يصل الخطأ إلى نحو ساعتين ونصف.'],
    ['لماذا يبدأ التاريخ الهجري عند المغرب؟', 'في التقويم الهجري يسبق الليل نهاره. لذلك يبدأ 1 رمضان عند مغرب اليوم السابق. والتاريخ في التقرير هو أول نهار.'],
    ['هل أحتاج إلى حساب مستخدم؟', 'لا. تجري كل العمليات في متصفحك. ولا يحفظ التطبيق إلا اختيار اللغة على جهازك.'],
  ],

  endTitle: 'اعرف بدايات شهور هذه السنة',
  end: 'في الصيام والعيدين اتبع الإعلان الرسمي دائمًا.',
  photos: 'الصور من Unsplash:',
  code: 'الشيفرة المصدرية على GitHub',
}

export const HOME_TEXT: Record<Lang, HomeText> = { id, en, ar }
