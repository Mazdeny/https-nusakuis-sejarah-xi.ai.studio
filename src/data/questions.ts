import { ChapterId, ChapterMeta, Question } from '../types';

export const HERO_IMAGE_URL = '/src/assets/images/hero_nusantara_atlas_1798214680933.jpg';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'pergerakan',
    number: '01',
    title: 'Sumpah Pemuda & Puncak Pergerakan',
    shortTitle: 'Pergerakan Nasional',
    period: '1928 – 1942',
    summary:
      'Dari Kongres Pemuda II, lagu kebangsaan Indonesia Raya, hingga strategi kooperatif di Volksraad dan tuntutan GAPI.',
    imageUrl: '/src/assets/images/topic_youth_pledge_1798214683567.jpg',
    imageAlt: 'Ilustrasi biola, kacamata, dan buku catatan tua di dekat jendela klasik sebagai simbol Sumpah Pemuda 1928',
  },
  {
    id: 'jepang',
    number: '02',
    title: 'Pendudukan Jepang di Indonesia',
    shortTitle: 'Pendudukan Jepang',
    period: '1942 – 1945',
    summary:
      'Perjanjian Kalijati, pembagian wilayah militer, organisasi bentukan Jepang, perlawanan rakyat, dan pembentukan BPUPKI.',
    imageUrl: '/src/assets/images/topic_japanese_era_1798214681683.jpg',
    imageAlt: 'Ilustrasi lentera kuningan dan dokumen arsip tua berbayang bambu simbol era pendudukan Jepang 1942-1945',
    cropFrame: true,
  },
  {
    id: 'proklamasi',
    number: '03',
    title: 'Proklamasi & Pembentukan Negara',
    shortTitle: 'Proklamasi 1945',
    period: 'Agustus 1945',
    summary:
      'Peristiwa Rengasdengklok, perumusan teks di rumah Laksamana Maeda, pembacaan proklamasi, hingga sidang PPKI I–III.',
    imageUrl: '/src/assets/images/topic_proclamation_1945_1798214682951.jpg',
    imageAlt: 'Ilustrasi beranda rumah klasik dengan mikrofon berdiri dan kain merah putih di bawah cahaya pagi',
  },
  {
    id: 'mempertahankan',
    number: '04',
    title: 'Perjuangan Mempertahankan Kemerdekaan',
    shortTitle: 'Revolusi Fisik & Diplomasi',
    period: '1945 – 1949',
    summary:
      'Pertempuran 10 November, Serangan Umum 1 Maret, diplomasi Linggarjati, Renville, Roem-Royen, hingga KMB 1949.',
    imageUrl: '/src/assets/images/topic_defense_1949_1798214683684.jpg',
    imageAlt: 'Ilustrasi lampu meja kuningan, pena, map perjanjian diplomasi bertali merah, dan jam saku kuno',
  },
];

export const CHAPTER_MAP: Record<ChapterId, ChapterMeta> = CHAPTERS.reduce(
  (acc, ch) => {
    acc[ch.id] = ch;
    return acc;
  },
  {} as Record<ChapterId, ChapterMeta>
);

export const QUESTIONS: Question[] = [
  // BAB 01: Sumpah Pemuda & Puncak Pergerakan (1928–1942)
  {
    id: 'p1',
    chapterId: 'pergerakan',
    yearLabel: '1928',
    difficulty: 'Mudah',
    question: 'Siapakah tokoh yang memimpin jalannya Kongres Pemuda II pada 27–28 Oktober 1928 di Batavia?',
    options: [
      'Sugondo Djojopuspito',
      'Mohammad Tabrani',
      'Djoko Marsaid',
      'Muhammad Yamin',
    ],
    correctIndex: 0,
    hint: 'Ia berasal dari organisasi PPPI (Perhimpunan Pelajar-Pelajar Indonesia).',
    explanation:
      'Sugondo Djojopuspito dari PPPI terpilih sebagai ketua Kongres Pemuda II, didampingi Djoko Marsaid (Jong Java) sebagai wakil ketua dan Muhammad Yamin sebagai sekretaris.',
  },
  {
    id: 'p2',
    chapterId: 'pergerakan',
    yearLabel: '1928',
    difficulty: 'Mudah',
    question: 'Pada penutupan Kongres Pemuda II di gedung Kramat Raya 106, W.R. Supratman memperdengarkan lagu "Indonesia Raya" dengan cara ...',
    options: [
      'Dinyanyikan paduan suara Jong Java',
      'Dimainkan dengan biola secara instrumental',
      'Diiringi gamelan Jawa dan suling Sunda',
      'Disiarkan melalui pemancar radio NIROM',
    ],
    correctIndex: 1,
    hint: 'Cara ini dipilih agar tidak memancing pembubaran dari polisi kolonial Belanda.',
    explanation:
      'Untuk menghindari larangan polisi Hindia Belanda terhadap lirik "merdeka", W.R. Supratman memainkan melodi Indonesia Raya secara instrumental menggunakan biola pada malam 28 Oktober 1928.',
  },
  {
    id: 'p3',
    chapterId: 'pergerakan',
    yearLabel: '1936',
    difficulty: 'Sedang',
    question: 'Isi utama dari Petisi Sutarjo yang diajukan ke Volksraad pada 15 Juli 1936 adalah permohonan untuk ...',
    options: [
      'Membubarkan sekolah-sekolah milik kolonial Belanda',
      'Mengadakan konferensi penentuan pemerintahan sendiri dalam lingkungan Kerajaan Belanda',
      'Menghapus seluruh pajak hasil bumi di Pulau Jawa dan Sumatra',
      'Menjadikan bahasa Melayu sebagai bahasa resmi tunggal di Parlemen Belanda',
    ],
    correctIndex: 1,
    hint: 'Petisi ini mengusulkan status otonomi dalam jangka waktu 10 tahun.',
    explanation:
      'Petisi Sutarjo mengusulkan diadakannya konferensi antara wakil Indonesia dan Belanda untuk merancang status otonomi (pemerintahan sendiri) Indonesia dalam kurun 10 tahun, namun akhirnya ditolak Ratu Wilhelmina pada 1938.',
  },
  {
    id: 'p4',
    chapterId: 'pergerakan',
    yearLabel: '1939',
    difficulty: 'Mudah',
    question: 'Semboyan utama yang digaungkan oleh Gabungan Politik Indonesia (GAPI) sebagai bentuk perjuangan kooperatif adalah ...',
    options: [
      'Indonesia Merdeka Sekarang',
      'Indonesia Berparlemen',
      'Satu Nusa, Satu Bangsa',
      'Rawe-Rawe Rantas, Malang-Malang Putung',
    ],
    correctIndex: 1,
    hint: 'Semboyan ini menuntut dibentuknya badan perwakilan rakyat yang sejati, bukan sekadar dewan penasihat.',
    explanation:
      'GAPI yang didirikan pada 21 Mei 1939 mengusung tuntutan "Indonesia Berparlemen" agar bangsa Indonesia memiliki wakil rakyat yang bertanggung jawab penuh terhadap masyarakatnya di tengah ancaman Perang Dunia II.',
  },
  {
    id: 'p5',
    chapterId: 'pergerakan',
    yearLabel: '1935',
    difficulty: 'Sedang',
    question: 'Organisasi Parindra (Partai Indonesia Raya) lahir dari hasil fusi (penggabungan) dua organisasi, yaitu ...',
    options: [
      'Indische Partij dan Sarekat Islam',
      'Budi Utomo dan Persatuan Bangsa Indonesia (PBI)',
      'PNI Baru dan Partindo',
      'Gerindo dan Muhammadiyah',
    ],
    correctIndex: 1,
    hint: 'Salah satu organisasinya adalah pelopor pergerakan nasional tahun 1908.',
    explanation:
      'Pada Desember 1935, Budi Utomo bergabung dengan Persatuan Bangsa Indonesia (PBI) pimpinan dr. Soetomo membentuk Parindra yang menempuh jalur kooperatif di Volksraad.',
  },
  {
    id: 'p6',
    chapterId: 'pergerakan',
    yearLabel: '1933',
    difficulty: 'Sulit',
    question: 'Fraksi Nasional di Volksraad yang dipimpin oleh Mohammad Husni Thamrin dibentuk dengan tujuan utama untuk ...',
    options: [
      'Menyokong kebijakan politik etis sepenuhnya',
      'Menjamin tercapainya kemerdekaan Indonesia dalam waktu singkat melalui perjuangan parlementer',
      'Mengirimkan tentara sukarela Indonesia ke Eropa',
      'Mengakhiri keberadaan seluruh surat kabar berbahasa Melayu',
    ],
    correctIndex: 1,
    hint: 'Fraksi ini beranggotakan sepuluh tokoh nasionalis moderat di dewan rakyat kolonial.',
    explanation:
      'Fraksi Nasional didirikan pada 27 Januari 1930 di Batavia oleh M.H. Thamrin untuk menyatukan wakil-wakil bangsa Indonesia di Volksraad agar memperjuangkan kemerdekaan nasional melalui jalur konstitusional.',
  },
  {
    id: 'p7',
    chapterId: 'pergerakan',
    yearLabel: '1928',
    difficulty: 'Sedang',
    question: 'Di gedung manakah sesi ketiga (penutupan) Kongres Pemuda II dan pembacaan ikrar Sumpah Pemuda dilaksanakan?',
    options: [
      'Gedung Katholieke Jongenlingen Bond, Lapangan Banteng',
      'Gedung Oost-Java Bioscoop, Koningsplein Noord',
      'Gedung Indonesische Clubgebouw, Jalan Kramat Raya 106',
      'Gedung Stovia, Jalan Abdul Rahman Saleh',
    ],
    correctIndex: 2,
    hint: 'Kini tempat bersejarah ini dikenal sebagai Museum Sumpah Pemuda di Jakarta Pusat.',
    explanation:
      'Kongres Pemuda II berlangsung di tiga lokasi: rapat pertama di KJB, rapat kedua di Oost-Java Bioscoop, dan rapat ketiga sekaligus pembacaan Sumpah Pemuda di Indonesische Clubgebouw (Kramat Raya 106).',
  },
  {
    id: 'p8',
    chapterId: 'pergerakan',
    yearLabel: '1932',
    difficulty: 'Sulit',
    question: 'Mengapa pemerintah kolonial Belanda mengeluarkan Ordonansi Sekolah Liar (Wilde Scholen Ordonnantie) pada tahun 1932?',
    options: [
      'Untuk memperbanyak jumlah sekolah pribumi di desa terpencil',
      'Untuk membatasi dan mengawasi sekolah swasta nasional seperti Taman Siswa',
      'Untuk mewajibkan siswa mempelajari budaya Jepang',
      'Untuk menutup seluruh sekolah milik misi keagamaan Eropa',
    ],
    correctIndex: 1,
    hint: 'Ki Hajar Dewantara memimpin aksi penolakan terbuka terhadap aturan ini.',
    explanation:
      'Ordonansi Sekolah Liar dibuat untuk mengekang sekolah-sekolah nasionalis seperti Taman Siswa yang dinilai menanamkan semangat antikolonial. Protes keras kaum pergerakan memaksa aturan ini dicabut pada Februari 1933.',
  },

  // BAB 02: Pendudukan Jepang di Indonesia (1942–1945)
  {
    id: 'j1',
    chapterId: 'jepang',
    yearLabel: '1942',
    difficulty: 'Mudah',
    question: 'Perjanjian yang menandai penyerahan tanpa syarat Hindia Belanda kepada tentara Jepang pada 8 Maret 1942 adalah ...',
    options: [
      'Perjanjian Linggarjati',
      'Perjanjian Kalijati',
      'Perjanjian Tuntang',
      'Perjanjian Renville',
    ],
    correctIndex: 1,
    hint: 'Ditandatangani di sebuah pangkalan udara dekat Subang, Jawa Barat.',
    explanation:
      'Dalam Perjanjian Kalijati (8 Maret 1942), Letjen Hein ter Poorten atas nama Sekutu di Hindia Belanda menyerah tanpa syarat kepada Letjen Hitoshi Imamura dari Jepang.',
  },
  {
    id: 'j2',
    chapterId: 'jepang',
    yearLabel: '1942',
    difficulty: 'Sedang',
    question: 'Pada masa pendudukan Jepang, wilayah Kalimantan, Sulawesi, Maluku, dan Nusa Tenggara berada di bawah kendali militer ...',
    options: [
      'Tentara ke-16 Angkatan Darat (Rikugun) yang berpusat di Jakarta',
      'Tentara ke-25 Angkatan Darat (Rikugun) yang berpusat di Bukittinggi',
      'Armada Selatan II Angkatan Laut (Kaigun) yang berpusat di Makassar',
      'Armada Pasifik Utara yang berpusat di Surabaya',
    ],
    correctIndex: 2,
    hint: 'Kawasan timur Indonesia banyak memiliki pelabuhan laut strategis.',
    explanation:
      'Jepang membagi Indonesia menjadi tiga wilayah militer: Jawa–Madura (Tentara ke-16 AD, Jakarta), Sumatra (Tentara ke-25 AD, Bukittinggi), serta Indonesia Timur & Kalimantan (Armada Selatan II AL, Makassar).',
  },
  {
    id: 'j3',
    chapterId: 'jepang',
    yearLabel: '1943',
    difficulty: 'Mudah',
    question: 'Empat tokoh nasional yang dikenal sebagai "Empat Serangkai" pemimpin organisasi Putera adalah ...',
    options: [
      'Soekarno, Moh. Hatta, Ki Hajar Dewantara, dan K.H. Mas Mansyur',
      'Soekarno, Sutan Sjahrir, Tan Malaka, dan Amir Sjarifuddin',
      'Moh. Hatta, Agus Salim, Achmad Soebardjo, dan Radjiman Wedyodiningrat',
      'Ki Hajar Dewantara, Douwes Dekker, Cipto Mangunkusumo, dan Dr. Soetomo',
    ],
    correctIndex: 0,
    hint: 'Gabungan tokoh nasionalis, pendidik Taman Siswa, dan ulama besar.',
    explanation:
      'Putera (Pusat Tenaga Rakyat) dibentuk Jepang pada 16 April 1943 untuk menggantikan Gerakan 3A dan dipimpin oleh Empat Serangkai: Soekarno, Moh. Hatta, Ki Hajar Dewantara, dan K.H. Mas Mansyur.',
  },
  {
    id: 'j4',
    chapterId: 'jepang',
    yearLabel: '1945',
    difficulty: 'Mudah',
    question: 'Perlawanan bersenjata tentara PETA di Blitar pada 14 Februari 1945 terhadap Jepang dipimpin oleh ...',
    options: [
      'K.H. Zainal Mustafa',
      'Teuku Abdul Jalil',
      'Supriyadi',
      'H. Madriyas',
    ],
    correctIndex: 2,
    hint: 'Ia menjabat sebagai Shodancho (komandan peleton) PETA di Blitar.',
    explanation:
      'Shodancho Supriyadi memimpin pemberontakan PETA Blitar karena tidak tahan melihat penderitaan rakyat akibat romusha dan perlakuan kasar perwira Jepang terhadap prajurit pribumi.',
  },
  {
    id: 'j5',
    chapterId: 'jepang',
    yearLabel: '1944',
    difficulty: 'Sedang',
    question: 'Perlawanan rakyat di Singaparna, Tasikmalaya pada Februari 1944 dipicu terutama oleh penolakan terhadap kewajiban ...',
    options: [
      'Menyerahkan senjata pusaka ke markas Kenpeitai',
      'Melakukan seikerei (membungkuk ke arah matahari terbit)',
      'Mengikuti wajib militer Heiho di luar pulau',
      'Menghapus pelajaran berhitung di madrasah',
    ],
    correctIndex: 1,
    hint: 'Ritual ini dinilai bertentangan dengan akidah Islam oleh K.H. Zainal Mustafa.',
    explanation:
      'K.H. Zainal Mustafa bersama santri Pesantren Sukamanah di Singaparna menentang praktik seikerei karena dianggap menyerupai penyembahan terhadap kaisar dan dewa matahari.',
  },
  {
    id: 'j6',
    chapterId: 'jepang',
    yearLabel: '1943',
    difficulty: 'Sedang',
    question: 'Perbedaan mendasar antara Heiho dan PETA yang dibentuk pemerintah pendudukan Jepang adalah ...',
    options: [
      'Heiho dipimpin perwira Indonesia, sedangkan PETA dipimpin perwira Belanda',
      'Heiho menjadi bagian langsung tentara Jepang, sedangkan PETA merupakan satuan sukarela dengan perwira dari bangsa Indonesia',
      'Heiho hanya bertugas di Jawa, sedangkan PETA dikirim ke front Pasifik',
      'PETA hanya diisi pelajar perempuan, sedangkan Heiho diisi ulama',
    ],
    correctIndex: 1,
    hint: 'Salah satu organisasi ini kelak menjadi cikal bakal perwira TNI.',
    explanation:
      'Heiho adalah pembantu prajurit yang dilebur langsung dalam unit militer Jepang (dan banyak dikirim ke luar negeri), sedangkan PETA adalah tentara sukarela pembela tanah air dengan jenjang perwira pribumi (Daidancho, Chudancho, Shodancho).',
  },
  {
    id: 'j7',
    chapterId: 'jepang',
    yearLabel: '1944',
    difficulty: 'Sulit',
    question: 'Janji kemerdekaan "di kemudian hari" yang diucapkan Perdana Menteri Kuniaki Koiso pada 7 September 1944 bertujuan untuk ...',
    options: [
      'Menyerahkan pemerintahan Indonesia secara langsung pada 1944',
      'Menarik simpati dan bantuan rakyat Indonesia setelah Jepang terdesak di Perang Pasifik',
      'Memenuhi tuntutan resmi dari PBB',
      'Mengakui kedaulatan Republik Indonesia Serikat',
    ],
    correctIndex: 1,
    hint: 'Pada pertengahan 1944 Jepang baru saja kalah besar di Kepulauan Saipan.',
    explanation:
      'Setelah kekalahan beruntun di Perang Pasifik (termasuk jatuhnya Saipan), PM Koiso menyampaikan janji kemerdekaan agar rakyat Indonesia tidak memberontak dan tetap membantu pertahanan Jepang melawan Sekutu.',
  },
  {
    id: 'j8',
    chapterId: 'jepang',
    yearLabel: '1945',
    difficulty: 'Mudah',
    question: 'Sidang pertama BPUPKI (29 Mei – 1 Juni 1945) yang diketuai dr. K.R.T. Radjiman Wedyodiningrat berfokus membahas ...',
    options: [
      'Bentuk kabinet pertama dan pembagian provinsi',
      'Rumusan dasar negara Indonesia merdeka',
      'Pengangkatan presiden dan wakil presiden',
      'Strategi pertempuran menghadapi Sekutu',
    ],
    correctIndex: 1,
    hint: 'Moh. Yamin, Soepomo, dan Soekarno menyampaikan pidato gagasan penting di sidang ini.',
    explanation:
      'Sidang pertama BPUPKI khusus membahas rumusan dasar negara. Pada 1 Juni 1945, Soekarno menyampaikan pidato yang memperkenalkan istilah Pancasila.',
  },

  // BAB 03: Proklamasi Kemerdekaan & Pembentukan Pemerintahan (1945)
  {
    id: 'pr1',
    chapterId: 'proklamasi',
    yearLabel: '1945',
    difficulty: 'Mudah',
    question: 'Mengapa golongan pemuda membawa Soekarno dan Moh. Hatta ke Rengasdengklok pada dini hari 16 Agustus 1945?',
    options: [
      'Untuk menyusun UUD 1945 bersama delegasi Jepang',
      'Untuk menjauhkan keduanya dari pengaruh Jepang dan mendesak proklamasi segera dilaksanakan',
      'Untuk menghadiri upacara penyerahan senjata dari PETA Karawang',
      'Untuk menyembunyikan naskah asli Piagam Jakarta',
    ],
    correctIndex: 1,
    hint: 'Golongan pemuda ingin kemerdekaan berasal dari kekuatan bangsa sendiri, bukan hadiah Jepang.',
    explanation:
      'Golongan pemuda (seperti Wikana, Sukarni, dan Chaerul Saleh) mengamankan Soekarno-Hatta ke Rengasdengklok agar terlepas dari tekanan maupun tipu daya Jepang, sehingga proklamasi dinyatakan secepatnya tanpa menunggu sidang PPKI.',
  },
  {
    id: 'pr2',
    chapterId: 'proklamasi',
    yearLabel: '1945',
    difficulty: 'Mudah',
    question: 'Rumusan teks Proklamasi Kemerdekaan Indonesia pada malam 16–17 Agustus 1945 disusun di kediaman ...',
    options: [
      'Jenderal Moichiro Yamamoto',
      'Laksamana Tadashi Maeda',
      'Jenderal Hitoshi Imamura',
      'Mayor Jenderal Otoshi Nishimura',
    ],
    correctIndex: 1,
    hint: 'Rumah perwira Angkatan Laut Jepang ini berada di Jalan Imam Bonjol Nomor 1, Jakarta.',
    explanation:
      'Laksamana Tadashi Maeda meminjamkan rumahnya di Jalan Imam Bonjol 1 sebagai tempat yang aman dari gangguan Angkatan Darat Jepang (Rikugun) saat Soekarno, Hatta, dan Achmad Soebardjo merumuskan naskah proklamasi.',
  },
  {
    id: 'pr3',
    chapterId: 'proklamasi',
    yearLabel: '1945',
    difficulty: 'Sedang',
    question: 'Siapakah tokoh golongan pemuda yang mengusulkan agar teks proklamasi ditandatangani oleh Soekarno dan Hatta "atas nama bangsa Indonesia"?',
    options: [
      'Sayuti Melik',
      'Sukarni',
      'B.M. Diah',
      'Latief Hendraningrat',
    ],
    correctIndex: 1,
    hint: 'Usul ini mengatasi kebuntuan karena golongan pemuda menolak tanda tangan anggota PPKI bentukan Jepang.',
    explanation:
      'Sukarni mengusulkan agar teks proklamasi cukup ditandatangani oleh Soekarno dan Hatta atas nama bangsa Indonesia agar tidak terlihat sebagai produk PPKI yang dibentuk Jepang.',
  },
  {
    id: 'pr4',
    chapterId: 'proklamasi',
    yearLabel: '1945',
    difficulty: 'Sedang',
    question: 'Perubahan redaksi penting yang dilakukan Sayuti Melik ketika mengetik naskah proklamasi adalah mengubah kata "tempoh" menjadi "tempo" serta ...',
    options: [
      'Mengubah "Djakarta" menjadi "Batavia"',
      'Mengubah "wakil-wakil bangsa Indonesia" menjadi "Atas nama bangsa Indonesia"',
      'Menghapus kalimat kedua tentang pemindahan kekuasaan',
      'Menambahkan tanda tangan seluruh anggota BPUPKI',
    ],
    correctIndex: 1,
    hint: 'Ada juga perubahan penulisan tanggal "Djakarta, 17-8-05" menjadi "Djakarta, hari 17 boelan 8 tahoen 05".',
    explanation:
      'Sayuti Melik melakukan tiga penyempurnaan saat mengetik naskah: "tempoh" → "tempo", "wakil-wakil bangsa Indonesia" → "Atas nama bangsa Indonesia", dan format tanggal "Djakarta, hari 17 boelan 8 tahoen 05".',
  },
  {
    id: 'pr5',
    chapterId: 'proklamasi',
    yearLabel: '1945',
    difficulty: 'Mudah',
    question: 'Siapakah yang menjahit bendera pusaka Sang Saka Merah Putih untuk dikibarkan pada 17 Agustus 1945?',
    options: [
      'S.K. Trimurti',
      'Fatmawati',
      'Rahmi Hatta',
      'Maria Ulfah Santoso',
    ],
    correctIndex: 1,
    hint: 'Beliau adalah ibu negara pertama Republik Indonesia.',
    explanation:
      'Fatmawati menjahit Sang Saka Merah Putih dengan tangan dari bahan katun merah dan putih menjelang proklamasi. Bendera tersebut dikibarkan oleh Latief Hendraningrat, Suhud, dan S.K. Trimurti.',
  },
  {
    id: 'pr6',
    chapterId: 'proklamasi',
    yearLabel: '1945',
    difficulty: 'Sedang',
    question: 'Pada sidang PPKI pertama tanggal 18 Agustus 1945, perubahan penting yang disepakati pada sila pertama UUD 1945 adalah menghapus tujuh kata demi ...',
    options: [
      'Menyesuaikan dengan saran Jenderal MacArthur',
      'Menjaga persatuan dan keutuhan seluruh wilayah Indonesia yang majemuk',
      'Menyederhanakan jumlah halaman konstitusi',
      'Memenuhi syarat keanggotaan Perserikatan Bangsa-Bangsa',
    ],
    correctIndex: 1,
    hint: 'Moh. Hatta memfasilitasi musyawarah ini setelah mendapat masukan dari tokoh kawasan Indonesia Timur.',
    explanation:
      'Demi menjaga persatuan bangsa yang beragam agama, Moh. Hatta dan tokoh-tokoh Islam berjiwa besar menyepakati perubahan frasa dalam Piagam Jakarta menjadi "Ketuhanan Yang Maha Esa".',
  },
  {
    id: 'pr7',
    chapterId: 'proklamasi',
    yearLabel: '1945',
    difficulty: 'Sulit',
    question: 'Pada sidang PPKI kedua tanggal 19 Agustus 1945, wilayah Republik Indonesia yang baru lahir dibagi menjadi ...',
    options: [
      '6 provinsi dan 10 kementerian',
      '8 provinsi dan 12 kementerian negara',
      '12 provinsi dan 14 kementerian negara',
      '15 provinsi dan 8 kementerian negara',
    ],
    correctIndex: 1,
    hint: 'Jawa terbagi atas tiga provinsi, sedangkan Sumatra, Borneo, Sulawesi, Maluku, dan Sunda Kecil masing-masing satu.',
    explanation:
      'Sidang PPKI II menetapkan pembagian Indonesia menjadi 8 provinsi (Sumatra, Jawa Barat, Jawa Tengah, Jawa Timur, Borneo, Sulawesi, Maluku, dan Sunda Kecil) serta membentuk 12 kementerian dan 4 menteri negara.',
  },
  {
    id: 'pr8',
    chapterId: 'proklamasi',
    yearLabel: '1945',
    difficulty: 'Sedang',
    question: 'Lembaga ketatanegaraan yang disahkan dalam sidang PPKI ketiga tanggal 22 Agustus 1945 adalah ...',
    options: [
      'BPUPKI, PETA, dan Volksraad',
      'KNIP, PNI, dan Badan Keamanan Rakyat (BKR)',
      'MPR, DPR, dan Dewan Pertimbangan Agung',
      'TKR, PDRI, dan Kabinet Hatta',
    ],
    correctIndex: 1,
    hint: 'Tiga badan ini masing-masing menangani parlemen sementara, partai tunggal, dan keamanan rakyat.',
    explanation:
      'Sidang PPKI III (22 Agustus 1945) memutuskan pembentukan Komite Nasional Indonesia Pusat (KNIP), Partai Nasional Indonesia (PNI), dan Badan Keamanan Rakyat (BKR).',
  },

  // BAB 04: Perjuangan Mempertahankan Kemerdekaan (1945–1949)
  {
    id: 'm1',
    chapterId: 'mempertahankan',
    yearLabel: '1945',
    difficulty: 'Mudah',
    question: 'Peristiwa pertempuran besar di Surabaya yang memuncak pada 10 November 1945 dipicu oleh terbunuhnya komandan Inggris bernama ...',
    options: [
      'Mayor Jenderal E.C. Mansergh',
      'Brigadir Jenderal A.W.S. Mallaby',
      'Letnan Jenderal Sir Philip Christison',
      'Kolonel Bethel',
    ],
    correctIndex: 1,
    hint: 'Ia tewas di sekitar Jembatan Merah pada 30 Oktober 1945.',
    explanation:
      'Tewasnya Brigjen A.W.S. Mallaby pada 30 Oktober 1945 memicu ultimatum Inggris yang dipimpin Mayjen Mansergh agar rakyat Surabaya menyerahkan senjata paling lambat 10 November 1945 pagi. Penolakan rakyat melahirkan Hari Pahlawan.',
  },
  {
    id: 'm2',
    chapterId: 'mempertahankan',
    yearLabel: '1945',
    difficulty: 'Sedang',
    question: 'Taktik "Supit Urang" (mengepung dari dua sisi menyerupai capit udang) berhasil membawa kemenangan TKR dalam Pertempuran Ambarawa di bawah komando ...',
    options: [
      'Kolonel Sudirman',
      'Letkol Isdiman',
      'Kolonel A.H. Nasution',
      'Mayor Slamet Riyadi',
    ],
    correctIndex: 0,
    hint: 'Setelah kemenangannya pada 15 Desember 1945, ia diangkat menjadi Panglima Besar TKR.',
    explanation:
      'Kolonel Sudirman memimpin serangan balik menggunakan taktik Supit Urang untuk mengusir pasukan Sekutu dari Ambarawa pada 12–15 Desember 1945. Tanggal 15 Desember kini diperingati sebagai Hari Infanteri / Hari Juang TNI AD.',
  },
  {
    id: 'm3',
    chapterId: 'mempertahankan',
    yearLabel: '1946',
    difficulty: 'Mudah',
    question: 'Dalam Perundingan Linggarjati (November 1946), wilayah Republik Indonesia yang diakui secara de facto oleh Belanda meliputi ...',
    options: [
      'Seluruh wilayah bekas Hindia Belanda',
      'Jawa, Madura, dan Sumatra',
      'Jawa Tengah dan Yogyakarta saja',
      'Jawa, Sumatra, dan Kalimantan',
    ],
    correctIndex: 1,
    hint: 'Hanya tiga pulau utama yang termasuk dalam pengakuan de facto tersebut.',
    explanation:
      'Perjanjian Linggarjati menghasilkan pengakuan de facto Belanda atas wilayah RI yang mencakup Jawa, Madura, dan Sumatra, serta rencana pembentukan Republik Indonesia Serikat (RIS) bersama Belanda.',
  },
  {
    id: 'm4',
    chapterId: 'mempertahankan',
    yearLabel: '1948',
    difficulty: 'Sedang',
    question: 'Nama garis demarkasi yang memisahkan wilayah RI dan wilayah yang diduduki Belanda berdasarkan Perjanjian Renville adalah ...',
    options: [
      'Garis Wallace',
      'Garis Van Mook',
      'Garis Curzon',
      'Garis Demiliterisasi',
    ],
    correctIndex: 1,
    hint: 'Diambil dari nama Letnan Gubernur Jenderal Belanda saat itu.',
    explanation:
      'Perjanjian Renville (17 Januari 1948) sangat merugikan Indonesia karena memaksa RI mengakui Garis Van Mook dan menarik pasukan TNI dari kantong-kantong gerilya di belakang garis tersebut.',
  },
  {
    id: 'm5',
    chapterId: 'mempertahankan',
    yearLabel: '1948',
    difficulty: 'Sedang',
    question: 'Ketika ibu kota Yogyakarta diduduki Belanda dalam Agresi Militer II (19 Desember 1948), pemerintahan darurat (PDRI) dibentuk di Bukittinggi di bawah pimpinan ...',
    options: [
      'Mr. Sjafruddin Prawiranegara',
      'Mr. Assaat',
      'Amir Sjarifuddin',
      'Sri Sultan Hamengkubuwono IX',
    ],
    correctIndex: 0,
    hint: 'Mandat pembentukan PDRI dikirim melalui telegram oleh Soekarno-Hatta sesaat sebelum ditawan.',
    explanation:
      'Pembentukan PDRI oleh Mr. Sjafruddin Prawiranegara di Sumatra Barat membuktikan kepada dunia internasional bahwa pemerintahan Republik Indonesia masih eksis meskipun Soekarno-Hatta ditawan di Bangka.',
  },
  {
    id: 'm6',
    chapterId: 'mempertahankan',
    yearLabel: '1949',
    difficulty: 'Mudah',
    question: 'Tujuan utama dilancarkannya Serangan Umum 1 Maret 1949 terhadap Kota Yogyakarta yang dipimpin Letkol Soeharto adalah ...',
    options: [
      'Menangkap Gubernur Jenderal Van Mook di istana',
      'Membuktikan kepada dunia internasional dan PBB bahwa TNI dan Republik Indonesia masih kuat',
      'Mengusir seluruh pasukan Jepang yang tersisa di Jawa Tengah',
      'Membatalkan pembentukan Perserikatan Bangsa-Bangsa',
    ],
    correctIndex: 1,
    hint: 'Kota Yogyakarta berhasil dikuasai pasukan RI selama 6 jam.',
    explanation:
      'Digagas Sri Sultan Hamengkubuwono IX dan dipimpin Letkol Soeharto, Serangan Umum 1 Maret 1949 berhasil mematahkan propaganda Belanda yang mengklaim RI sudah tamat, sekaligus memperkuat posisi tawar Indonesia di sidang Dewan Keamanan PBB.',
  },
  {
    id: 'm7',
    chapterId: 'mempertahankan',
    yearLabel: '1949',
    difficulty: 'Sulit',
    question: 'Dalam Perjanjian Roem-Royen (7 Mei 1949), ketua delegasi Indonesia adalah Mohammad Roem, sedangkan pihak Belanda dipimpin oleh ...',
    options: [
      'H.J. van Mook',
      'Dr. J.H. van Royen',
      'Prof. Schermerhorn',
      'R. Abdulkadir Widjojoatmodjo',
    ],
    correctIndex: 1,
    hint: 'Kesepakatan ini membuka jalan bagi pengembalian pemerintahan RI ke Yogyakarta.',
    explanation:
      'Perjanjian Roem-Royen yang difasilitasi UNCI menghasilkan komitmen penghentian tembak-menembak, pengembalian pemerintahan RI ke Yogyakarta, dan persiapan Konferensi Meja Bundar (KMB) di Den Haag.',
  },
  {
    id: 'm8',
    chapterId: 'mempertahankan',
    yearLabel: '1949',
    difficulty: 'Sedang',
    question: 'Masalah yang ditunda penyelesaiannya selama satu tahun setelah pengakuan kedaulatan dalam Konferensi Meja Bundar (KMB) 1949 adalah status wilayah ...',
    options: [
      'Timor Leste',
      'Irian Barat (Papua)',
      'Kalimantan Utara',
      'Sulawesi Utara',
    ],
    correctIndex: 1,
    hint: 'Sengketa wilayah ini kelak memicu operasi Trikora pada tahun 1961.',
    explanation:
      'Pada penutupan KMB di Den Haag (2 November 1949), Belanda mengakui kedaulatan RIS paling lambat 30 Desember 1949 (terlaksana 27 Desember 1949), namun status Irian Barat ditunda perundingannya selama satu tahun.',
  },
];

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildQuestionDeck(mode: 'challenge' | 'chapter' | 'marathon', chapterId?: ChapterId): Question[] {
  if (mode === 'chapter' && chapterId) {
    return shuffleArray(QUESTIONS.filter((q) => q.chapterId === chapterId));
  }
  if (mode === 'marathon') {
    return shuffleArray(QUESTIONS);
  }
  // Challenge mode: 15 balanced questions across all 4 chapters (4,4,4,3 shuffled)
  const picks: Question[] = [];
  const shuffledChapters = shuffleArray(CHAPTERS);
  shuffledChapters.forEach((ch, idx) => {
    const pool = shuffleArray(QUESTIONS.filter((q) => q.chapterId === ch.id));
    picks.push(...pool.slice(0, idx < 3 ? 4 : 3));
  });
  return shuffleArray(picks);
}
