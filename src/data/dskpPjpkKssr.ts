import { DskpBidang, DskpStandardKandungan, DskpTajuk } from "./dskpMatematikTahun4";

function makeTajukList(
  entries: Array<{ code: string; tajukTitle: string; skTitle: string; sp: string[] }>
): DskpTajuk[] {
  return entries.map((e) => ({
    code: e.code,
    title: e.tajukTitle,
    standardKandungan: [
      {
        code: e.code,
        title: `${e.code} ${e.skTitle}`,
        standardPembelajaran: e.sp,
      } satisfies DskpStandardKandungan,
    ],
  }));
}

export const DSKP_PJPK_TAHUN_1_SK: DskpBidang[] = [
  {
    id: "pjpk-t1-aspek-1",
    title: "ASPEK 1.0: KEMAHIRAN PERGERAKAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Konsep Pergerakan",
        skTitle: "Berkebolehan melakukan pelbagai pergerakan berdasarkan konsep pergerakan.",
        sp: [
          "1.1.1 Melakukan pergerakan yang melibatkan kesedaran tubuh badan dari segi bentuk, imbangan, pemindahan berat badan dan layangan.",
          "1.1.2 Melakukan pergerakan yang melibatkan kesedaran ruang diri, ruang am dan batasan ruang dalam pelbagai arah serta aras.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Pergerakan Lokomotor",
        skTitle: "Berkebolehan melakukan pelbagai pergerakan lokomotor asas.",
        sp: [
          "1.2.1 Melakukan pergerakan berjalan, berlari, melompat, melompat sebelah kaki (hopping), mencongklang (galloping), menggelongsor dan berskip.",
        ],
      },
      {
        code: "1.3",
        tajukTitle: "1.3 Pergerakan Bukan Lokomotor",
        skTitle: "Berkebolehan melakukan pelbagai pergerakan bukan lokomotor asas.",
        sp: [
          "1.3.1 Melakukan pergerakan membongkok, meregang, memulas, memusing, menolak, menarik, menghayun dan mengimbang.",
        ],
      },
      {
        code: "1.4",
        tajukTitle: "1.4 Manipulasi Alatan",
        skTitle: "Berkebolehan melakukan pelbagai kemahiran manipulasi alatan.",
        sp: [
          "1.4.1 Membaling bawah tangan, membaling atas kepala, menangkap, melantun, menendang, menggolek dan memukul belon atau bola.",
        ],
      },
      {
        code: "1.5",
        tajukTitle: "1.5 Pergerakan Berirama",
        skTitle: "Berkebolehan melakukan pelbagai pergerakan berirama.",
        sp: [
          "1.5.1 Meniru pergerakan pelbagai watak mengikut irama dan muzik.",
        ],
      },
      {
        code: "1.7",
        tajukTitle: "1.7 Gimnastik Asas (Imbangan)",
        skTitle: "Berkebolehan melakukan pergerakan yang memerlukan kawalan badan dan sokongan.",
        sp: [
          "1.7.1 Melakukan imbangan dengan satu, dua, tiga dan empat tapak sokongan.",
        ],
      },
      {
        code: "1.8",
        tajukTitle: "1.8 Gimnastik Asas (Putaran)",
        skTitle: "Berkebolehan melakukan kemahiran putaran dengan lakuan yang betul.",
        sp: [
          "1.8.1 Melakukan putaran guling balak dan guling sisi berterusan.",
        ],
      },
      {
        code: "1.11",
        tajukTitle: "1.11 Rekreasi dan Kesenggangan",
        skTitle: "Berkebolehan melakukan aktiviti rekreasi dan kesenggangan.",
        sp: [
          "1.11.1 Menggunakan konsep jam untuk mencari arah dalam aktiviti menjejak.",
          "1.11.2 Bermain permainan tradisional seperti Batu Seremban dan Datuk Harimau.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t1-aspek-2",
    title: "ASPEK 2.0: APLIKASI PENGETAHUAN DALAM PERGERAKAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "2.1",
        tajukTitle: "2.1 Konsep Pergerakan",
        skTitle: "Mengaplikasikan pengetahuan konsep pergerakan dalam pergerakan.",
        sp: [
          "2.1.1 Mengenal pasti kesedaran tubuh badan, ruang diri dan ruang am.",
        ],
      },
      {
        code: "2.2",
        tajukTitle: "2.2 Ciri Pergerakan Lokomotor dan Bukan Lokomotor",
        skTitle: "Mengaplikasikan pengetahuan ciri pergerakan lokomotor dan bukan lokomotor.",
        sp: [
          "2.2.1 Mengenal pasti ciri-ciri pergerakan lokomotor dan bukan lokomotor.",
        ],
      },
      {
        code: "2.3",
        tajukTitle: "2.3 Aplikasi Manipulasi Alatan",
        skTitle: "Mengaplikasikan pengetahuan konsep dan prinsip mekanik dalam manipulasi alatan.",
        sp: [
          "2.3.1 Mengenal pasti titik kontak semasa memukul dan menendang objek.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t1-aspek-3",
    title: "ASPEK 3.0: KECERGASAN MENINGKATKAN KESIHATAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "3.1",
        tajukTitle: "3.1 Konsep Kecergasan",
        skTitle: "Berkebolehan melakukan aktiviti fizikal berpandukan konsep kecergasan.",
        sp: [
          "3.1.1 Melakukan aktiviti memanaskan badan dan menyejukkan badan.",
        ],
      },
      {
        code: "3.2",
        tajukTitle: "3.2 Kapasiti Aerobik",
        skTitle: "Berkebolehan melakukan senaman meningkatkan kapasiti aerobik.",
        sp: [
          "3.2.1 Melakukan aktiviti berterusan dalam jangka masa yang ditetapkan.",
        ],
      },
      {
        code: "3.5",
        tajukTitle: "3.5 Komposisi Badan",
        skTitle: "Mengenal pasti komposisi badan.",
        sp: [
          "3.5.1 Mengukur ketinggian dan menimbang berat badan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t1-aspek-4",
    title: "ASPEK 4.0: APLIKASI PENGETAHUAN DALAM MENINGKATKAN KECERGASAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "4.1",
        tajukTitle: "4.1 Aplikasi Konsep Kecergasan",
        skTitle: "Mengaplikasikan konsep kecergasan fizikal asas.",
        sp: [
          "4.1.1 Mengenal pasti aktiviti memanaskan badan yang meningkatkan suhu badan dan kadar nadi.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t1-aspek-5",
    title: "ASPEK 5.0: KESUKANAN (DOMAIN AFEKTIF)",
    tajuk: makeTajukList([
      {
        code: "5.1",
        tajukTitle: "5.1 Pengurusan dan Keselamatan",
        skTitle: "Mematuhi dan mengamalkan elemen pengurusan dan keselamatan.",
        sp: [
          "5.1.1 Membuat persediaan diri sebelum, semasa dan selepas aktiviti fizikal.",
        ],
      },
      {
        code: "5.2",
        tajukTitle: "5.2 Tanggungjawab Kendiri",
        skTitle: "Menunjukkan keyakinan dan tanggungjawab kendiri semasa melakukan aktiviti fizikal.",
        sp: [
          "5.2.1 Memperlihatkan rasa seronok melakukan aktiviti baharu bersama rakan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t1-kesihatan-peers",
    title: "1.0 PENDIDIKAN KESIHATAN REPRODUKTIF DAN SOSIAL (PEERS)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Anggota Tubuh Badan dan Kebersihan Diri",
        skTitle: "Kemahiran membuat keputusan dalam konteks kesihatan diri dan reproduktif.",
        sp: [
          "1.1.1 Mengetahui anggota tubuh badan lelaki dan perempuan serta kepentingan menjaga kebersihan diri.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Sentuhan Selamat dan Sentuhan Tidak Selamat",
        skTitle: "Kemahiran menangani pengaruh dalaman serta luaran yang mempengaruhi kesihatan diri.",
        sp: [
          "1.2.1 Menyatakan maksud sentuhan selamat, sentuhan tidak selamat dan sentuhan tidak selesa serta cara berkata TIDAK.",
        ],
      },
      {
        code: "2.1",
        tajukTitle: "2.1 Penyalahgunaan Bahan (Ubat-ubatan)",
        skTitle: "Kemahiran menangani situasi berisiko terhadap penyalahgunaan bahan.",
        sp: [
          "2.1.1 Mengetahui jenis ubat dan kepentingan mematuhi preskripsi doktor.",
        ],
      },
      {
        code: "3.1",
        tajukTitle: "3.1 Pengurusan Mental dan Emosi",
        skTitle: "Kemahiran mengurus mental dan emosi dalam kehidupan harian.",
        sp: [
          "3.1.1 Mengetahui pelbagai emosi iaitu gembira, sedih, takut, marah dan malu.",
        ],
      },
      {
        code: "6.1",
        tajukTitle: "6.1 Pencegahan Penyakit Berjangkit",
        skTitle: "Kemahiran mencegah serta mengurangkan risiko penyakit dalam kehidupan harian.",
        sp: [
          "6.1.1 Mengetahui cara mengelakkan jangkitan kuman dan penyakit berjangkit asas.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t1-kesihatan-pemakanan",
    title: "8.0 PEMAKANAN",
    tajuk: makeTajukList([
      {
        code: "8.1",
        tajukTitle: "8.1 Amalan Pemakanan Sihat",
        skTitle: "Amalan pemakanan sihat dan selamat.",
        sp: [
          "8.1.1 Mengenal pasti makanan dan minuman yang berkhasiat serta selamat dimakan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t1-kesihatan-cemas",
    title: "9.0 PERTOLONGAN CEMAS",
    tajuk: makeTajukList([
      {
        code: "9.1",
        tajukTitle: "9.1 Situasi Kecemasan Asas",
        skTitle: "Pengetahuan asas pertolongan cemas dan kemahiran bertindak dengan bijak.",
        sp: [
          "9.1.1 Mengetahui situasi kecemasan dan cara mendapatkan bantuan orang dewasa.",
        ],
      },
    ]),
  },
];

export const DSKP_PJPK_TAHUN_2_SK: DskpBidang[] = [
  {
    id: "pjpk-t2-aspek-1",
    title: "ASPEK 1.0: KEMAHIRAN PERGERAKAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Konsep Pergerakan dan Ruang Am",
        skTitle: "Berkebolehan melakukan pelbagai pergerakan berdasarkan konsep pergerakan.",
        sp: [
          "1.1.1 Melakukan pergerakan ke ruang am yang telah ditetapkan.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Pergerakan Lokomotor Pelbagai Laluan",
        skTitle: "Berkebolehan melakukan pelbagai pergerakan lokomotor asas.",
        sp: [
          "1.2.1 Melakukan pelbagai pergerakan lokomotor dalam laluan lurus, melengkung dan zig-zag serta melompat melepasi halangan.",
        ],
      },
      {
        code: "1.3",
        tajukTitle: "1.3 Pergerakan Bukan Lokomotor Gabungan",
        skTitle: "Berkebolehan melakukan pelbagai pergerakan bukan lokomotor asas.",
        sp: [
          "1.3.1 Melakukan pergerakan bukan lokomotor dengan alatan dan gabungan pergerakan.",
        ],
      },
      {
        code: "1.4",
        tajukTitle: "1.4 Kemahiran Manipulasi Alatan",
        skTitle: "Berkebolehan melakukan kemahiran manipulasi alatan dengan lakuan yang betul.",
        sp: [
          "1.4.1 Melambung, membaling, menangkap, memukul, mengelecek bola dengan tangan atau kaki serta menanduk bola.",
        ],
      },
      {
        code: "1.5",
        tajukTitle: "1.5 Pergerakan Berirama",
        skTitle: "Berkebolehan melakukan pelbagai pergerakan berirama.",
        sp: [
          "1.5.1 Melakukan rangkaian pergerakan lokomotor dan bukan lokomotor mengikut tempo.",
        ],
      },
      {
        code: "1.7",
        tajukTitle: "1.7 Gimnastik Asas (Imbangan Berpasangan & Berkumpulan)",
        skTitle: "Berkebolehan melakukan pergerakan kawalan badan dan sokongan.",
        sp: [
          "1.7.1 Melakukan imbangan statik dan dinamik secara berpasangan dan berkumpulan.",
        ],
      },
      {
        code: "1.8",
        tajukTitle: "1.8 Gimnastik Asas (Putaran)",
        skTitle: "Berkebolehan melakukan kemahiran putaran dengan lakuan yang betul.",
        sp: [
          "1.8.1 Melakukan guling sisi dan guling depan dengan sokongan.",
        ],
      },
      {
        code: "1.11",
        tajukTitle: "1.11 Rekreasi dan Kesenggangan",
        skTitle: "Berkebolehan melakukan aktiviti rekreasi dan kesenggangan.",
        sp: [
          "1.11.1 Menggunakan konsep jam untuk mencari harta karun dan bermain permainan tradisional galah panjang serta teng-teng.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t2-aspek-2",
    title: "ASPEK 2.0: APLIKASI PENGETAHUAN DALAM PERGERAKAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "2.2",
        tajukTitle: "2.2 Ciri Lakuan Lokomotor dan Bukan Lokomotor",
        skTitle: "Mengaplikasikan pengetahuan konsep pergerakan lokomotor dan bukan lokomotor.",
        sp: [
          "2.2.1 Mengenal pasti ciri-ciri lakuan lokomotor dan bukan lokomotor.",
        ],
      },
      {
        code: "2.4",
        tajukTitle: "2.4 Aplikasi Daya dan Pergerakan Objek",
        skTitle: "Mengaplikasikan pengetahuan prinsip mekanik dalam manipulasi alatan.",
        sp: [
          "2.4.1 Menyatakan perkaitan antara aplikasi daya dengan pergerakan objek.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t2-aspek-3",
    title: "ASPEK 3.0: KECERGASAN MENINGKATKAN KESIHATAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "3.1",
        tajukTitle: "3.1 Konsep Kecergasan",
        skTitle: "Berkebolehan melakukan aktiviti fizikal berpandukan konsep kecergasan.",
        sp: [
          "3.1.1 Melakukan aktiviti meningkatkan suhu badan, kadar pernafasan dan keanjalan otot.",
        ],
      },
      {
        code: "3.4",
        tajukTitle: "3.4 Daya Tahan dan Kekuatan Otot",
        skTitle: "Berkebolehan melakukan senaman meningkatkan daya tahan dan kekuatan otot.",
        sp: [
          "3.4.1 Melakukan senaman kekuatan dan daya tahan otot yang menggunakan berat badan sendiri.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t2-aspek-4",
    title: "ASPEK 4.0: APLIKASI PENGETAHUAN DALAM MENINGKATKAN KECERGASAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "4.5",
        tajukTitle: "4.5 Pertumbuhan Fizikal dan Komposisi Badan",
        skTitle: "Menghubungkaitkan komposisi badan dengan kecergasan fizikal.",
        sp: [
          "4.5.1 Mengenal pasti ciri pertumbuhan fizikal yang normal.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t2-aspek-5",
    title: "ASPEK 5.0: KESUKANAN (DOMAIN AFEKTIF)",
    tajuk: makeTajukList([
      {
        code: "5.1",
        tajukTitle: "5.1 Pengurusan dan Keselamatan",
        skTitle: "Mematuhi dan mengamalkan elemen pengurusan dan keselamatan.",
        sp: [
          "5.1.1 Mematuhi peraturan keselamatan di ruang aktiviti dan menggunakan alatan dengan selamat.",
        ],
      },
      {
        code: "5.4",
        tajukTitle: "5.4 Dinamika Kumpulan",
        skTitle: "Membentuk kumpulan dan bekerjasama dalam kumpulan.",
        sp: [
          "5.4.1 Bekerjasama dalam pasangan dan kumpulan kecil.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t2-kesihatan-peers",
    title: "1.0 PENDIDIKAN KESIHATAN REPRODUKTIF DAN SOSIAL (PEERS)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Postur Badan, Rehat dan Tidur",
        skTitle: "Kemahiran membuat keputusan dalam konteks kesihatan diri dan reproduktif.",
        sp: [
          "1.1.1 Menyatakan kepentingan menjaga postur badan, rehat dan tidur yang mencukupi.",
        ],
      },
      {
        code: "2.1",
        tajukTitle: "2.1 Bahaya Bahan Terlarang",
        skTitle: "Kemahiran menangani situasi berisiko terhadap penyalahgunaan bahan.",
        sp: [
          "2.1.1 Mengetahui bahaya tembakau, alkohol dan dadah serta berkata TIDAK kepada bahan berbahaya.",
        ],
      },
      {
        code: "3.1",
        tajukTitle: "3.1 Pengurusan Emosi Bimbang dan Cemburu",
        skTitle: "Kemahiran mengurus mental dan emosi dalam kehidupan harian.",
        sp: [
          "3.1.1 Menyatakan cara mengurus perasaan bimbang dan cemburu.",
        ],
      },
      {
        code: "6.1",
        tajukTitle: "6.1 Penyakit Berjangkit (HFMD, Konjunktivitis & Denggi)",
        skTitle: "Kemahiran mencegah serta mengurangkan risiko penyakit dalam kehidupan harian.",
        sp: [
          "6.1.1 Mengetahui penyakit berjangkit seperti HFMD, konjunktivitis dan demam denggi serta cara pencegahannya.",
        ],
      },
      {
        code: "7.1",
        tajukTitle: "7.1 Keselamatan Diri",
        skTitle: "Kemahiran kecekapan psikososial untuk menjaga keselamatan diri.",
        sp: [
          "7.1.1 Mengaplikasikan kemahiran berkata TIDAK kepada pelawaan orang yang tidak dikenali.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t2-kesihatan-pemakanan",
    title: "8.0 PEMAKANAN",
    tajuk: makeTajukList([
      {
        code: "8.1",
        tajukTitle: "8.1 Makanan Berkhasiat Harian",
        skTitle: "Amalan pemakanan sihat dan selamat.",
        sp: [
          "8.1.1 Memilih makanan berkhasiat berdasarkan waktu makan harian.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t2-kesihatan-cemas",
    title: "9.0 PERTOLONGAN CEMAS",
    tajuk: makeTajukList([
      {
        code: "9.1",
        tajukTitle: "9.1 Kemalangan dan Kecederaan Ringan",
        skTitle: "Pengetahuan asas pertolongan cemas dan kemahiran bertindak dengan bijak.",
        sp: [
          "9.1.1 Menyatakan jenis kemalangan dan kecederaan ringan serta cara mendapatkan bantuan kecemasan.",
        ],
      },
    ]),
  },
];

export const DSKP_PJPK_TAHUN_3_SK: DskpBidang[] = [
  {
    id: "pjpk-t3-aspek-1",
    title: "ASPEK 1.0: KEMAHIRAN PERGERAKAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Gimnastik Asas (Imbangan Kumpulan)",
        skTitle: "Berkebolehan melakukan pergerakan yang memerlukan kawalan badan dan sokongan.",
        sp: [
          "1.1.1 Melakukan imbangan statik secara berpasangan dan berkumpulan membentuk piramid.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Gimnastik Asas (Hambur dan Pendaratan)",
        skTitle: "Berkebolehan melakukan kemahiran hambur dan pendaratan dengan lakuan betul.",
        sp: [
          "1.2.1 Melakukan hambur menggunakan kaki dan tangan dari aras rendah ke aras tinggi.",
        ],
      },
      {
        code: "1.3",
        tajukTitle: "1.3 Gimnastik Asas (Putaran)",
        skTitle: "Berkebolehan melakukan kemahiran putaran dengan lakuan yang betul.",
        sp: [
          "1.3.1 Melakukan guling depan dan guling belakang dengan lakuan yang betul.",
        ],
      },
      {
        code: "1.5",
        tajukTitle: "1.5 Pergerakan Berirama",
        skTitle: "Berkebolehan melakukan pelbagai corak pergerakan mengikut irama.",
        sp: [
          "1.5.1 Mereka cipta rangkaian pergerakan kreatif bertema mengikut muzik yang didengar.",
        ],
      },
      {
        code: "1.6",
        tajukTitle: "1.6 Kemahiran Asas Permainan Kategori Serangan",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori serangan.",
        sp: [
          "1.6.1 Menghantar, menerima, mengelecek dan memintas bola menggunakan tangan, kaki dan alatan.",
        ],
      },
      {
        code: "1.7",
        tajukTitle: "1.7 Kemahiran Asas Permainan Kategori Jaring",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori jaring.",
        sp: [
          "1.7.1 Melakukan servis, memukul dan menerima bola melepasi jaring.",
        ],
      },
      {
        code: "1.8",
        tajukTitle: "1.8 Kemahiran Asas Permainan Kategori Pukul dan Memadang",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori pukul dan memadang.",
        sp: [
          "1.8.1 Membaling bola atas kepala/bawah tangan serta memukul bola pegun.",
        ],
      },
      {
        code: "1.9",
        tajukTitle: "1.9 Olahraga Asas (Berlari)",
        skTitle: "Berkebolehan melakukan kemahiran asas berlari dengan lakuan betul.",
        sp: [
          "1.9.1 Berlari dalam pelbagai laluan, jarak dan kelajuan.",
        ],
      },
      {
        code: "1.10",
        tajukTitle: "1.10 Olahraga Asas (Melompat)",
        skTitle: "Berkebolehan melakukan kemahiran asas melompat dengan lakuan betul.",
        sp: [
          "1.10.1 Melompat menggunakan sebelah kaki dan mendarat dengan kedua-dua belah kaki.",
        ],
      },
      {
        code: "1.11",
        tajukTitle: "1.11 Olahraga Asas (Membaling)",
        skTitle: "Berkebolehan melakukan kemahiran asas membaling dengan lakuan betul.",
        sp: [
          "1.11.1 Membaling dan melontar objek sfera serta leper.",
        ],
      },
      {
        code: "1.14",
        tajukTitle: "1.14 Rekreasi dan Kesenggangan",
        skTitle: "Berkebolehan melakukan aktiviti rekreasi dan kesenggangan.",
        sp: [
          "1.14.1 Bermain permainan strategi dan tradisional seperti tarik upih, congkak dan dam.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t3-aspek-2",
    title: "ASPEK 2.0: APLIKASI PENGETAHUAN DALAM PERGERAKAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "2.1",
        tajukTitle: "2.1 Faktor Kestabilan dalam Imbangan",
        skTitle: "Mengaplikasikan konsep kawalan badan dan sokongan dalam pergerakan.",
        sp: [
          "2.1.1 Menerangkan faktor kestabilan dalam imbangan statik.",
        ],
      },
      {
        code: "2.6",
        tajukTitle: "2.6 Aplikasi Ruang dan Daya dalam Permainan",
        skTitle: "Mengaplikasikan konsep pergerakan dalam kemahiran asas permainan.",
        sp: [
          "2.6.1 Mengenal pasti ruang kosong dan aplikasi daya dalam permainan asas.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t3-aspek-3",
    title: "ASPEK 3.0: KECERGASAN MENINGKATKAN KESIHATAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "3.1",
        tajukTitle: "3.1 Konsep Kecergasan",
        skTitle: "Berkebolehan melakukan aktiviti fizikal berpandukan konsep kecergasan.",
        sp: [
          "3.1.1 Melakukan aktiviti memanaskan badan khusus sebelum aktiviti fizikal.",
        ],
      },
      {
        code: "3.3",
        tajukTitle: "3.3 Senaman Kelenturan",
        skTitle: "Berkebolehan melakukan senaman kelenturan dengan lakuan betul.",
        sp: [
          "3.3.1 Melakukan senaman regangan dinamik dan statik pada otot utama.",
        ],
      },
      {
        code: "3.4",
        tajukTitle: "3.4 Senaman Kekuatan Otot",
        skTitle: "Berkebolehan melakukan senaman meningkatkan daya tahan dan kekuatan otot.",
        sp: [
          "3.4.1 Melakukan senaman daya tahan dan kekuatan otot seperti ringkuk tubi separa dan tekan tubi ubah suai.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t3-aspek-4",
    title: "ASPEK 4.0: APLIKASI PENGETAHUAN DALAM MENINGKATKAN KECERGASAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "4.1",
        tajukTitle: "4.1 Aplikasi Konsep Memanaskan dan Menyejukkan Badan",
        skTitle: "Mengaplikasikan konsep kecergasan semasa melakukan aktiviti fizikal.",
        sp: [
          "4.1.1 Menyatakan kepentingan memanaskan badan khusus sebelum melakukan senaman.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t3-aspek-5",
    title: "ASPEK 5.0: KESUKANAN (DOMAIN AFEKTIF)",
    tajuk: makeTajukList([
      {
        code: "5.2",
        tajukTitle: "5.2 Tanggungjawab Kendiri",
        skTitle: "Menunjukkan keyakinan dan tanggungjawab kendiri semasa melakukan aktiviti fizikal.",
        sp: [
          "5.2.1 Menerima cabaran, kejayaan dan kekalahan dalam permainan secara berhemah.",
        ],
      },
      {
        code: "5.4",
        tajukTitle: "5.4 Dinamika Kumpulan",
        skTitle: "Membentuk kumpulan dan bekerjasama dalam kumpulan.",
        sp: [
          "5.4.1 Bekerjasama serta membimbing rakan semasa aktiviti berkumpulan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t3-kesihatan-peers",
    title: "1.0 PENDIDIKAN KESIHATAN REPRODUKTIF DAN SOSIAL (PEERS)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Anggota Seksual dan Kehormatan Diri",
        skTitle: "Kemahiran membuat keputusan dalam konteks kesihatan diri dan reproduktif.",
        sp: [
          "1.1.1 Menyatakan maksud anggota seksual dan cara menjaga kehormatan diri.",
        ],
      },
      {
        code: "2.1",
        tajukTitle: "2.1 Bahaya Merokok",
        skTitle: "Kemahiran menangani situasi berisiko terhadap penyalahgunaan bahan.",
        sp: [
          "2.1.1 Menganalisis bahaya merokok kepada kesihatan diri dan persekitaran.",
        ],
      },
      {
        code: "3.1",
        tajukTitle: "3.1 Pengurusan Konflik",
        skTitle: "Kemahiran mengurus mental dan emosi dalam kehidupan harian.",
        sp: [
          "3.1.1 Menjelaskan punca konflik dengan rakan dan ahli keluarga serta cara mengurusnya.",
        ],
      },
      {
        code: "6.1",
        tajukTitle: "6.1 Penyakit Bawaan Nyamuk (Denggi & Malaria)",
        skTitle: "Kemahiran mencegah serta mengurangkan risiko penyakit dalam kehidupan harian.",
        sp: [
          "6.1.1 Mengenal pasti penyakit bawaan nyamuk iaitu demam denggi dan malaria serta langkah pencegahan.",
        ],
      },
      {
        code: "7.1",
        tajukTitle: "7.1 Keselamatan Persekitaran",
        skTitle: "Kemahiran kecekapan psikososial untuk menjaga keselamatan diri.",
        sp: [
          "7.1.1 Mengenal pasti situasi bahaya di rumah, sekolah dan taman permainan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t3-kesihatan-pemakanan",
    title: "8.0 PEMAKANAN",
    tajuk: makeTajukList([
      {
        code: "8.1",
        tajukTitle: "8.1 Pemilihan Snek Sihat",
        skTitle: "Amalan pemakanan sihat dan selamat.",
        sp: [
          "8.1.1 Memilih snek berkhasiat yang rendah gula, garam dan lemak.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t3-kesihatan-cemas",
    title: "9.0 PERTOLONGAN CEMAS",
    tajuk: makeTajukList([
      {
        code: "9.1",
        tajukTitle: "9.1 Kecederaan Ringan (Luka Kecil & Calar)",
        skTitle: "Pengetahuan asas pertolongan cemas dan kemahiran bertindak dengan bijak.",
        sp: [
          "9.1.1 Menyatakan jenis kecederaan ringan (luka kecil, calar) dan langkah bantu mula.",
        ],
      },
    ]),
  },
];

export const DSKP_PJPK_TAHUN_4_SK: DskpBidang[] = [
  {
    id: "pjpk-t4-aspek-1",
    title: "ASPEK 1.0: KEMAHIRAN PERGERAKAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Imbangan Dinamik, Statik dan Songsang",
        skTitle: "Berkebolehan melakukan pergerakan yang memerlukan kawalan badan dan sokongan.",
        sp: [
          "1.1.1 Melakukan imbangan dinamik toe-tug walk dan pergerakan lipan.",
          "1.1.2 Melakukan imbangan statik satu tapak sokongan dan tiga tapak sokongan bersama rakan.",
          "1.1.3 Melakukan imbangan songsang dirian tangan dengan sokongan.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Hambur dan Pendaratan",
        skTitle: "Berkebolehan melakukan kemahiran hambur dan pendaratan dengan lakuan yang betul.",
        sp: [
          "1.2.1 Melakukan hambur tangan dari tempat tinggi ke tempat rendah dengan sokongan.",
        ],
      },
      {
        code: "1.3",
        tajukTitle: "1.3 Kemahiran Putaran",
        skTitle: "Berkebolehan melakukan kemahiran putaran dengan lakuan yang betul.",
        sp: [
          "1.3.1 Melakukan putaran roda (cartwheel).",
          "1.3.2 Melakukan guling depan posisi straddle dan guling belakang.",
        ],
      },
      {
        code: "1.4",
        tajukTitle: "1.4 Kemahiran Gayut dan Ayun",
        skTitle: "Berkebolehan melakukan kemahiran gayut dan ayun dengan lakuan yang betul.",
        sp: [
          "1.4.1 Bergayut dan mengayun pada palang menggunakan genggaman atas, genggaman bawah, dan genggaman campur.",
        ],
      },
      {
        code: "1.5",
        tajukTitle: "1.5 Pergerakan Berirama",
        skTitle: "Berkebolehan melakukan pelbagai corak pergerakan mengikut irama.",
        sp: [
          "1.5.1 Mereka cipta pergerakan kreatif bertema menggunakan props berdasarkan konsep pergerakan mengikut muzik yang didengar.",
          "1.5.2 Mempersembahkan pergerakan kreatif bertema yang direka cipta menggunakan props mengikut muzik yang didengar.",
        ],
      },
      {
        code: "1.6",
        tajukTitle: "1.6 Kemahiran Asas Permainan Kategori Serangan",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori serangan dengan lakuan yang betul.",
        sp: [
          "1.6.1 Menghantar bola ke pelbagai jarak dan arah menggunakan anggota badan dan alatan yang dibenarkan.",
          "1.6.2 Menerima bola dari pelbagai jarak dan arah menggunakan anggota badan dan alatan yang dibenarkan.",
          "1.6.3 Mengelecek bola dalam ruang yang ditentukan.",
          "1.6.4 Melakukan pergerakan mengadang bagi mengecilkan ruang pergerakan pihak lawan.",
        ],
      },
      {
        code: "1.7",
        tajukTitle: "1.7 Kemahiran Asas Permainan Kategori Jaring",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori jaring dengan lakuan yang betul.",
        sp: [
          "1.7.1 Melakukan servis menggunakan tangan, kaki, dan alatan.",
          "1.7.2 Menerima dan menghantar bola menggunakan tangan dan kaki.",
          "1.7.3 Melakukan pukulan pepat dan pukulan kilas menggunakan alatan.",
        ],
      },
      {
        code: "1.8",
        tajukTitle: "1.8 Kemahiran Asas Permainan Kategori Pukul dan Memadang",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori pukul dan memadang dengan lakuan yang betul.",
        sp: [
          "1.8.1 Membaling bola ke sasaran dengan tangan lurus mengikut arah pusingan jam dan lawan arah pusingan jam.",
          "1.8.2 Memukul bola dan bergerak ke kawasan yang ditetapkan.",
          "1.8.3 Menahan bola dengan alat pemukul.",
        ],
      },
      {
        code: "1.9",
        tajukTitle: "1.9 Olahraga Asas (Berlari)",
        skTitle: "Berkebolehan melakukan kemahiran asas berlari dengan lakuan yang betul.",
        sp: [
          "1.9.1 Berlari dalam laluan lurus dan selekoh dengan pelbagai kelajuan.",
          "1.9.2 Berlari berganti-ganti pada pelbagai jarak.",
        ],
      },
      {
        code: "1.10",
        tajukTitle: "1.10 Olahraga Asas (Melompat)",
        skTitle: "Berkebolehan melakukan kemahiran asas melompat dengan lakuan yang betul.",
        sp: [
          "1.10.1 Berlari dan melompat menggunakan sebelah kaki dan mendarat dengan kedua-dua belah kaki.",
          "1.10.2 Berlari dan melompat melepasi halangan pada pelbagai aras.",
        ],
      },
      {
        code: "1.11",
        tajukTitle: "1.11 Olahraga Asas (Membaling)",
        skTitle: "Berkebolehan melakukan kemahiran asas membaling dengan lakuan yang betul.",
        sp: [
          "1.11.1 Membaling, melontar, melempar, dan merejam pelbagai alatan dari posisi duduk, melutut, berdiri, dan rotasi pinggul.",
        ],
      },
      {
        code: "1.14",
        tajukTitle: "1.14 Rekreasi dan Kesenggangan",
        skTitle: "Berkebolehan melakukan aktiviti rekreasi dan kesenggangan.",
        sp: [
          "1.14.1 Mendirikan khemah pasang siap.",
          "1.14.2 Membaca arah mata angin menggunakan kompas untuk mencari harta karun.",
          "1.14.3 Bermain permainan tradisional seperti ting-ting gajah dan ketinting.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t4-aspek-2",
    title: "ASPEK 2.0: APLIKASI PENGETAHUAN DALAM PERGERAKAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "2.1",
        tajukTitle: "2.1 Aplikasi Kawalan Badan dan Sokongan",
        skTitle: "Mengaplikasikan konsep kawalan badan dan sokongan dalam pergerakan.",
        sp: [
          "2.1.1 Menerangkan perbezaan luas tapak sokongan dan kedudukan pusat graviti semasa melakukan pelbagai imbangan statik, dinamik, dan songsang.",
        ],
      },
      {
        code: "2.2",
        tajukTitle: "2.2 Aplikasi Hambur dan Pendaratan",
        skTitle: "Mengaplikasikan konsep hambur dan pendaratan dalam pergerakan.",
        sp: [
          "2.2.1 Menyatakan perkaitan antara pemindahan daya dan sudut pendaratan semasa melakukan hambur.",
        ],
      },
      {
        code: "2.3",
        tajukTitle: "2.3 Aplikasi Konsep Putaran",
        skTitle: "Mengaplikasikan konsep putaran dalam pergerakan.",
        sp: [
          "2.3.1 Mengenal pasti bahagian badan yang digunakan untuk memulakan putaran.",
        ],
      },
      {
        code: "2.5",
        tajukTitle: "2.5 Aplikasi Pergerakan Berirama",
        skTitle: "Mengaplikasikan konsep pergerakan mengikut irama.",
        sp: [
          "2.5.1 Mengenal pasti pergerakan lokomotor, bukan lokomotor, dan konsep pergerakan yang digunakan dalam pergerakan kreatif bertema.",
        ],
      },
      {
        code: "2.6",
        tajukTitle: "2.6 Aplikasi Permainan Kategori Serangan",
        skTitle: "Mengaplikasikan konsep pergerakan dan prinsip mekanik dalam kemahiran asas permainan kategori serangan.",
        sp: [
          "2.6.1 Menerangkan aplikasi daya semasa menghantar dan menerima bola pada pelbagai jarak.",
          "2.6.2 Mengenal pasti ruang yang sesuai untuk bergerak dan menerima bola.",
        ],
      },
      {
        code: "2.7",
        tajukTitle: "2.7 Aplikasi Permainan Kategori Jaring",
        skTitle: "Mengaplikasikan konsep pergerakan dan prinsip mekanik dalam kemahiran asas permainan kategori jaring.",
        sp: [
          "2.7.1 Menyatakan titik kontak pada objek yang dipukul atau diservis.",
        ],
      },
      {
        code: "2.8",
        tajukTitle: "2.8 Aplikasi Permainan Kategori Pukul dan Memadang",
        skTitle: "Mengaplikasikan konsep pergerakan dan prinsip mekanik dalam kemahiran asas permainan kategori pukul dan memadang.",
        sp: [
          "2.8.1 Menyatakan perkaitan antara pemindahan daya dengan jarak pukulan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t4-aspek-3",
    title: "ASPEK 3.0: KECERGASAN MENINGKATKAN KESIHATAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "3.1",
        tajukTitle: "3.1 Konsep Kecergasan",
        skTitle: "Berkebolehan melakukan aktiviti fizikal berpandukan konsep kecergasan.",
        sp: [
          "3.1.1 Melakukan aktiviti yang meningkatkan suhu badan, kadar pernafasan, kadar nadi, dan keanjalan otot.",
          "3.1.2 Melakukan aktiviti menyejukkan badan.",
          "3.1.3 Mengira kadar nadi sebelum dan selepas melakukan aktiviti fizikal.",
        ],
      },
      {
        code: "3.2",
        tajukTitle: "3.2 Kapasiti Aerobik",
        skTitle: "Berkebolehan melakukan senaman meningkatkan kapasiti aerobik.",
        sp: [
          "3.2.1 Melakukan senaman meningkatkan kapasiti aerobik dalam jangka masa yang ditetapkan.",
        ],
      },
      {
        code: "3.3",
        tajukTitle: "3.3 Kelenturan",
        skTitle: "Berkebolehan melakukan senaman kelenturan dengan lakuan yang betul.",
        sp: [
          "3.3.1 Melakukan senaman regangan statik dan dinamik pada otot-otot utama dengan lakuan yang betul.",
        ],
      },
      {
        code: "3.4",
        tajukTitle: "3.4 Daya Tahan dan Kekuatan Otot",
        skTitle: "Berkebolehan melakukan senaman meningkatkan daya tahan dan kekuatan otot.",
        sp: [
          "3.4.1 Melakukan senaman seperti separa cangkung, ringkuk tubi separa, jengkit kaki setempat, lentik belakang, dan tekan tubi ubah suai.",
        ],
      },
      {
        code: "3.5",
        tajukTitle: "3.5 Komposisi Badan",
        skTitle: "Mengenal pasti komposisi badan.",
        sp: [
          "3.5.1 Mengukur ketinggian dan menimbang berat badan.",
          "3.5.2 Merekod pertumbuhan diri dari segi ketinggian dan berat badan.",
        ],
      },
      {
        code: "3.6",
        tajukTitle: "3.6 Mengukur Tahap Kecergasan Fizikal (SEGAK)",
        skTitle: "Mengukur tahap kecergasan fizikal berasaskan kesihatan.",
        sp: [
          "3.6.1 Melakukan ujian kecergasan fizikal dengan menggunakan Bateri Ujian Standard Kecergasan Fizikal Kebangsaan Untuk Murid Sekolah Malaysia (SEGAK).",
          "3.6.2 Merekod keputusan ujian SEGAK.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t4-aspek-4",
    title: "ASPEK 4.0: APLIKASI PENGETAHUAN DALAM MENINGKATKAN KECERGASAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "4.1",
        tajukTitle: "4.1 Konsep Kecergasan",
        skTitle: "Mengaplikasikan konsep kecergasan semasa melakukan aktiviti fizikal.",
        sp: [
          "4.1.1 Mengenal pasti aktiviti memanaskan dan menyejukkan badan.",
          "4.1.2 Menerangkan kepentingan memanaskan dan menyejukkan badan.",
          "4.1.3 Menyatakan hubung kait antara jantung yang cergas dengan kadar nadi pemulihan.",
        ],
      },
      {
        code: "4.2",
        tajukTitle: "4.2 Aplikasi Kapasiti Aerobik",
        skTitle: "Mengaplikasikan konsep asas kapasiti aerobik.",
        sp: [
          "4.2.1 Menyatakan hubung kait antara kapasiti aerobik dengan kekerapan dan jangka masa senaman.",
        ],
      },
      {
        code: "4.3",
        tajukTitle: "4.3 Aplikasi Kelenturan",
        skTitle: "Mengaplikasikan konsep asas kelenturan.",
        sp: [
          "4.3.1 Menyatakan otot-otot utama yang terlibat semasa melakukan regangan.",
        ],
      },
      {
        code: "4.4",
        tajukTitle: "4.4 Aplikasi Kekuatan Otot",
        skTitle: "Mengaplikasikan konsep asas daya tahan dan kekuatan otot.",
        sp: [
          "4.4.1 Menamakan otot-otot utama yang terlibat semasa melakukan senaman kekuatan dan daya tahan otot.",
        ],
      },
      {
        code: "4.5",
        tajukTitle: "4.5 Hubung Kait Komposisi Badan (BMI)",
        skTitle: "Menghubungkaitkan komposisi badan dengan kecergasan fizikal.",
        sp: [
          "4.5.1 Membandingkan Indeks Jisim Badan (BMI) sendiri dengan norma.",
        ],
      },
      {
        code: "4.6",
        tajukTitle: "4.6 Analisis Pencapaian SEGAK",
        skTitle: "Mengenal pasti tahap kecergasan fizikal.",
        sp: [
          "4.6.1 Membandingkan skor pencapaian diri dengan norma ujian SEGAK.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t4-aspek-5",
    title: "ASPEK 5.0: KESUKANAN (DOMAIN AFEKTIF)",
    tajuk: makeTajukList([
      {
        code: "5.1",
        tajukTitle: "5.1 Pengurusan dan Keselamatan",
        skTitle: "Mematuhi dan mengamalkan elemen pengurusan dan keselamatan.",
        sp: [
          "5.1.1 Mengamalkan persediaan diri dan pemakaian yang sesuai mengikut aktiviti fizikal yang dijalankan.",
          "5.1.2 Memeriksa peralatan permainan sebelum melakukan aktiviti.",
          "5.1.3 Menggunakan alatan mengikut kesesuaian aktiviti.",
          "5.1.4 Mematuhi peraturan keselamatan di tempat aktiviti.",
          "5.1.5 Mengenal pasti ruang selamat untuk melakukan aktiviti fizikal.",
        ],
      },
      {
        code: "5.2",
        tajukTitle: "5.2 Tanggungjawab Kendiri",
        skTitle: "Menunjukkan keyakinan dan tanggungjawab kendiri semasa melakukan aktiviti fizikal.",
        sp: [
          "5.2.1 Merekod data kecergasan fizikal.",
          "5.2.2 Melakukan pelbagai pergerakan berkemahiran dengan yakin.",
          "5.2.3 Memberi respons positif terhadap tindakan yang selamat dan tindakan yang berisiko semasa melakukan aktiviti yang mencabar.",
          "5.2.4 Menerima cabaran dan berasa seronok semasa melakukan aktiviti.",
          "5.2.5 Menerima kemenangan dan kekalahan dalam permainan secara positif.",
        ],
      },
      {
        code: "5.3",
        tajukTitle: "5.3 Interaksi Sosial",
        skTitle: "Berkomunikasi dalam pelbagai cara semasa melakukan aktiviti.",
        sp: [
          "5.3.1 Berkomunikasi dengan rakan, guru dan ahli kumpulan semasa melakukan aktiviti fizikal.",
          "5.3.2 Mengiktiraf kelebihan dan menerima kekurangan rakan sebaya.",
          "5.3.3 Memberi dan menerima maklum balas secara terbuka.",
        ],
      },
      {
        code: "5.4",
        tajukTitle: "5.4 Dinamika Kumpulan",
        skTitle: "Membentuk kumpulan dan bekerjasama dalam kumpulan.",
        sp: [
          "5.4.1 Memilih rakan untuk melakukan aktiviti secara berpasangan dan berkumpulan.",
          "5.4.2 Bekerjasama semasa melakukan aktiviti fizikal.",
          "5.4.3 Berperanan sebagai ketua kumpulan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t4-kesihatan-peers",
    title: "1.0 PENDIDIKAN KESIHATAN REPRODUKTIF DAN SOSIAL (PEERS)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Kesihatan Diri dan Reproduktif (Akil Baligh)",
        skTitle: "Kemahiran membuat keputusan dalam konteks kesihatan diri dan reproduktif.",
        sp: [
          "1.1.1 Menyatakan maksud akil baligh.",
          "1.1.2 Membincangkan dan memerihalkan perubahan fizikal lelaki serta perempuan apabila memasuki alam akil baligh.",
          "1.1.3 Menyatakan contoh cara menjaga kebersihan dan kesihatan diri apabila akil baligh.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Pengurusan Perubahan Emosi Akil Baligh",
        skTitle: "Kemahiran menangani pengaruh dalaman serta luaran yang mempengaruhi kesihatan diri dan reproduktif.",
        sp: [
          "1.2.1 Membincangkan cara menangani perubahan emosi semasa akil baligh.",
        ],
      },
      {
        code: "2.1",
        tajukTitle: "2.1 Penyalahgunaan Bahan (Alkohol)",
        skTitle: "Kemahiran menangani situasi berisiko terhadap penyalahgunaan bahan kepada diri, keluarga dan masyarakat.",
        sp: [
          "2.1.1 Mengetahui pelbagai jenis alkohol.",
          "2.1.2 Menganalisis kesan pengambilan alkohol.",
          "2.1.3 Mengaplikasikan kemahiran berkata TIDAK kepada pengambilan alkohol.",
        ],
      },
      {
        code: "3.1",
        tajukTitle: "3.1 Pengurusan Mental dan Emosi (Konflik & Stres)",
        skTitle: "Kemahiran mengurus mental dan emosi dalam kehidupan harian.",
        sp: [
          "3.1.1 Menyatakan maksud konflik dan stres.",
          "3.1.2 Mengenal pasti punca konflik dan stres dalam diri sendiri.",
        ],
      },
      {
        code: "4.1",
        tajukTitle: "4.1 Kekeluargaan dan Gejala Sosial",
        skTitle: "Peranan diri sendiri dan ahli keluarga serta kepentingan institusi kekeluargaan.",
        sp: [
          "4.1.1 Menjelaskan contoh gejala sosial.",
          "4.1.2 Membincangkan peranan dan tanggungjawab ahli keluarga dalam menangani gejala sosial.",
        ],
      },
      {
        code: "5.1",
        tajukTitle: "5.1 Perhubungan dan Komunikasi Berkesan",
        skTitle: "Kemahiran interpersonal dan komunikasi berkesan dalam kehidupan harian.",
        sp: [
          "5.1.1 Mengetahui kepentingan menyayangi diri sendiri dan orang lain.",
          "5.1.2 Menunjukkan cara meluahkan kasih sayang kepada orang lain secara bersopan.",
        ],
      },
      {
        code: "6.1",
        tajukTitle: "6.1 Penyakit Tidak Berjangkit",
        skTitle: "Kemahiran mencegah serta mengurangkan risiko penyakit dalam kehidupan harian.",
        sp: [
          "6.1.1 Menyatakan contoh penyakit tidak berjangkit seperti penyakit jantung, asma, penyakit buah pinggang dan diabetes.",
        ],
      },
      {
        code: "7.1",
        tajukTitle: "7.1 Keselamatan (Pengantunan Kanak-kanak)",
        skTitle: "Kemahiran kecekapan psikososial untuk menjaga keselamatan diri.",
        sp: [
          "7.1.1 Menyatakan maksud pengantunan kanak-kanak.",
          "7.1.2 Memberi contoh situasi pengantunan kanak-kanak dan cara mengelakkannya.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t4-kesihatan-pemakanan",
    title: "8.0 PEMAKANAN",
    tajuk: makeTajukList([
      {
        code: "8.1",
        tajukTitle: "8.1 Piramid Makanan Malaysia",
        skTitle: "Amalan pemakanan sihat dan selamat.",
        sp: [
          "8.1.1 Mengenal pasti jenis makanan mengikut aras Piramid Makanan Malaysia.",
          "8.1.2 Membincangkan fungsi setiap aras Piramid Makanan Malaysia.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t4-kesihatan-cemas",
    title: "9.0 PERTOLONGAN CEMAS",
    tajuk: makeTajukList([
      {
        code: "9.1",
        tajukTitle: "9.1 Bantu Mula Lebam dan Terseliuh",
        skTitle: "Pengetahuan asas pertolongan cemas dan kemahiran bertindak dengan bijak mengikut situasi.",
        sp: [
          "9.1.1 Menyatakan punca kecederaan lebam dan terseliuh.",
          "9.1.2 Membincangkan cara memberi bantu mula untuk kecederaan lebam dan terseliuh.",
        ],
      },
    ]),
  },
];

export const DSKP_PJPK_TAHUN_5_SK: DskpBidang[] = [
  {
    id: "pjpk-t5-aspek-1",
    title: "ASPEK 1.0: KEMAHIRAN PERGERAKAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Gimnastik Asas (Imbangan Piramid)",
        skTitle: "Berkebolehan melakukan pergerakan yang memerlukan kawalan badan dan sokongan.",
        sp: [
          "1.1.1 Melakukan imbangan berpasangan dan berkumpulan membentuk formasi piramid bertiga dan berempat.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Gimnastik Asas (Hambur dan Pendaratan)",
        skTitle: "Berkebolehan melakukan kemahiran hambur dan pendaratan dengan lakuan yang betul.",
        sp: [
          "1.2.1 Melakukan lari landas ke peti lombol, membuat layangan serta mendarat dengan kedua-dua belah kaki.",
        ],
      },
      {
        code: "1.3",
        tajukTitle: "1.3 Gimnastik Asas (Putaran)",
        skTitle: "Berkebolehan melakukan kemahiran putaran dengan lakuan yang betul.",
        sp: [
          "1.3.1 Melakukan putaran menegak 180 darjah dan 360 darjah serta guling depan posisi straddle.",
        ],
      },
      {
        code: "1.4",
        tajukTitle: "1.4 Gimnastik Asas (Gayut dan Ayun)",
        skTitle: "Berkebolehan melakukan kemahiran gayut dan ayun dengan lakuan yang betul.",
        sp: [
          "1.4.1 Bergayut pada palang dengan posisi badan songsang dan mengayun.",
        ],
      },
      {
        code: "1.5",
        tajukTitle: "1.5 Pergerakan Berirama",
        skTitle: "Berkebolehan melakukan pelbagai corak pergerakan mengikut irama.",
        sp: [
          "1.5.1 Mereka cipta dan mempersembahkan tarian rakyat atau pergerakan kreatif bertema berprops.",
        ],
      },
      {
        code: "1.6",
        tajukTitle: "1.6 Kemahiran Permainan Kategori Serangan",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori serangan dengan lakuan betul.",
        sp: [
          "1.6.1 Menghantar bola ke rakan yang diadang, menerima bola sambil bergerak, mengelecek melepasi lawan dan menjaring.",
        ],
      },
      {
        code: "1.7",
        tajukTitle: "1.7 Kemahiran Permainan Kategori Jaring",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori jaring dengan lakuan betul.",
        sp: [
          "1.7.1 Melakukan servis atas kepala/kaki, rejaman/smesy dan adangan.",
        ],
      },
      {
        code: "1.8",
        tajukTitle: "1.8 Kemahiran Permainan Kategori Pukul dan Memadang",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori pukul dan memadang dengan lakuan betul.",
        sp: [
          "1.8.1 Membaling dengan pelbagai kelajuan, memukul bola yang dibaling serta menangkap bola leret dan tinggi.",
        ],
      },
      {
        code: "1.9",
        tajukTitle: "1.9 Olahraga Asas (Berlari & Lari Berpagar)",
        skTitle: "Berkebolehan melakukan kemahiran asas berlari dengan lakuan betul.",
        sp: [
          "1.9.1 Berlari pecut, pertukaran baton dan lari beritma melepasi halangan.",
        ],
      },
      {
        code: "1.10",
        tajukTitle: "1.10 Olahraga Asas (Lompat Tinggi Gaya Gunting)",
        skTitle: "Berkebolehan melakukan kemahiran asas melompat dengan lakuan betul.",
        sp: [
          "1.10.1 Berlari dan melompat menggunakan gaya gunting.",
        ],
      },
      {
        code: "1.11",
        tajukTitle: "1.11 Olahraga Asas (Melontar & Melempar)",
        skTitle: "Berkebolehan melakukan kemahiran asas membaling dengan lakuan betul.",
        sp: [
          "1.11.1 Melontar objek berbentuk sfera dari kedudukan power position dan melempar objek berbentuk leper.",
        ],
      },
      {
        code: "1.14",
        tajukTitle: "1.14 Rekreasi dan Kesenggangan",
        skTitle: "Berkebolehan melakukan aktiviti rekreasi dan kesenggangan.",
        sp: [
          "1.14.1 Menggunakan simpulan dan ikatan untuk membina gajet perkhemahan mudah.",
          "1.14.2 Bermain permainan tradisional seperti Konda-kondi dan Kabbadi asas.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t5-aspek-2",
    title: "ASPEK 2.0: APLIKASI PENGETAHUAN DALAM PERGERAKAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "2.1",
        tajukTitle: "2.1 Aplikasi Pusat Graviti Imbangan Piramid",
        skTitle: "Mengaplikasikan konsep kawalan badan dan sokongan dalam pergerakan.",
        sp: [
          "2.1.1 Mengenal pasti kedudukan pusat graviti dalam imbangan piramid.",
        ],
      },
      {
        code: "2.6",
        tajukTitle: "2.6 Aplikasi Ruang dan Masa Permainan Serangan",
        skTitle: "Mengaplikasikan konsep pergerakan dan prinsip mekanik dalam permainan.",
        sp: [
          "2.6.1 Menerangkan penggunaan ruang dan masa untuk menyerang serta bertahan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t5-aspek-3",
    title: "ASPEK 3.0: KECERGASAN MENINGKATKAN KESIHATAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "3.1",
        tajukTitle: "3.1 Kadar Nadi Latihan",
        skTitle: "Berkebolehan melakukan aktiviti fizikal berpandukan konsep kecergasan.",
        sp: [
          "3.1.1 Mengira kadar nadi latihan (KNL) dan melakukan aktiviti menyejukkan badan.",
        ],
      },
      {
        code: "3.4",
        tajukTitle: "3.4 Kekuatan dan Daya Tahan Otot",
        skTitle: "Berkebolehan melakukan senaman meningkatkan daya tahan dan kekuatan otot.",
        sp: [
          "3.4.1 Melakukan senaman bebanan dan rintangan mudah bagi meningkatkan kekuatan otot.",
        ],
      },
      {
        code: "3.6",
        tajukTitle: "3.6 Ujian Kecergasan Fizikal (SEGAK)",
        skTitle: "Mengukur tahap kecergasan fizikal berasaskan kesihatan.",
        sp: [
          "3.6.1 Melaksanakan ujian SEGAK mengikut prosedur yang ditetapkan.",
          "3.6.2 Merekod keputusan ujian SEGAK.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t5-aspek-4",
    title: "ASPEK 4.0: APLIKASI PENGETAHUAN DALAM MENINGKATKAN KECERGASAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "4.6",
        tajukTitle: "4.6 Analisis Keputusan dan Pelan SEGAK",
        skTitle: "Mengenal pasti tahap kecergasan fizikal.",
        sp: [
          "4.6.1 Membandingkan keputusan ujian SEGAK dengan norma dan merancang pelan kecergasan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t5-aspek-5",
    title: "ASPEK 5.0: KESUKANAN (DOMAIN AFEKTIF)",
    tajuk: makeTajukList([
      {
        code: "5.1",
        tajukTitle: "5.1 Pengurusan dan Keselamatan",
        skTitle: "Mematuhi dan mengamalkan elemen pengurusan dan keselamatan.",
        sp: [
          "5.1.1 Mengenal pasti ruang selamat serta mematuhi peraturan keselamatan semasa aktiviti.",
        ],
      },
      {
        code: "5.4",
        tajukTitle: "5.4 Dinamika Kumpulan",
        skTitle: "Membentuk kumpulan dan bekerjasama dalam kumpulan.",
        sp: [
          "5.4.1 Bekerjasama dalam kumpulan serta menerima peranan ahli kumpulan secara aktif.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t5-kesihatan-peers",
    title: "1.0 PENDIDIKAN KESIHATAN REPRODUKTIF DAN SOSIAL (PEERS)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Sistem Reproduktif Manusia",
        skTitle: "Kemahiran membuat keputusan dalam konteks kesihatan diri dan reproduktif.",
        sp: [
          "1.1.1 Mengetahui sistem reproduktif lelaki dan perempuan serta kitaran haid.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Kebersihan Diri dan Perubahan Fizikal",
        skTitle: "Kemahiran menangani pengaruh dalaman serta luaran yang mempengaruhi kesihatan diri dan reproduktif.",
        sp: [
          "1.2.1 Mengaplikasikan kemahiran mengurus kebersihan diri serta menghormati perubahan fizikal rakan.",
        ],
      },
      {
        code: "2.1",
        tajukTitle: "2.1 Penyalahgunaan Bahan (Inhalan)",
        skTitle: "Kemahiran menangani situasi berisiko terhadap penyalahgunaan bahan.",
        sp: [
          "2.1.1 Mengetahui pelbagai jenis bahan inhalan serta kesan buruknya dan berkata TIDAK.",
        ],
      },
      {
        code: "3.1",
        tajukTitle: "3.1 Pengurusan Emosi dan Konflik Keluarga",
        skTitle: "Kemahiran mengurus mental dan emosi dalam kehidupan harian.",
        sp: [
          "3.1.1 Mengurus emosi apabila menghadapi konflik dengan ahli keluarga dan rakan.",
        ],
      },
      {
        code: "6.1",
        tajukTitle: "6.1 Pencegahan Penyakit Berjangkit",
        skTitle: "Kemahiran mencegah serta mengurangkan risiko penyakit dalam kehidupan harian.",
        sp: [
          "6.1.1 Mencegah penyakit berjangkit seperti demam campak, rubella, cacar air dan beguk.",
        ],
      },
      {
        code: "7.1",
        tajukTitle: "7.1 Menangani Pengaruh Negatif Rakan Sebaya",
        skTitle: "Kemahiran kecekapan psikososial untuk menjaga keselamatan diri.",
        sp: [
          "7.1.1 Menangani pengaruh negatif rakan sebaya dalam menjaga keselamatan diri.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t5-kesihatan-pemakanan",
    title: "8.0 PEMAKANAN",
    tajuk: makeTajukList([
      {
        code: "8.1",
        tajukTitle: "8.1 Label dan Nutrien Makanan",
        skTitle: "Amalan pemakanan sihat dan selamat.",
        sp: [
          "8.1.1 Memahami kepentingan pengambilan makanan mengikut label dan nutrien.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t5-kesihatan-cemas",
    title: "9.0 PERTOLONGAN CEMAS",
    tajuk: makeTajukList([
      {
        code: "9.1",
        tajukTitle: "9.1 Bantu Mula Melecet dan Melecur Ringan",
        skTitle: "Pengetahuan asas pertolongan cemas dan kemahiran bertindak dengan bijak.",
        sp: [
          "9.1.1 Menyatakan punca dan langkah bantu mula kecederaan melecet dan melecur ringan.",
        ],
      },
    ]),
  },
];

export const DSKP_PJPK_TAHUN_6_SK: DskpBidang[] = [
  {
    id: "pjpk-t6-aspek-1",
    title: "ASPEK 1.0: KEMAHIRAN PERGERAKAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Rangkaian Gimnastik (Imbangan)",
        skTitle: "Berkebolehan melakukan pergerakan yang memerlukan kawalan badan dan sokongan.",
        sp: [
          "1.1.1 Melakukan imbangan dinamik, statik dan songsang dalam rangkaian pergerakan.",
        ],
      },
      {
        code: "1.2",
        tajukTitle: "1.2 Lari Landas dan Hambur",
        skTitle: "Berkebolehan melakukan kemahiran hambur dan pendaratan dengan lakuan betul.",
        sp: [
          "1.2.1 Melakukan lari landas ke papan anjal, menghambur serta membuat layangan dan pendaratan.",
        ],
      },
      {
        code: "1.3",
        tajukTitle: "1.3 Rangkaian Putaran",
        skTitle: "Berkebolehan melakukan kemahiran putaran dengan lakuan yang betul.",
        sp: [
          "1.3.1 Melakukan putaran roda, guling depan dan guling belakang dalam rangkaian.",
        ],
      },
      {
        code: "1.4",
        tajukTitle: "1.4 Gayut dan Ayun",
        skTitle: "Berkebolehan melakukan kemahiran gayut dan ayun dengan lakuan yang betul.",
        sp: [
          "1.4.1 Bergayut pada palang dengan sokongan lengan serta melakukan hayunan.",
        ],
      },
      {
        code: "1.5",
        tajukTitle: "1.5 Pergerakan Berirama",
        skTitle: "Berkebolehan melakukan pelbagai corak pergerakan mengikut irama.",
        sp: [
          "1.5.1 Mereka cipta dan mempersembahkan rangkaian tarian tradisional atau moden menggunakan konsep pergerakan mengikut muzik.",
        ],
      },
      {
        code: "1.6",
        tajukTitle: "1.6 Permainan Kategori Serangan",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori serangan.",
        sp: [
          "1.6.1 Melakukan hantaran, menerima, mengadang dan menjaring dalam situasi permainan kecil.",
        ],
      },
      {
        code: "1.7",
        tajukTitle: "1.7 Permainan Kategori Jaring",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori jaring.",
        sp: [
          "1.7.1 Melakukan servis, smesy/rejaman, adangan dan pukulan lob dalam permainan jaring.",
        ],
      },
      {
        code: "1.8",
        tajukTitle: "1.8 Permainan Kategori Pukul dan Memadang",
        skTitle: "Berkebolehan melakukan kemahiran asas permainan kategori pukul dan memadang.",
        sp: [
          "1.8.1 Membaling bola pelbagai aras, memukul bola serta memadang dalam permainan pukul dan memadang.",
        ],
      },
      {
        code: "1.9",
        tajukTitle: "1.9 Olahraga Asas (Lari Berpagar)",
        skTitle: "Berkebolehan melakukan kemahiran asas berlari dengan lakuan betul.",
        sp: [
          "1.9.1 Berlari pecut dan lari beritma melepasi beberapa halangan berterusan.",
        ],
      },
      {
        code: "1.10",
        tajukTitle: "1.10 Olahraga Asas (Lompat Tinggi & Lompat Jauh)",
        skTitle: "Berkebolehan melakukan kemahiran asas melompat dengan lakuan betul.",
        sp: [
          "1.10.1 Berlari dan melompat melepasi palang serta melompat jauh dengan teknik lonjakan betul.",
        ],
      },
      {
        code: "1.11",
        tajukTitle: "1.11 Olahraga Asas (Lontaran & Rejaman)",
        skTitle: "Berkebolehan melakukan kemahiran asas membaling dengan lakuan betul.",
        sp: [
          "1.11.1 Melontar peluru, melempar cakera getah dan merejam objek berbentuk rod dari kedudukan power position.",
        ],
      },
      {
        code: "1.14",
        tajukTitle: "1.14 Rekreasi dan Kesenggangan",
        skTitle: "Berkebolehan melakukan aktiviti rekreasi dan kesenggangan.",
        sp: [
          "1.14.1 Menjejak arah berdasarkan kad pandu arah dan kompas dalam aktiviti orienteering.",
          "1.14.2 Bermain permainan tradisional seperti Libat dan Tok Harimau.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t6-aspek-2",
    title: "ASPEK 2.0: APLIKASI PENGETAHUAN DALAM PERGERAKAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "2.6",
        tajukTitle: "2.6 Aplikasi Strategi Permainan",
        skTitle: "Mengaplikasikan konsep pergerakan dan strategi dalam permainan.",
        sp: [
          "2.6.1 Memilih dan menjelaskan strategi serangan dan pertahanan yang berkesan dalam permainan.",
        ],
      },
      {
        code: "2.10",
        tajukTitle: "2.10 Aplikasi Prinsip Mekanik Olahraga",
        skTitle: "Mengaplikasikan konsep pergerakan dan prinsip mekanik dalam olahraga asas.",
        sp: [
          "2.10.1 Mengenal pasti sudut lonjakan dan titik pelepasan daya dalam olahraga.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t6-aspek-3",
    title: "ASPEK 3.0: KECERGASAN MENINGKATKAN KESIHATAN (DOMAIN PSIKOMOTOR)",
    tajuk: makeTajukList([
      {
        code: "3.1",
        tajukTitle: "3.1 Perancangan Latihan Prinsip FITT",
        skTitle: "Berkebolehan melakukan aktiviti fizikal berpandukan konsep kecergasan.",
        sp: [
          "3.1.1 Merancang sesi memanaskan badan, menyejukkan badan dan senaman aerobik berpandukan prinsip FITT.",
        ],
      },
      {
        code: "3.6",
        tajukTitle: "3.6 Ujian Kecergasan Fizikal (SEGAK)",
        skTitle: "Mengukur tahap kecergasan fizikal berasaskan kesihatan.",
        sp: [
          "3.6.1 Melaksanakan ujian SEGAK mengikut prosedur yang ditetapkan.",
          "3.6.2 Merekod keputusan ujian SEGAK.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t6-aspek-4",
    title: "ASPEK 4.0: APLIKASI PENGETAHUAN DALAM MENINGKATKAN KECERGASAN (DOMAIN KOGNITIF)",
    tajuk: makeTajukList([
      {
        code: "4.6",
        tajukTitle: "4.6 Analisis Pencapaian SEGAK",
        skTitle: "Mengenal pasti tahap kecergasan fizikal.",
        sp: [
          "4.6.1 Menganalisis skor ujian SEGAK dengan norma serta merancang tindakan susulan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t6-aspek-5",
    title: "ASPEK 5.0: KESUKANAN (DOMAIN AFEKTIF)",
    tajuk: makeTajukList([
      {
        code: "5.2",
        tajukTitle: "5.2 Tanggungjawab Kendiri dan Etika",
        skTitle: "Menunjukkan keyakinan dan tanggungjawab kendiri semasa melakukan aktiviti fizikal.",
        sp: [
          "5.2.1 Mengamalkan etika kesukanan, integriti dan kerjasama berpasukan.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t6-kesihatan-peers",
    title: "1.0 PENDIDIKAN KESIHATAN REPRODUKTIF DAN SOSIAL (PEERS)",
    tajuk: makeTajukList([
      {
        code: "1.1",
        tajukTitle: "1.1 Perubahan Fizikal dan Emosi Awal Remaja",
        skTitle: "Kemahiran membuat keputusan dalam konteks kesihatan diri dan reproduktif.",
        sp: [
          "1.1.1 Menganalisis perubahan fizikal serta emosi apabila memasuki alam remaja.",
        ],
      },
      {
        code: "2.1",
        tajukTitle: "2.1 Penyalahgunaan Dadah",
        skTitle: "Kemahiran menangani situasi berisiko terhadap penyalahgunaan bahan.",
        sp: [
          "2.1.1 Menerangkan bahaya dan kesan buruk penyalahgunaan dadah terhadap diri, keluarga dan masyarakat.",
        ],
      },
      {
        code: "3.1",
        tajukTitle: "3.1 Pengurusan Stres",
        skTitle: "Kemahiran mengurus mental dan emosi dalam kehidupan harian.",
        sp: [
          "3.1.1 Mengaplikasikan teknik mengurus stres secara positif.",
        ],
      },
      {
        code: "6.1",
        tajukTitle: "6.1 Penyakit Bawaan Makanan dan Air",
        skTitle: "Kemahiran mencegah serta mengurangkan risiko penyakit dalam kehidupan harian.",
        sp: [
          "6.1.1 Memahami penyakit bawaan makanan dan air serta langkah pencegahan keracunan makanan.",
        ],
      },
      {
        code: "7.1",
        tajukTitle: "7.1 Keselamatan Komuniti",
        skTitle: "Kemahiran kecekapan psikososial untuk menjaga keselamatan diri.",
        sp: [
          "7.1.1 Mengenal pasti cara menangani pengaruh persekitaran dan tekanan rakan sebaya yang berisiko.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t6-kesihatan-pemakanan",
    title: "8.0 PEMAKANAN",
    tajuk: makeTajukList([
      {
        code: "8.1",
        tajukTitle: "8.1 Makanan Segar berbanding Makanan Diproses",
        skTitle: "Amalan pemakanan sihat dan selamat.",
        sp: [
          "8.1.1 Membandingkan nilai pemakanan makanan segar dengan makanan diproses.",
        ],
      },
    ]),
  },
  {
    id: "pjpk-t6-kesihatan-cemas",
    title: "9.0 PERTOLONGAN CEMAS",
    tajuk: makeTajukList([
      {
        code: "9.1",
        tajukTitle: "9.1 Peti Pertolongan Cemas",
        skTitle: "Pengetahuan asas pertolongan cemas dan kemahiran bertindak dengan bijak.",
        sp: [
          "9.1.1 Mengenal pasti alatan asas dalam peti pertolongan cemas serta kegunaannya.",
        ],
      },
    ]),
  },
];
