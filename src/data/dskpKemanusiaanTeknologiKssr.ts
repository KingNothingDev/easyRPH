import { DskpBidang, DskpTajuk } from "./dskpMatematikTahun4";

function standardizePendidikanIslamBidang(bidangList: DskpBidang[]): DskpBidang[] {
  return bidangList.map((bidang, idx) => {
    const normalizedTitle = /^\d+(\.\d+)?\s/.test(bidang.title)
      ? bidang.title
      : `${idx + 1}.0 ${bidang.title}`;

    const expandedTajuk: DskpTajuk[] = [];
    for (const t of bidang.tajuk) {
      const isSingleExact =
        t.standardKandungan.length === 1 && t.code === t.standardKandungan[0].code;

      for (const sk of t.standardKandungan) {
        const cleanSkTitle = sk.title.startsWith(`${sk.code} `)
          ? sk.title
          : `${sk.code} ${sk.title}`;
        const tajukTitle = isSingleExact
          ? t.title.startsWith(`${sk.code} `)
            ? t.title
            : `${sk.code} ${t.title}`
          : cleanSkTitle;

        expandedTajuk.push({
          code: sk.code,
          title: tajukTitle,
          standardKandungan: [
            {
              ...sk,
              title: cleanSkTitle,
            },
          ],
        });
      }
    }

    return {
      ...bidang,
      title: normalizedTitle,
      tajuk: expandedTajuk,
    };
  });
}

export const DSKP_SEJARAH_TAHUN_4_SK: DskpBidang[] = [
  {
    id: "sej-t4-tema-awal",
    title: "TEMA: SEJARAH AWAL NEGARA",
    tajuk: [
      {
        code: "1.0",
        title: "1.0 MARI BELAJAR SEJARAH",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Pengertian Sejarah dan Kemahiran Sejarah",
            standardPembelajaran: [
              "1.1.1 Menyatakan pengertian sejarah.",
              "1.1.2 Mengenal pasti konsep masa dalam sejarah.",
              "1.1.3 Menghuraikan sumber sejarah.",
              "1.1.4 Mengaplikasikan kaedah penyelidikan sejarah.",
              "1.1.5 Menjelaskan sebab dan akibat dalam peristiwa sejarah.",
              "K1.1.6 Menyatakan kepentingan mempelajari sejarah.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Pengertian Diri dan Keluarga",
            standardPembelajaran: [
              "1.2.1 Menyatakan biodata diri.",
              "1.2.2 Menjelaskan pengertian keluarga asas dan keluarga kembangan.",
              "1.2.3 Menghuraikan peranan anggota keluarga.",
              "1.2.4 Menghuraikan perkembangan diri mengikut garis masa.",
              "K1.2.5 Menunjukkan adab yang berhemah dalam keluarga.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Sejarah Sekolah",
            standardPembelajaran: [
              "1.3.1 Menyatakan nama dan alamat sekolah.",
              "1.3.2 Mengenal pasti lokasi sekolah.",
              "1.3.3 Menjelaskan sejarah penubuhan sekolah.",
              "1.3.4 Menghuraikan maklumat sekolah yang lengkap.",
              "K1.3.5 Menerangkan kepentingan tanggungjawab murid terhadap sekolah.",
            ],
          },
          {
            code: "1.4",
            title: "1.4 Kawasan Tempat Tinggal",
            standardPembelajaran: [
              "1.4.1 Menyatakan maklumat lengkap mengenai kawasan tempat tinggal.",
              "1.4.2 Menerangkan bentuk muka bumi kawasan tempat tinggal.",
              "1.4.3 Menjelaskan sejarah tempat tinggal.",
              "1.4.4 Menghuraikan tokoh setempat di kawasan tempat tinggal.",
              "K1.4.5 Menyatakan kepentingan menjaga kemudahan awam di kawasan tempat tinggal.",
            ],
          },
        ],
      },
      {
        code: "2.0",
        title: "2.0 ZAMAN AIR BATU",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Zaman Air Batu",
            standardPembelajaran: [
              "2.1.1 Menyatakan maksud Zaman Air Batu.",
              "2.1.2 Menyenaraikan garis masa Zaman Air Batu.",
              "2.1.3 Menerangkan perubahan Zaman Air Batu Akhir.",
              "2.1.4 Menghuraikan kesan perubahan Zaman Air Batu Akhir di Asia Tenggara.",
              "K2.1.5 Menerangkan kepentingan bersyukur dengan alam ciptaan Tuhan.",
            ],
          },
        ],
      },
      {
        code: "3.0",
        title: "3.0 ZAMAN PRASEJARAH",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Kehidupan Manusia Zaman Prasejarah",
            standardPembelajaran: [
              "3.1.1 Menyatakan maksud Zaman Prasejarah.",
              "3.1.2 Memberi contoh lokasi Zaman Prasejarah di negara kita.",
              "3.1.3 Menghuraikan ciri kehidupan dari aspek kegiatan sosial dan ekonomi manusia Zaman Prasejarah.",
              "3.1.4 Menghuraikan sumbangan teknologi Zaman Prasejarah kepada kemajuan inovasi pada masa kini.",
              "K3.1.5 Menyatakan kepentingan memulihara tinggalan Zaman Prasejarah.",
            ],
          },
        ],
      },
      {
        code: "4.0",
        title: "4.0 KERAJAAN MELAYU AWAL",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Kerajaan Melayu Awal",
            standardPembelajaran: [
              "4.1.1 Menamakan Kerajaan Melayu Awal di Alam Melayu.",
              "4.1.2 Menyatakan lokasi Kerajaan Melayu Awal di Kepulauan Melayu.",
              "4.1.3 Menjelaskan hubungan diplomatik Kerajaan Melayu Awal di Kepulauan Melayu.",
              "4.1.4 Menghuraikan kegiatan ekonomi Kerajaan Melayu Awal di Kepulauan Melayu.",
              "K4.1.5 Menerangkan kepentingan menjalin hubungan diplomatik.",
            ],
          },
        ],
      },
      {
        code: "5.0",
        title: "5.0 TOKOH TERBILANG KESULTANAN MELAYU MELAKA",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Tokoh Terbilang Kesultanan Melayu Melaka",
            standardPembelajaran: [
              "5.1.1 Menyatakan struktur masyarakat Zaman Kesultanan Melayu Melaka.",
              "5.1.2 Menjelaskan maksud tokoh terbilang dalam Kesultanan Melayu Melaka.",
              "5.1.3 Mengkategorikan peranan Sultan, Bendahara dan Laksamana dalam Kesultanan Melayu Melaka.",
              "K5.1.4 Menerangkan cara menghargai keistimewaan tokoh terbilang Kesultanan Melayu Melaka.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Parameswara sebagai Pengasas Kesultanan Melayu Melaka",
            standardPembelajaran: [
              "5.2.1 Menyatakan latar belakang Parameswara sebagai pengasas Melaka.",
              "5.2.2 Menerangkan rentetan peristiwa perjalanan Parameswara dari Palembang ke Melaka.",
              "5.2.3 Menjelaskan peristiwa pembukaan Melaka.",
              "5.2.4 Menghuraikan asal usul nama Melaka daripada pelbagai sumber.",
              "K5.2.5 Menerangkan kepentingan sifat kepimpinan yang boleh dicontohi daripada tokoh.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Tun Perak sebagai Bendahara Melaka",
            standardPembelajaran: [
              "5.3.1 Menceritakan riwayat hidup Tun Perak.",
              "5.3.2 Menganalisis peranan Tun Perak sebagai Bendahara Melaka.",
              "5.3.3 Menghuraikan kebijaksanaan Tun Perak dalam membina kegemilangan Kesultanan Melayu Melaka.",
              "K5.3.4 Menggambarkan cara menyatakan penghargaan terhadap jasa dan sumbangan Tun Perak.",
            ],
          },
          {
            code: "5.4",
            title: "5.4 Hang Tuah sebagai Laksamana Melaka",
            standardPembelajaran: [
              "5.4.1 Menyatakan riwayat hidup Hang Tuah.",
              "5.4.2 Menjelaskan kualiti diri yang dimiliki Hang Tuah sebagai Laksamana Melaka.",
              "5.4.3 Menganalisis peranan Hang Tuah sebagai Laksamana Melaka.",
              "K5.4.4 Mencontohi kesetiaan Hang Tuah sebagai rakyat yang bertanggungjawab.",
            ],
          },
        ],
      },
    ],
  },
];

export const DSKP_RBT_TAHUN_4_SK: DskpBidang[] = [
  {
    id: "rbt-t4-keselamatan-asas",
    title: "BIDANG 1: KESELAMATAN DAN PENGENALAN REKA BENTUK",
    tajuk: [
      {
        code: "1.0",
        title: "1.0 KESELAMATAN BENGKEL",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Amalan Keselamatan",
            standardPembelajaran: [
              "1.1.1 Menyatakan peraturan keselamatan diri, bengkel, peralatan dan bahan.",
              "1.1.2 Menerangkan maksud simbol dan tanda keselamatan.",
              "1.1.3 Mengaplikasikan langkah-langkah yang perlu diambil sekiranya berlaku kemalangan di bengkel.",
              "1.1.4 Membincangkan amalan keselamatan di bengkel: (i) kebersihan bengkel, (ii) penyelenggaraan peralatan.",
              "1.1.5 Merumuskan kesan mengabaikan amalan keselamatan di dalam bengkel.",
            ],
          },
        ],
      },
      {
        code: "2.0",
        title: "2.0 PENGENALAN KEPADA REKA BENTUK",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Reka Bentuk",
            standardPembelajaran: [
              "2.1.1 Menerangkan maksud reka bentuk berdasarkan contoh produk sedia ada.",
              "2.1.2 Mengenal pasti kepentingan reka bentuk dalam kehidupan.",
              "2.1.3 Membincangkan laluan kerjaya dan pekerjaan dalam reka bentuk.",
              "2.1.4 Menghuraikan apresiasi reka bentuk di persekitaran.",
              "2.1.5 Memperihalkan penggunaan elemen dalam reka bentuk: garisan, rupa, bentuk, tekstur, saiz, warna, ruang dan nilai.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Reka Bentuk Produk Bertema",
            standardPembelajaran: [
              "2.2.1 Mengenal pasti jenis garisan dalam lakaran reka bentuk.",
              "2.2.2 Melakar pelbagai jenis garisan dalam reka bentuk produk.",
              "2.2.3 Menjana idea reka bentuk produk bertema menggunakan garisan dan gabungan bentuk asas.",
              "2.2.4 Melakar reka bentuk produk menggunakan garisan dan gabungan bentuk asas secara bertema.",
              "2.2.5 Menganalisis lakaran reka bentuk produk bertema yang dihasilkan.",
              "2.2.6 Menilai lakaran yang dihasilkan dan membuat penambahbaikan.",
              "2.2.7 Menghasilkan reka bentuk produk bertema mengikut lakaran yang dibuat menggunakan bahan dan alatan yang sesuai.",
              "2.2.8 Membuat persembahan reka bentuk produk bertema yang telah dihasilkan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbt-t4-teknologi-aplikasi",
    title: "BIDANG 2: APLIKASI TEKNOLOGI DAN REKA BENTUK PRODUK",
    tajuk: [
      {
        code: "3.0",
        title: "3.0 PENGENALAN KEPADA TEKNOLOGI",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Aplikasi Teknologi",
            standardPembelajaran: [
              "3.1.1 Menerangkan teknologi dan kepentingannya kepada kehidupan manusia.",
              "3.1.2 Menghuraikan penggunaan teknologi peralatan secara konvensional dan moden dalam menghasilkan sesuatu produk.",
              "3.1.3 Menjana idea bagi menghasilkan lakaran bermaklumat produk yang akan dibuat.",
              "3.1.4 Membuat lakaran reka bentuk produk bermaklumat yang akan dihasilkan.",
              "3.1.5 Menilai maklumat pada lakaran dan membuat penambahbaikan.",
              "3.1.6 Mengira kos bahan bagi reka bentuk produk yang akan dihasilkan.",
              "3.1.7 Menghasilkan produk dengan menggunakan teknologi yang dipilih.",
              "3.1.8 Membentangkan produk yang dihasilkan dengan menggunakan pelbagai media.",
            ],
          },
        ],
      },
      {
        code: "4.0",
        title: "4.0 REKA BENTUK PEMBUNGKUSAN",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Reka Bentuk Pembungkusan Produk",
            standardPembelajaran: [
              "4.1.1 Menghubung kait pembungkusan sedia ada dengan reka bentuk pembungkusan.",
              "4.1.2 Menyenaraikan ciri pembungkusan yang baik mengikut kategori produk.",
              "4.1.3 Menerangkan kepentingan reka bentuk pembungkusan produk.",
              "4.1.4 Menjana idea bagi menghasilkan lakaran bermaklumat reka bentuk pembungkusan produk.",
              "4.1.5 Membuat lakaran bermaklumat reka bentuk pembungkusan produk yang akan dihasilkan.",
              "4.1.6 Menghuraikan lakaran reka bentuk pembungkusan produk yang akan dihasilkan.",
              "4.1.7 Menilai lakaran dan membuat penambahbaikan.",
              "4.1.8 Mengira kos bahan bagi reka bentuk pembungkusan produk yang akan dihasilkan.",
              "4.1.9 Menghasilkan reka bentuk pembungkusan produk mengikut lakaran yang dibuat menggunakan bahan dan alatan yang sesuai.",
              "4.1.10 Membentangkan produk yang dihasilkan dengan menggunakan pelbagai media.",
            ],
          },
        ],
      },
      {
        code: "5.0",
        title: "5.0 REKA BENTUK MAKANAN",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Reka Bentuk Makanan",
            standardPembelajaran: [
              "5.1.1 Mengenal pasti reka bentuk yang sesuai pada jenis makanan yang dipilih.",
              "5.1.2 Menerangkan kepentingan reka bentuk makanan.",
              "5.1.3 Menjana idea bagi menghasilkan lakaran bermaklumat reka bentuk makanan yang akan dihasilkan.",
              "5.1.4 Menghasilkan lakaran bermaklumat reka bentuk makanan yang akan dibuat.",
              "5.1.5 Menghuraikan lakaran bermaklumat reka bentuk makanan yang akan dihasilkan.",
              "5.1.6 Menilai maklumat pada lakaran dan membuat penambahbaikan.",
              "5.1.7 Mengira kos bahan bagi reka bentuk makanan yang akan dihasilkan.",
              "5.1.8 Menghasilkan satu reka bentuk pada bahan makanan yang dipilih berdasarkan lakaran yang disediakan menggunakan bahan dan alatan yang sesuai.",
              "5.1.9 Membentangkan produk yang dihasilkan dengan menggunakan pelbagai media.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbt-t4-pengaturcaraan",
    title: "BIDANG 3: REKA BENTUK PENGATURCARAAN",
    tajuk: [
      {
        code: "6.0",
        title: "6.0 REKA BENTUK PENGATURCARAAN",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Asas Pengaturcaraan",
            standardPembelajaran: [
              "6.1.1 Menyatakan maksud pengaturcaraan dan kegunaan atur cara dalam perkakasan harian.",
              "6.1.2 Mengenal pasti algoritma iaitu pseudokod dan carta alir.",
              "6.1.3 Menulis pseudokod dan melukis carta alir struktur kawalan jujukan dalam situasi ringkas.",
              "6.1.4 Menghuraikan satu masalah menggunakan pseudokod dan carta alir.",
              "6.1.5 Menilai dan membuat penambahbaikan pseudokod dan carta alir yang dihasilkan.",
              "6.1.6 Merumuskan pseudokod dan carta alir yang telah dihasilkan.",
            ],
          },
          {
            code: "6.2",
            title: "6.2 Pembangunan Kod Arahan",
            standardPembelajaran: [
              "6.2.1 Mengenal pasti fitur-fitur pada antara muka perisian pengaturcaraan.",
              "6.2.2 Menggunakan fitur-fitur untuk menggerakkan objek, memasukkan dialog, bunyi dan objek baharu dalam perisian pengaturcaraan.",
              "6.2.3 Membina atur cara struktur kawalan jujukan menggunakan fitur-fitur yang sesuai untuk sesuatu objek.",
              "6.2.4 Menjalankan atur cara yang dibina dan membaiki ralat sekiranya ada.",
              "6.2.5 Menghasilkan satu atur cara baharu menggunakan fitur-fitur yang bersesuaian dalam perisian pengaturcaraan.",
              "6.2.6 Membentangkan secara lisan penghasilan atur cara baharu dalam perisian pengaturcaraan.",
            ],
          },
        ],
      },
    ],
  },
];

export const DSKP_PENDIDIKAN_ISLAM_TAHUN_4_SK: DskpBidang[] = standardizePendidikanIslamBidang([
  {
    id: "pi-t4-alquran",
    title: "BIDANG AL-QURAN",
    tajuk: [
      {
        code: "1.1-1.4",
        title: "Bacaan, Hafazan, Kefahaman Surah & Ilmu Tajwid",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Membaca dan mengamalkan Surah Al-Qari'ah dan Surah Al-Takathur dengan betul dan bertajwid",
            standardPembelajaran: [
              "1.1.1 Membaca Surah Al-Qari'ah dan Surah Al-Takathur dengan betul dan bertajwid.",
              "1.1.2 Merumuskan kefahaman Surah Al-Qari'ah dan Surah Al-Takathur serta mengamalkannya secara beradab dan istiqamah.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Menghafaz dan mengamalkan Surah Al-Qari'ah dan Surah Al-Takathur dengan betul dan bertajwid",
            standardPembelajaran: [
              "1.2.1 Menghafaz Surah Al-Qari'ah dan Surah Al-Takathur dengan betul dan bertajwid.",
              "1.2.2 Mengamalkan bacaan surah hafazan dalam solat dan kehidupan seharian.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Merumus, mengamal dan menghayati kefahaman ayat Al-Quran pilihan",
            standardPembelajaran: [
              "1.3.1 Menyatakan pengenalan Surah Al-Ma'un dan mengaplikasikan pengajarannya.",
            ],
          },
          {
            code: "1.4",
            title: "1.4 Membaca ayat Al-Quran yang mengandungi hukum tajwid (Mim Sakinah dan Mad Asli)",
            standardPembelajaran: [
              "1.4.1 Mengenal pasti dan membaca kalimah serta potongan ayat yang mengandungi hukum Mim Sakinah (Ikhfa Syafawi, Idgham Mithlain, Izhar Syafawi) dan Mad Asli dengan betul.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t4-hadis",
    title: "BIDANG HADIS",
    tajuk: [
      {
        code: "2.1",
        title: "Kefahaman Hadis Pilihan",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Membaca, memahami dan mengamalkan hadis memuliakan tetamu dan mengasihi orang muda serta menghormati orang tua",
            standardPembelajaran: [
              "2.1.1 Membaca hadis pilihan dengan betul.",
              "2.1.2 Menyatakan terjemahan dan kepentingan mengamalkan tuntutan hadis dalam kehidupan harian.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t4-akidah",
    title: "BIDANG AKIDAH",
    tajuk: [
      {
        code: "3.1-3.4",
        title: "Beriman kepada Qada' dan Qadar, Asmaul Husna & Sifat Allah",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Meyakini konsep beriman kepada Qada' dan Qadar serta berdoa dan berusaha",
            standardPembelajaran: [
              "3.1.1 Menyatakan maksud beriman kepada Qada' dan Qadar.",
              "3.1.2 Menerangkan hikmah beriman kepada Qada' dan Qadar dalam kehidupan harian.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Memahami dan meyakini Asmaul Husna (Al-Adl dan Al-Syakur)",
            standardPembelajaran: [
              "3.2.1 Menyatakan maksud Al-Adl dan Al-Syakur.",
              "3.2.2 Membuktikan keyakinan terhadap sifat keadilan Allah dan mengamalkan sifat bersyukur.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Memahami dan meyakini sifat wajib bagi Allah SWT (Qudrat, Iradat, Ilmu, Hayat)",
            standardPembelajaran: [
              "3.3.1 Menyatakan pengertian sifat Qudrat, Iradat, Ilmu dan Hayat bagi Allah SWT berserta dalil naqli.",
            ],
          },
          {
            code: "3.4",
            title: "3.4 Memahami bahaya perbuatan syirik dan kufur serta menjauhinya",
            standardPembelajaran: [
              "3.4.1 Menyatakan pengertian syirik serta contoh dan akibatnya terhadap iman.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t4-ibadah",
    title: "BIDANG IBADAH",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Hadath Besar, Solat Jumaat dan Solat Sunat",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Memahami dan mengamalkan konsep bersuci daripada hadas besar (Mandi Wajib)",
            standardPembelajaran: [
              "4.1.1 Menyatakan maksud hadas besar, sebab-sebabnya dan rukun mandi wajib.",
              "4.1.2 Melakukan simulasi mandi wajib dengan sempurna.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Memahami dan mengamalkan tuntutan Solat Jumaat",
            standardPembelajaran: [
              "4.2.1 Menyatakan pengertian, hukum, syarat wajib dan syarat sah Solat Jumaat.",
              "4.2.2 Menerangkan adab dan hikmah menunaikan Solat Jumaat.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Memahami dan mengamalkan Solat Sunat Rawatib dan Solat Sunat Hari Raya",
            standardPembelajaran: [
              "4.3.1 Menyatakan pengertian, kaifiat dan hikmah Solat Sunat Rawatib dan Solat Sunat Hari Raya.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t4-sirah",
    title: "BIDANG SIRAH",
    tajuk: [
      {
        code: "5.1-5.2",
        title: "Dakwah Rasulullah SAW di Makkah dan Peristiwa Hijrah",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Mengambil iktibar daripada penentangan terhadap dakwah Rasulullah SAW dan ketabahan Baginda",
            standardPembelajaran: [
              "5.1.1 Menyatakan bentuk penentangan kaum Musyrikin Makkah terhadap dakwah Rasulullah SAW.",
              "5.1.2 Menerangkan iktibar daripada kesabaran dan ketabahan Rasulullah SAW serta para sahabat.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Mengambil iktibar daripada peristiwa Hijrah Rasulullah SAW ke Madinah",
            standardPembelajaran: [
              "5.2.1 Menyatakan faktor-faktor dan kronologi Hijrah Rasulullah SAW ke Madinah.",
              "5.2.2 Menghuraikan iktibar daripada peristiwa Hijrah dalam membina jati diri.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t4-adab",
    title: "BIDANG ADAB",
    tajuk: [
      {
        code: "6.1-6.3",
        title: "Adab Berpakaian, Berjiran dan Menziarahi Orang Sakit",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Mengamalkan adab berpakaian mengikut syariat Islam",
            standardPembelajaran: [
              "6.1.1 Menyatakan batas aurat lelaki dan perempuan serta ciri pakaian menepati syariat.",
            ],
          },
          {
            code: "6.2",
            title: "6.2 Mengamalkan adab berjiran dalam kehidupan bermasyarakat",
            standardPembelajaran: [
              "6.2.1 Menyatakan hak-hak jiran dan hikmah mengamalkan adab berjiran.",
            ],
          },
          {
            code: "6.3",
            title: "6.3 Mengamalkan adab menziarahi orang sakit dan menjaga kebersihan persekitaran",
            standardPembelajaran: [
              "6.3.1 Menyatakan adab menziarahi orang sakit serta hikmahnya.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t4-jawi",
    title: "BIDANG JAWI",
    tajuk: [
      {
        code: "7.1-7.3",
        title: "Membaca, Membina Teks Jawi & Khat",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Membaca, membina dan menulis perkataan berimbuhan awalan dan akhiran dalam tulisan Jawi",
            standardPembelajaran: [
              "7.1.1 Membaca dan menulis perkataan berimbuhan dalam tulisan Jawi dengan betul.",
            ],
          },
          {
            code: "7.2",
            title: "7.2 Membaca, membina dan menulis pelbagai jenis teks dalam tulisan Jawi",
            standardPembelajaran: [
              "7.2.1 Membaca dan menulis teks mudah serta petikan bertema dalam tulisan Jawi.",
            ],
          },
          {
            code: "7.3",
            title: "7.3 Mengenal dan menulis seni Khat Nasakh",
            standardPembelajaran: [
              "7.3.1 Mengenal bentuk huruf dan menulis perkataan menggunakan kaedah Khat Nasakh dengan kemas.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_SEJARAH_TAHUN_5_SK: DskpBidang[] = [
  {
    id: "sej-t5-kedaulatan",
    title: "TEMA: KEDAULATAN NEGARA",
    tajuk: [
      {
        code: "6.0",
        title: "6.0 WARISAN NEGARA KITA",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Institusi Raja",
            standardPembelajaran: [
              "6.1.1 Menyatakan pengertian raja dan kerajaan.",
              "6.1.2 Menerangkan konsep waadat antara raja dengan rakyat.",
              "6.1.3 Menjelaskan makna daulat dan derhaka.",
              "6.1.4 Membandingkan kedudukan serta peranan Raja-raja Melayu dahulu dan kini.",
              "6.1.5 Menghuraikan negara yang mengamalkan sistem pemerintahan beraja pada masa kini.",
              "K6.1.6 Menyatakan kepentingan taat setia kepada raja.",
            ],
          },
          {
            code: "6.2",
            title: "6.2 Agama Islam",
            standardPembelajaran: [
              "6.2.1 Memerihalkan latar belakang agama dan kepercayaan masyarakat di Tanah Melayu.",
              "6.2.2 Menyatakan sejarah kedatangan agama Islam dalam Kesultanan Melayu Melaka.",
              "6.2.3 Menerangkan kedudukan agama Islam sebagai agama Persekutuan.",
              "6.2.4 Menghuraikan peranan agama Islam dalam membentuk perpaduan.",
              "K6.2.5 Menyatakan nilai-nilai keagamaan yang diamalkan ke arah masyarakat harmoni.",
            ],
          },
          {
            code: "6.3",
            title: "6.3 Bahasa Melayu",
            standardPembelajaran: [
              "6.3.1 Menyatakan asal usul bahasa Melayu.",
              "6.3.2 Menjelaskan peranan bahasa Melayu sebagai lingua franca pada zaman Kesultanan Melayu Melaka.",
              "6.3.3 Menerangkan taburan penutur bahasa Melayu di dunia.",
              "6.3.4 Menghuraikan peranan bahasa Melayu sebagai bahasa kebangsaan.",
              "K6.3.5 Menyatakan kepentingan memperkasakan bahasa Melayu sebagai bahasa perpaduan.",
            ],
          },
        ],
      },
      {
        code: "7.0",
        title: "7.0 PERJUANGAN KEMERDEKAAN NEGARA",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Campur Tangan dan Penjajahan Kuasa Asing",
            standardPembelajaran: [
              "7.1.1 Menyatakan istilah campur tangan dan penjajahan.",
              "7.1.2 Menyenaraikan kuasa asing yang campur tangan dan menjajah negara kita.",
              "7.1.3 Menyatakan faktor kedatangan kuasa asing ke negara kita.",
              "7.1.4 Menyatakan kesan campur tangan dan penjajahan kuasa asing terhadap pentadbiran serta sosioekonomi.",
              "K7.1.5 Menerangkan kepentingan jati diri yang tinggi dalam kalangan generasi muda.",
            ],
          },
          {
            code: "7.2",
            title: "7.2 Perjuangan Menentang Campur Tangan dan Penjajahan",
            standardPembelajaran: [
              "7.2.1 Menyenaraikan tokoh tempatan yang menentang campur tangan dan penjajahan kuasa asing.",
              "7.2.2 Menyatakan sebab penentangan tokoh tempatan terhadap kuasa asing.",
              "7.2.3 Menerangkan peristiwa penentangan tokoh terhadap kuasa asing.",
              "K7.2.4 Menyatakan iktibar yang diperoleh daripada perjuangan tokoh terdahulu.",
            ],
          },
          {
            code: "7.3",
            title: "7.3 Sejarah Kemerdekaan 1957",
            standardPembelajaran: [
              "7.3.1 Menyatakan usaha-usaha ke arah kemerdekaan.",
              "7.3.2 Menjelaskan tokoh-tokoh yang memperjuangkan kemerdekaan negara.",
              "7.3.3 Menerangkan detik-detik pengisytiharan kemerdekaan.",
              "K7.3.4 Menyatakan kepentingan mempertahankan kedaulatan negara.",
            ],
          },
        ],
      },
      {
        code: "8.0",
        title: "8.0 YANG DI-PERTUAN AGONG",
        standardKandungan: [
          {
            code: "8.1",
            title: "8.1 Institusi Yang di-Pertuan Agong",
            standardPembelajaran: [
              "8.1.1 Menyatakan kedudukan Yang di-Pertuan Agong sebagai Ketua Utama Negara.",
              "8.1.2 Menyatakan peranan Majlis Raja-raja dalam pemilihan Yang di-Pertuan Agong.",
              "8.1.3 Menyatakan istiadat pertabalan Yang di-Pertuan Agong.",
              "8.1.4 Menyenaraikan bidang kuasa Yang di-Pertuan Agong.",
              "8.1.5 Menyenaraikan alat-alat kebesaran Yang di-Pertuan Agong dan Raja Permaisuri Agong.",
              "K8.1.6 Menyatakan kepentingan menghargai Yang di-Pertuan Agong sebagai tonggak perpaduan.",
            ],
          },
        ],
      },
      {
        code: "9.0",
        title: "9.0 IDENTITI NEGARA KITA",
        standardKandungan: [
          {
            code: "9.1",
            title: "9.1 Jata Negara",
            standardPembelajaran: [
              "9.1.1 Menyatakan sejarah Jata Negara.",
              "9.1.2 Menyenaraikan lambang pada Jata Negara.",
              "9.1.3 Menerangkan makna lambang dan cogan kata pada Jata Negara.",
              "K9.1.4 Menyatakan kepentingan menghormati Jata Negara.",
            ],
          },
          {
            code: "9.2",
            title: "9.2 Bendera Kebangsaan",
            standardPembelajaran: [
              "9.2.1 Menyatakan sejarah bendera kebangsaan.",
              "9.2.2 Menyatakan nama bendera kebangsaan.",
              "9.2.3 Menerangkan makna warna dan lambang pada bendera kebangsaan.",
              "9.2.4 Menjelaskan etika penggunaan bendera kebangsaan.",
              "K9.2.5 Menyatakan kepentingan mengibarkan bendera kebangsaan.",
            ],
          },
          {
            code: "9.3",
            title: "9.3 Lagu Kebangsaan",
            standardPembelajaran: [
              "9.3.1 Menyatakan sejarah penciptaan lagu kebangsaan Malaysia.",
              "9.3.2 Menyatakan nama lagu kebangsaan Malaysia.",
              "9.3.3 Menerangkan lirik dan maksud lagu Negaraku.",
              "9.3.4 Menjelaskan etika menyanyikan dan mendengar lagu kebangsaan.",
              "K9.3.5 Menyatakan kepentingan lagu kebangsaan dalam membentuk jati diri.",
            ],
          },
          {
            code: "9.4",
            title: "9.4 Bahasa Kebangsaan",
            standardPembelajaran: [
              "9.4.1 Menyatakan kedudukan bahasa kebangsaan dan bahasa rasmi negara.",
              "9.4.2 Menjelaskan peranan bahasa kebangsaan.",
              "9.4.3 Menerangkan usaha memartabatkan bahasa Melayu sebagai bahasa kebangsaan.",
              "K9.4.4 Menghuraikan kepentingan menggunakan bahasa kebangsaan dengan betul.",
            ],
          },
          {
            code: "9.5",
            title: "9.5 Bunga Kebangsaan",
            standardPembelajaran: [
              "9.5.1 Menyatakan latar belakang pemilihan bunga raya sebagai bunga kebangsaan.",
              "9.5.2 Menerangkan nama dan makna warna merah bunga kebangsaan negara kita.",
              "9.5.3 Menjelaskan perlambangan kelopak bunga kebangsaan dengan prinsip Rukun Negara.",
              "K9.5.4 Menjelaskan kepentingan bunga kebangsaan sebagai lambang perpaduan.",
            ],
          },
        ],
      },
    ],
  },
];

export const DSKP_SEJARAH_TAHUN_6_SK: DskpBidang[] = [
  {
    id: "sej-t6-kemakmuran",
    title: "TEMA: KEMAKMURAN NEGARA",
    tajuk: [
      {
        code: "10.0",
        title: "10.0 NEGARA MALAYSIA",
        standardKandungan: [
          {
            code: "10.1",
            title: "10.1 Pembentukan Malaysia",
            standardPembelajaran: [
              "10.1.1 Menyatakan sebab pembentukan Malaysia.",
              "10.1.2 Menjelaskan tokoh yang terlibat dalam pembentukan Malaysia.",
              "10.1.3 Menyatakan negeri-negeri yang terlibat dalam pembentukan Malaysia.",
              "10.1.4 Menerangkan langkah-langkah ke arah pembentukan Malaysia.",
              "K10.1.5 Menyatakan kepentingan permuafakatan dalam pembentukan Malaysia.",
            ],
          },
          {
            code: "10.2",
            title: "10.2 Negeri-negeri di Malaysia",
            standardPembelajaran: [
              "10.2.1 Memerihalkan asal usul nama negeri.",
              "10.2.2 Menyenaraikan ibu negeri dan bandar diraja.",
              "10.2.3 Menjelaskan bendera, lagu dan jata sebagai lambang negeri.",
              "10.2.4 Menerangkan gelaran ketua negeri bagi negeri-negeri di Malaysia.",
              "K10.2.5 Menghuraikan kepentingan menghormati identiti negeri.",
            ],
          },
          {
            code: "10.3",
            title: "10.3 Rukun Negara",
            standardPembelajaran: [
              "10.3.1 Menyatakan usaha pemupukan perpaduan selepas peristiwa 13 Mei 1969.",
              "10.3.2 Menyatakan sebab pengenalan Rukun Negara.",
              "10.3.3 Menyenaraikan lima prinsip Rukun Negara.",
              "10.3.4 Menjelaskan peranan Rukun Negara dalam kehidupan.",
              "K10.3.5 Menerangkan kepentingan menghayati Rukun Negara dalam membina keharmonian.",
            ],
          },
        ],
      },
      {
        code: "11.0",
        title: "11.0 KITA RAKYAT MALAYSIA",
        standardKandungan: [
          {
            code: "11.1",
            title: "11.1 Kaum di Malaysia",
            standardPembelajaran: [
              "11.1.1 Memerihalkan kepelbagaian kaum di Malaysia.",
              "11.1.2 Menerangkan petempatan serta kegiatan ekonomi masyarakat Malaysia dahulu dan kini.",
              "11.1.3 Menjelaskan alat muzik dan tarian tradisional masyarakat di Malaysia.",
              "11.1.4 Menyenaraikan jenis permainan tradisional masyarakat di Malaysia.",
              "11.1.5 Menghuraikan cerita rakyat berunsur tempatan dalam masyarakat di Malaysia.",
              "K11.1.6 Merumuskan kepentingan menghargai kepelbagaian kaum sebagai asas keharmonian.",
            ],
          },
          {
            code: "11.2",
            title: "11.2 Agama dan Kepercayaan di Malaysia",
            standardPembelajaran: [
              "11.2.1 Menyatakan pelbagai agama dan kepercayaan masyarakat di Malaysia.",
              "11.2.2 Menjelaskan kedudukan agama Islam sebagai agama Persekutuan dan agama lain bebas diamalkan.",
              "11.2.3 Menyenaraikan rumah-rumah ibadat di Malaysia.",
              "11.2.4 Menghuraikan amalan beragama yang membawa keharmonian dalam masyarakat.",
              "K11.2.5 Menerangkan kepentingan menghormati kepelbagaian agama bagi mewujudkan keharmonian.",
            ],
          },
          {
            code: "11.3",
            title: "11.3 Perayaan di Malaysia",
            standardPembelajaran: [
              "11.3.1 Menyatakan perayaan masyarakat di Malaysia.",
              "11.3.2 Menjelaskan tujuan sambutan perayaan di Malaysia.",
              "11.3.3 Membandingkan amalan sambutan perayaan dahulu dan kini.",
              "K11.3.4 Menghuraikan kepentingan sambutan perayaan dalam keluarga dan masyarakat.",
            ],
          },
        ],
      },
      {
        code: "12.0",
        title: "12.0 PENCAPAIAN DAN KEBANGGAAN NEGARA",
        standardKandungan: [
          {
            code: "12.1",
            title: "12.1 Sukan Kebanggaan Negara",
            standardPembelajaran: [
              "12.1.1 Membincangkan peranan sukan sebagai alat perpaduan dan keharmonian kaum.",
              "12.1.2 Menyatakan pencapaian Malaysia dalam bidang sukan di peringkat kebangsaan dan antarabangsa.",
              "12.1.3 Menjelaskan peranan Malaysia dalam penganjuran sukan antarabangsa.",
              "12.1.4 Menghubungkaitkan tokoh-tokoh sukan negara terdahulu yang menjadi inspirasi kepada sukan masa kini.",
              "K12.1.5 Menjelaskan kepentingan nilai kesukanan dalam membentuk perpaduan.",
            ],
          },
          {
            code: "12.2",
            title: "12.2 Kemajuan Ekonomi",
            standardPembelajaran: [
              "12.2.1 Menyatakan kemajuan awal ekonomi negara.",
              "12.2.2 Menyenaraikan kegiatan ekonomi yang menyumbang kepada kemajuan negara.",
              "12.2.3 Menjelaskan sumbangan kemajuan ekonomi terhadap kemakmuran negara.",
              "K12.2.4 Menerangkan kepentingan mengekalkan kestabilan ekonomi demi kemakmuran negara.",
            ],
          },
          {
            code: "12.3",
            title: "12.3 Pemimpin Negara",
            standardPembelajaran: [
              "12.3.1 Menyenaraikan nama-nama Perdana Menteri Malaysia.",
              "12.3.2 Menerangkan bidang tugas Perdana Menteri.",
              "12.3.3 Menjelaskan sumbangan Perdana Menteri kepada negara.",
              "K12.3.4 Menyatakan kepentingan ciri-ciri kepimpinan berwibawa untuk kemakmuran negara.",
            ],
          },
          {
            code: "12.4",
            title: "12.4 Malaysia di Persada Dunia",
            standardPembelajaran: [
              "12.4.1 Menyatakan penglibatan Malaysia dalam pertubuhan serantau dan antarabangsa.",
              "12.4.2 Menerangkan penglibatan Malaysia dalam ASEAN.",
              "12.4.3 Menjelaskan penyertaan Malaysia dalam Komanwel dan Pertubuhan Kerjasama Islam (OIC).",
              "12.4.4 Menghuraikan sumbangan Malaysia dalam Pertubuhan Bangsa-Bangsa Bersatu (PBB).",
              "K12.4.5 Menghuraikan kepentingan mengekalkan hubungan baik dengan negara luar.",
            ],
          },
        ],
      },
    ],
  },
];

export const DSKP_RBT_TAHUN_5_SK: DskpBidang[] = [
  {
    id: "rbt-t5-rumah-tangga",
    title: "BIDANG 1: TEKNOLOGI RUMAH TANGGA",
    tajuk: [
      {
        code: "4.0",
        title: "4.0 TEKNOLOGI RUMAH TANGGA",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Penghasilan Artikel Jahitan",
            standardPembelajaran: [
              "4.1.1 Mengenal pasti jenis mata jahitan tangan serta kegunaannya.",
              "4.1.2 Menerangkan kegunaan alatan jahitan.",
              "4.1.3 Mereka bentuk artikel jahitan dengan menghasilkan beberapa lakaran bermaklumat.",
              "4.1.4 Menilai lakaran yang dipilih dan membuat penambahbaikan.",
              "4.1.5 Mengira dan membuat anggaran kos bahan bagi menghasilkan artikel jahitan.",
              "4.1.6 Menghasilkan artikel jahitan dengan menggunakan alatan dan bahan yang sesuai.",
              "4.1.7 Membuat persembahan artikel jahitan yang telah dihasilkan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbt-t5-tenaga",
    title: "BIDANG 2: APLIKASI REKA BENTUK TEKNOLOGI KEJURUTERAAN",
    tajuk: [
      {
        code: "5.0",
        title: "5.0 APLIKASI REKA BENTUK TEKNOLOGI KEJURUTERAAN",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Reka Bentuk Produk Menggunakan Tenaga Boleh Baharu",
            standardPembelajaran: [
              "5.1.1 Menyatakan maksud tenaga boleh baharu dan sumbernya.",
              "5.1.2 Menerangkan kepentingan tenaga boleh baharu dalam kehidupan.",
              "5.1.3 Mereka bentuk produk menggunakan tenaga boleh baharu dengan membuat beberapa lakaran.",
              "5.1.4 Memilih lakaran terbaik serta membuat penambahbaikan.",
              "5.1.5 Mengira anggaran kos bahan bagi produk tenaga boleh baharu yang akan dihasilkan.",
              "5.1.6 Menghasilkan produk yang menggunakan tenaga boleh baharu berdasarkan lakaran.",
              "5.1.7 Membentangkan produk yang telah dihasilkan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbt-t5-pengaturcaraan",
    title: "BIDANG 3: REKA BENTUK PENGATURCARAAN",
    tajuk: [
      {
        code: "6.0",
        title: "6.0 REKA BENTUK PENGATURCARAAN",
        standardKandungan: [
          {
            code: "6.3",
            title: "6.3 Asas Reka Bentuk Pengaturcaraan (Struktur Kawalan Pilihan & Ulangan)",
            standardPembelajaran: [
              "6.3.1 Menyatakan struktur kawalan pilihan dan ulangan dalam pengaturcaraan.",
              "6.3.2 Menghuraikan struktur kawalan pilihan dan ulangan menggunakan algoritma.",
              "6.3.3 Menjana idea dalam bentuk pseudokod dan carta alir berdasarkan situasi yang diberi.",
              "6.3.4 Menilai pseudokod dan carta alir yang dihasilkan untuk mengenal pasti dan membaiki ralat.",
              "6.3.5 Membentangkan penghasilan pseudokod dan carta alir yang telah dibuat penambahbaikan.",
            ],
          },
          {
            code: "6.4",
            title: "6.4 Pembangunan Atur Cara dalam Mikropengawal",
            standardPembelajaran: [
              "6.4.1 Mengenal pasti fitur pada antara muka perisian pengaturcaraan mikropengawal.",
              "6.4.2 Memerihalkan perkakasan yang akan digunakan bersama perisian pengaturcaraan.",
              "6.4.3 Menghasilkan carta alir atur cara yang akan dibangunkan.",
              "6.4.4 Membina atur cara yang dikehendaki menggunakan fitur sesuai.",
              "6.4.5 Menghasilkan penyambungan perkakasan yang mengeluarkan cahaya, bunyi dan pergerakan.",
              "6.4.6 Memindahkan atur cara yang telah dibina pada perkakasan dan menguji kefungsiannya.",
              "6.4.7 Membentangkan projek yang dihasilkan secara lisan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbt-t5-pertanian",
    title: "BIDANG 4: TEKNOLOGI PERTANIAN",
    tajuk: [
      {
        code: "7.0",
        title: "7.0 TEKNOLOGI PERTANIAN",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Reka Bentuk Teknologi Pertanian Bandar",
            standardPembelajaran: [
              "7.1.1 Menerangkan maksud pertanian bandar.",
              "7.1.2 Menjelaskan sistem penanaman secara takungan dalam pertanian bandar.",
              "7.1.3 Menghasilkan lakaran reka bentuk sistem penanaman secara takungan yang dipilih.",
              "7.1.4 Menilai lakaran yang dipilih untuk membuat penambahbaikan.",
              "7.1.5 Memilih peralatan, bahan dan medium penanaman untuk menghasilkan sistem penanaman secara takungan.",
              "7.1.6 Menghasilkan sistem penanaman secara takungan berdasarkan lakaran yang dipilih.",
            ],
          },
        ],
      },
    ],
  },
];

export const DSKP_RBT_TAHUN_6_SK: DskpBidang[] = [
  {
    id: "rbt-t6-elektromekanikal",
    title: "BIDANG 1: APLIKASI REKA BENTUK TEKNOLOGI KEJURUTERAAN",
    tajuk: [
      {
        code: "5.0",
        title: "5.0 APLIKASI REKA BENTUK TEKNOLOGI KEJURUTERAAN",
        standardKandungan: [
          {
            code: "5.2",
            title: "5.2 Reka Bentuk Produk Elektromekanikal",
            standardPembelajaran: [
              "5.2.1 Menyatakan elemen sistem elektromekanikal.",
              "5.2.2 Menerangkan fungsi elemen elektromekanikal pada produk sedia ada.",
              "5.2.3 Menghasilkan lakaran bermaklumat reka bentuk produk elektromekanikal yang akan dibina.",
              "5.2.4 Menilai lakaran yang dipilih dan membuat penambahbaikan.",
              "5.2.5 Menghasilkan produk elektromekanikal berdasarkan lakaran yang telah dibuat.",
              "5.2.6 Membentangkan produk elektromekanikal yang dihasilkan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbt-t6-robotik",
    title: "BIDANG 2: REKA BENTUK PENGATURCARAAN",
    tajuk: [
      {
        code: "6.0",
        title: "6.0 REKA BENTUK PENGATURCARAAN",
        standardKandungan: [
          {
            code: "6.5",
            title: "6.5 Pengenalan Asas Sistem Robotik",
            standardPembelajaran: [
              "6.5.1 Menyatakan elemen sistem robotik iaitu penderia, pengawal, penggerak dan kuasa.",
              "6.5.2 Menghuraikan fungsi elemen sistem robotik pada perkakasan sedia ada.",
              "6.5.3 Menghasilkan lakaran reka bentuk produk yang mempunyai elemen sistem robotik.",
              "6.5.4 Menilai lakaran yang dipilih untuk membuat penambahbaikan.",
              "6.5.5 Membina produk berfungsi yang mempunyai elemen sistem robotik.",
              "6.5.6 Memasang elemen sistem robotik pada produk yang dibina dan membangunkan atur cara.",
              "6.5.7 Memindahkan atur cara pada perkakasan, menguji kefungsian dan membentangkannya.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbt-t6-hidroponik",
    title: "BIDANG 3: TEKNOLOGI PERTANIAN",
    tajuk: [
      {
        code: "7.0",
        title: "7.0 TEKNOLOGI PERTANIAN",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Penanaman Secara Hidroponik",
            standardPembelajaran: [
              "7.1.1 Menerangkan penanaman secara hidroponik.",
              "7.1.2 Menghubung kait peralatan dan bahan yang diperlukan untuk penanaman secara hidroponik.",
              "7.1.3 Menghasilkan lakaran reka bentuk produk penanaman secara hidroponik.",
              "7.1.4 Menilai lakaran yang dihasilkan untuk membuat penambahbaikan.",
              "7.1.5 Menghasilkan produk penanaman secara hidroponik daripada bahan yang sesuai.",
              "7.1.6 Menyediakan larutan nutrien dan menyemai biji benih dengan kaedah yang betul serta melakukan penjagaan.",
              "7.1.7 Mengira anggaran kos dan membentangkan hasil penanaman secara hidroponik.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rbt-t6-projek",
    title: "BIDANG 4: PENGHASILAN PRODUK",
    tajuk: [
      {
        code: "8.0",
        title: "8.0 PENGHASILAN PRODUK BERSEPADU",
        standardKandungan: [
          {
            code: "8.1",
            title: "8.1 Penghasilan Produk Berfungsi",
            standardPembelajaran: [
              "8.1.1 Menyatakan produk yang hendak dibina berdasarkan kajian keperluan.",
              "8.1.2 Menghasilkan lakaran bermaklumat serta jadual kerja dan anggaran kos bahan.",
              "8.1.3 Membina produk berfungsi dengan mengaplikasikan teknologi yang sesuai dan selamat.",
              "8.1.4 Membuat dokumentasi projek dan membentangkan produk yang dihasilkan.",
            ],
          },
        ],
      },
    ],
  },
];

export const DSKP_PENDIDIKAN_ISLAM_TAHUN_1_SK: DskpBidang[] = standardizePendidikanIslamBidang([
  {
    id: "pi-t1-alquran",
    title: "BIDANG AL-QURAN",
    tajuk: [
      {
        code: "1.1-1.4",
        title: "Iqra', Bacaan & Hafazan Surah Al-Fatihah, Al-Ikhlas dan Mu'awwidhat",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Mengenal, menyebut dan membaca huruf hijaiyah tunggal serta berbaris atas, bawah dan hadapan",
            standardPembelajaran: [
              "1.1.1 Mengenal dan menyebut huruf hijaiyah tunggal, bersambung, berbaris fathah, kasrah, dammah, tanwin, sukun dan syaddah.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Membaca, menghafaz dan mengamalkan Surah Al-Fatihah dan Surah Al-Ikhlas dengan bertajwid",
            standardPembelajaran: [
              "1.2.1 Membaca dan menghafaz Surah Al-Fatihah serta Surah Al-Ikhlas dengan betul.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Merumus dan mengamalkan kefahaman Surah Al-Fatihah dalam solat harian",
            standardPembelajaran: [
              "1.3.1 Menyatakan pengenalan dan pengajaran asas Surah Al-Fatihah.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t1-hadis",
    title: "BIDANG HADIS",
    tajuk: [
      {
        code: "2.1",
        title: "Hadis Kasih Sayang dan Mengasihi Sesama Makhluk",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Membaca, memahami dan mengamalkan hadis mengasihi sesama makhluk",
            standardPembelajaran: [
              "2.1.1 Membaca hadis pilihan dan menyatakan pengajaran berkasih sayang sesama manusia dan haiwan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t1-akidah",
    title: "BIDANG AKIDAH",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Rukun Iman, Rukun Islam dan Asmaul Husna (Ar-Rahman, Ar-Rahim)",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Memahami dan meyakini Rukun Iman dan Rukun Islam",
            standardPembelajaran: [
              "3.1.1 Menyatakan enam Rukun Iman dan lima Rukun Islam mengikut urutan serta mengamalkan dua kalimah syahadah.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Memahami dan meyakini nama Allah Ar-Rahman dan Ar-Rahim",
            standardPembelajaran: [
              "3.2.1 Menyatakan pengertian Ar-Rahman dan Ar-Rahim serta bukti kasih sayang Allah SWT.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t1-ibadah",
    title: "BIDANG IBADAH",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Konsep Bersuci, Istinjak, Wuduk dan Solat Fardu",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Memahami konsep bersuci, beristinjak dan jenis-jenis air mutlak",
            standardPembelajaran: [
              "4.1.1 Menyatakan cara beristinjak dan menyenaraikan tujuh jenis air mutlak.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Memahami dan melakukan amali Wuduk dengan sempurna",
            standardPembelajaran: [
              "4.2.1 Menyatakan rukun, sunat dan perkara yang membatalkan wuduk serta melakukannya mengikut tertib.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Memahami Solat Fardu lima waktu sehari semalam",
            standardPembelajaran: [
              "4.3.1 Menyatakan nama, waktu dan bilangan rakaat solat fardu lima waktu.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t1-sirah",
    title: "BIDANG SIRAH",
    tajuk: [
      {
        code: "5.1-5.2",
        title: "Salasilah Keturunan dan Kelahiran Nabi Muhammad SAW",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Mengetahui salasilah keturunan dan kisah kelahiran Nabi Muhammad SAW",
            standardPembelajaran: [
              "5.1.1 Menyatakan nama bapa, ibu, datuk dan peristiwa kelahiran Nabi Muhammad SAW pada Tahun Gajah.",
              "5.1.2 Menerangkan sifat mulia Nabi Muhammad SAW semasa kecil (Al-Amin).",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t1-adab",
    title: "BIDANG ADAB",
    tajuk: [
      {
        code: "6.1-6.3",
        title: "Adab Makan Minum, Ibu Bapa, Guru dan Menjaga Kebersihan Diri",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Mengamalkan adab makan dan minum, menghormati ibu bapa serta guru",
            standardPembelajaran: [
              "6.1.1 Membaca doa sebelum dan selepas makan serta mengamalkan adab terhadap ibu bapa dan guru.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t1-jawi",
    title: "BIDANG JAWI",
    tajuk: [
      {
        code: "7.1-7.2",
        title: "Huruf Jawi Tunggal dan Suku Kata Terbuka",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Mengenal, membaca dan menulis huruf Jawi tunggal serta suku kata terbuka",
            standardPembelajaran: [
              "7.1.1 Mengenal huruf Jawi tunggal dan menulis perkataan dua suku kata terbuka dengan betul.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_PENDIDIKAN_ISLAM_TAHUN_2_SK: DskpBidang[] = standardizePendidikanIslamBidang([
  {
    id: "pi-t2-alquran",
    title: "BIDANG AL-QURAN",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Surah Al-Falaq, An-Nas dan Hukum Tajwid Asas (Mad Asli & Tanwin)",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Membaca, menghafaz dan memahami Surah Al-Falaq serta Surah An-Nas dengan betul",
            standardPembelajaran: [
              "1.1.1 Membaca dan menghafaz Surah Al-Falaq dan Surah An-Nas dengan bertajwid.",
              "1.1.2 Menyatakan pengajaran asas memohon perlindungan Allah daripada kejahatan.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Mengenal dan membaca ayat yang mengandungi bacaan Mad Asli serta Qalqalah asas",
            standardPembelajaran: [
              "1.2.1 Membaca potongan ayat Al-Quran dengan panjang harakat yang tepat.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t2-hadis",
    title: "BIDANG HADIS",
    tajuk: [
      {
        code: "2.1",
        title: "Hadis Mentaati Ibu Bapa dan Menjaga Kebersihan",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Membaca, memahami dan mengamalkan hadis kepentingan mentaati kedua-dua ibu bapa",
            standardPembelajaran: [
              "2.1.1 Menyatakan maksud hadis dan cara berbakti kepada ibu bapa dalam kehidupan harian.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t2-akidah",
    title: "BIDANG AKIDAH",
    tajuk: [
      {
        code: "3.1-3.2",
        title: "Beriman kepada Malaikat dan Asmaul Husna (Al-Ahad, Al-Wahid, Al-Alim)",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Meyakini kewujudan Malaikat dan mengetahui tugas sepuluh Malaikat utama",
            standardPembelajaran: [
              "3.1.1 Menyenaraikan nama sepuluh Malaikat dan tugas masing-masing dengan tepat.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Memahami dan meyakini nama Allah Al-Ahad, Al-Wahid dan Al-Alim",
            standardPembelajaran: [
              "3.2.1 Menyatakan maksud Allah Maha Esa dan Maha Mengetahui dalam setiap amalan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t2-ibadah",
    title: "BIDANG IBADAH",
    tajuk: [
      {
        code: "4.1-4.2",
        title: "Perlakuan & Bacaan Dalam Solat Fardu serta Azan dan Iqamah",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Memahami dan mengamalkan rukun solat, bacaan dalam solat serta lafaz Azan dan Iqamah",
            standardPembelajaran: [
              "4.1.1 Melakukan amali solat fardu mengikut tertib daripada takbiratul ihram hingga salam.",
              "4.1.2 Membaca doa iftitah, tahiyat awal dan tahiyat akhir serta doa qunut asas dengan betul.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t2-sirah",
    title: "BIDANG SIRAH",
    tajuk: [
      {
        code: "5.1",
        title: "Kehidupan Nabi Muhammad SAW: Penyusuan, Remaja dan Perkahwinan",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Mengambil iktibar daripada kisah zaman kanak-kanak, remaja dan pekerjaan Nabi Muhammad SAW",
            standardPembelajaran: [
              "5.1.1 Menceritakan kisah Nabi Muhammad SAW bersama Halimatus Sa'diyah serta sifat amanah sebagai peniaga.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t2-adab",
    title: "BIDANG ADAB",
    tajuk: [
      {
        code: "6.1-6.2",
        title: "Adab Tidur, Masuk Tandas, Bersahabat dan Menuntut Ilmu",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Mengamalkan adab sebelum dan selepas tidur, masuk/keluar tandas serta adab menuntut ilmu",
            standardPembelajaran: [
              "6.1.1 Membaca doa harian dan mengamalkan adab sopan ketika bergaul dengan rakan serta guru.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t2-jawi",
    title: "BIDANG JAWI",
    tajuk: [
      {
        code: "7.1",
        title: "Suku Kata Tertutup dan Rangkai Kata Jawi",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Membaca, membina dan menulis perkataan suku kata tertutup serta rangkai kata dalam tulisan Jawi",
            standardPembelajaran: [
              "7.1.1 Membaca dan menulis perkataan yang mengandungi suku kata terbuka dan tertutup dengan tepat.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_PENDIDIKAN_ISLAM_TAHUN_3_SK: DskpBidang[] = standardizePendidikanIslamBidang([
  {
    id: "pi-t3-alquran",
    title: "BIDANG AL-QURAN",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Surah Al-Asr, Al-Kauthar, Al-Kafirun dan Hukum Tajwid Nun Sakinah/Tanwin",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Membaca, menghafaz dan mengamalkan Surah Al-Asr, Al-Kauthar dan Al-Kafirun dengan bertajwid",
            standardPembelajaran: [
              "1.1.1 Membaca dan menghafaz Surah Al-Asr, Al-Kauthar dan Al-Kafirun dengan betul serta bertajwid.",
              "1.1.2 Merumuskan kefahaman Surah Al-Asr tentang kepentingan menghargai masa dan berpesan-pesan ke arah kebaikan.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Mengenal pasti dan membaca hukum Nun Sakinah dan Tanwin (Izhar Halqi & Idgham)",
            standardPembelajaran: [
              "1.2.1 Membaca ayat Al-Quran yang mengandungi hukum Izhar Halqi dan Idgham dengan betul.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t3-hadis",
    title: "BIDANG HADIS",
    tajuk: [
      {
        code: "2.1",
        title: "Hadis Adab Bersaudara dan Menghormati Orang Lain",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Membaca, memahami dan mengamalkan hadis keutamaan mengasihi saudara seagama",
            standardPembelajaran: [
              "2.1.1 Menyatakan maksud hadis dan amalan membina ukhuwah sesama rakan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t3-akidah",
    title: "BIDANG AKIDAH",
    tajuk: [
      {
        code: "3.1-3.2",
        title: "Beriman kepada Kitab Allah, Rasul dan Sifat Wajib Allah (Wujud, Qidam, Baqa)",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Meyakini beriman kepada Kitab-kitab Allah serta para Rasul",
            standardPembelajaran: [
              "3.1.1 Menyenaraikan empat Kitab suci utama berserta Rasul penerimanya serta nama 25 Rasul.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Memahami sifat wajib bagi Allah (Wujud, Qidam, Baqa, Mukhalafatuhu lilhawadith)",
            standardPembelajaran: [
              "3.2.1 Menyatakan pengertian dan dalil akli/naqli sifat Allah Yang Maha Kekal dan Berbeza dengan makhluk.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t3-ibadah",
    title: "BIDANG IBADAH",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Jenis Najis, Tayammum, Solat Berjemaah dan Perkara Membatalkan Solat",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Memahami jenis-jenis najis (Mukhaffafah, Mutawassitah, Mughallazah) dan cara menyucikannya",
            standardPembelajaran: [
              "4.1.1 Mengklasifikasikan najis serta menunjukkan cara menyucikan najis dengan betul.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Memahami konsep dan amali Tayammum serta tuntutan Solat Berjemaah",
            standardPembelajaran: [
              "4.2.1 Menyatakan rukun tayammum, syarat tayammum dan kelebihan solat berjemaah.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t3-sirah",
    title: "BIDANG SIRAH",
    tajuk: [
      {
        code: "5.1",
        title: "Peristiwa Hajarul Aswad, Wahyu Pertama di Gua Hira' dan Dakwah Awal",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Mengambil iktibar daripada kebijaksanaan peristiwa Hajarul Aswad dan penerimaan wahyu pertama",
            standardPembelajaran: [
              "5.1.1 Menceritakan kronologi penurunan wahyu pertama (Surah Al-Alaq ayat 1-5) di Gua Hira'.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t3-adab",
    title: "BIDANG ADAB",
    tajuk: [
      {
        code: "6.1-6.2",
        title: "Adab Tidur, Adab di Masjid, Adab Bercakap dan Adab Mengurus Masa",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Mengamalkan adab berada di masjid, bercakap benar dan menyayangi harta benda awam",
            standardPembelajaran: [
              "6.1.1 Menyatakan adab masuk dan keluar masjid serta kepentingan bercakap dengan sopan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t3-jawi",
    title: "BIDANG JAWI",
    tajuk: [
      {
        code: "7.1",
        title: "Perkataan Pinjaman Bahasa Arab/Inggeris dan Ayat Mudah Jawi",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Membaca dan menulis perkataan pinjaman serta ayat pendek dalam tulisan Jawi",
            standardPembelajaran: [
              "7.1.1 Membaca dan menulis perkataan berimbuhan mudah serta ayat pendek bertanda baca dalam tulisan Jawi.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_PENDIDIKAN_ISLAM_TAHUN_5_SK: DskpBidang[] = standardizePendidikanIslamBidang([
  {
    id: "pi-t5-alquran",
    title: "BIDANG AL-QURAN",
    tajuk: [
      {
        code: "1.1-1.4",
        title: "Surah Al-Qadr, At-Tin, Al-Insyirah dan Tajwid Nun Sakinah/Iqlab/Ikhfa'",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Membaca, menghafaz dan mengamalkan Surah Al-Qadr serta Surah At-Tin dengan bertajwid",
            standardPembelajaran: [
              "1.1.1 Membaca dan menghafaz Surah Al-Qadr dan Surah At-Tin dengan betul serta bertajwid.",
              "1.1.2 Merumuskan kefahaman Surah Al-Qadr tentang kelebihan malam Lailatulqadar dan kemuliaan Al-Quran.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Membaca ayat Al-Quran yang mengandungi hukum Nun Sakinah dan Tanwin (Iqlab dan Ikhfa' Haqiqi) serta Mad Silah",
            standardPembelajaran: [
              "1.2.1 Mengenal pasti dan membaca kalimah berhukum Iqlab, Ikhfa' Haqiqi dan Mad Silah dengan tepat.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t5-hadis",
    title: "BIDANG HADIS",
    tajuk: [
      {
        code: "2.1",
        title: "Hadis Taat kepada Pemimpin dan Larangan Rasuah/Mengabaikan Amanah",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Membaca, memahami dan mengamalkan hadis tuntutan mentaati pemimpin selagi tidak bercanggah dengan syariat",
            standardPembelajaran: [
              "2.1.1 Menyatakan maksud hadis serta kepentingan amanah dan ketaatan dalam bermasyarakat.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t5-akidah",
    title: "BIDANG AKIDAH",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Beriman kepada Hari Akhirat, Asmaul Husna (Al-Malik, Al-Hasib) dan Menjauhi Nifaq",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Meyakini konsep beriman kepada Hari Akhirat dan persediaan menghadapinya",
            standardPembelajaran: [
              "3.1.1 Menyatakan nama-nama lain bagi Hari Akhirat serta tanda-tanda kecil dan besar Kiamat.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Memahami Asmaul Husna Al-Malik dan Al-Hasib serta menjauhi sifat munafik",
            standardPembelajaran: [
              "3.2.1 Menyatakan maksud Al-Malik dan Al-Hasib serta tanda-tanda orang munafik yang wajib dijauhi.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t5-ibadah",
    title: "BIDANG IBADAH",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Puasa Ramadan, Zakat Fitrah, Solat Sunat Tarawih & Witir serta Solat Jamak/Qasar",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Memahami dan mengamalkan ibadah Puasa Ramadan dan Zakat Fitrah",
            standardPembelajaran: [
              "4.1.1 Menyatakan rukun, syarat wajib, perkara membatalkan puasa dan hikmah zakat fitrah.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Memahami dan mengamalkan Solat Sunat Tarawih, Witir dan rukhsah Solat Jamak serta Qasar",
            standardPembelajaran: [
              "4.2.1 Menerangkan syarat sah dan kaifiat melaksanakan solat Jamak dan Qasar ketika bermusafir.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t5-sirah",
    title: "BIDANG SIRAH",
    tajuk: [
      {
        code: "5.1-5.2",
        title: "Pembentukan Negara Islam Madinah, Piagam Madinah dan Perang Badar",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Mengambil iktibar daripada kepimpinan Rasulullah SAW membina Negara Islam Madinah dan Piagam Madinah",
            standardPembelajaran: [
              "5.1.1 Menjelaskan asas pembinaan Masjid Nabawi, mempersaudarakan Muhajirin dan Ansar serta isi kandungan Piagam Madinah.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Mengambil iktibar daripada peristiwa Perang Badar dan Uhud serta Perjanjian Hudaibiyah",
            standardPembelajaran: [
              "5.2.1 Menerangkan sebab, strategi dan iktibar kepatuhan kepada pemimpin dalam peperangan Islam.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t5-adab",
    title: "BIDANG ADAB",
    tajuk: [
      {
        code: "6.1-6.2",
        title: "Adab Berjual Beli, Bekerja, Pemimpin dan Menjaga Alam Sekitar",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Mengamalkan adab berniaga mengikut Islam, adab bekerja dan memelihara alam sekitar",
            standardPembelajaran: [
              "6.1.1 Menjelaskan ciri-ciri jual beli yang halal dan berkat serta larangan penipuan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t5-jawi",
    title: "BIDANG JAWI",
    tajuk: [
      {
        code: "7.1",
        title: "Penulisan Teks Jawi Pelbagai Tema dan Seni Khat Nasakh/Riqa'ah",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Membaca, menulis teks pelbagai laras bahasa dalam tulisan Jawi serta menulis Khat",
            standardPembelajaran: [
              "7.1.1 Membaca dan menulis karangan pendek bertema serta menulis ayat mudah menggunakan kaedah Khat Riqa'ah.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_PENDIDIKAN_ISLAM_TAHUN_6_SK: DskpBidang[] = standardizePendidikanIslamBidang([
  {
    id: "pi-t6-alquran",
    title: "BIDANG AL-QURAN",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Surah Ad-Duha, Al-Insyirah, Al-Alaq dan Tajwid Hukum Waqaf & Mad Wajib/Jaiz",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Membaca, menghafaz dan mengamalkan Surah Ad-Duha serta Surah Al-Insyirah dengan bertajwid",
            standardPembelajaran: [
              "1.1.1 Membaca dan menghafaz Surah Ad-Duha serta Surah Al-Insyirah dengan betul dan bertajwid.",
              "1.1.2 Merumuskan pengajaran Surah Ad-Duha dalam menyantuni anak yatim serta mensyukuri nikmat Allah.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Mengenal pasti dan mengamalkan tanda Waqaf serta bacaan Mad Wajib Muttasil dan Mad Jaiz Munfasil",
            standardPembelajaran: [
              "1.2.1 Mengaplikasikan hukum waqaf dan mad panjang dalam bacaan Al-Quran dengan lancar.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t6-hadis",
    title: "BIDANG HADIS",
    tajuk: [
      {
        code: "2.1",
        title: "Hadis Menjaga Kemuliaan Diri dan Menghindari Rasuah",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Membaca, memahami dan mengamalkan hadis larangan memberi dan menerima rasuah",
            standardPembelajaran: [
              "2.1.1 Menerangkan maksud hadis, punca berlakunya rasuah dan kesannya terhadap agama serta negara.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t6-akidah",
    title: "BIDANG AKIDAH",
    tajuk: [
      {
        code: "3.1-3.2",
        title: "Asmaul Husna (Ar-Raqib, As-Syahid), Sifat Sama', Basar, Kalam dan Perkara Merosakkan Iman",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Memahami dan meyakini nama Allah Ar-Raqib dan As-Syahid serta sifat Sama', Basar dan Kalam",
            standardPembelajaran: [
              "3.1.1 Menghuraikan bukti keyakinan bahawa Allah Maha Mengawasi dan Maha Mendengar dalam setiap tindakan.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Memahami perkara yang merosakkan iman (Khurafat, Sihir, Riddah) serta cara menjauhinya",
            standardPembelajaran: [
              "3.2.1 Menyatakan maksud khurafat dan sihir serta bahayanya terhadap akidah umat Islam.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t6-ibadah",
    title: "BIDANG IBADAH",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Konsep Haji, Umrah, Korban, Aqiqah, Solat Jenazah dan Pengurusan Jenazah Asas",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Memahami pengertian, rukun dan wajib ibadah Haji serta Umrah",
            standardPembelajaran: [
              "4.1.1 Menyatakan perbezaan rukun dan wajib Haji serta Umrah dan hikmah pensyariatannya.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Memahami konsep Ibadah Korban, Aqiqah dan Solat Sunat Jenazah",
            standardPembelajaran: [
              "4.2.1 Menjelaskan hukum dan cara pelaksanaan ibadah korban, aqiqah dan rukun solat jenazah.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t6-sirah",
    title: "BIDANG SIRAH",
    tajuk: [
      {
        code: "5.1-5.2",
        title: "Fathu Makkah, Haji Wada' dan Kewafatan Rasulullah SAW",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Mengambil iktibar daripada peristiwa Pembukaan Kota Makkah (Fathu Makkah)",
            standardPembelajaran: [
              "5.1.1 Menyatakan faktor, strategi dan sifat pemaaf Rasulullah SAW semasa Pembukaan Kota Makkah.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Menghayati intipati Khutbah Haji Wada' dan peristiwa kewafatan Rasulullah SAW",
            standardPembelajaran: [
              "5.2.1 Merumuskan pesanan terakhir Rasulullah SAW dalam Khutbah Haji Wada'.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t6-adab",
    title: "BIDANG ADAB",
    tajuk: [
      {
        code: "6.1-6.2",
        title: "Adab Bernegara, Cinta Akan Negara dan Adab Berkomunikasi Secara Berhemah",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Mengamalkan adab terhadap pemimpin, negara dan etika komunikasi dalam media sosial",
            standardPembelajaran: [
              "6.1.1 Menjelaskan tanggungjawab rakyat mempertahankan kedaulatan negara dan adab menyemak kesahihan maklumat.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pi-t6-jawi",
    title: "BIDANG JAWI",
    tajuk: [
      {
        code: "7.1",
        title: "Membaca, Menulis Pelbagai Genre Jawi dan Khat Riqa'ah/Nasakh",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Membaca dan menulis pelbagai jenis teks Jawi serta menghayati seni Khat",
            standardPembelajaran: [
              "7.1.1 Menghasilkan teks berita, surat atau pantun dalam tulisan Jawi serta menulis kata-kata hikmat menggunakan kaedah Khat.",
            ],
          },
        ],
      },
    ],
  },
]);

