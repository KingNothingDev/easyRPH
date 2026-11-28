import { DSKP_MATEMATIK_TAHUN_4_SK, DskpBidang } from "./dskpMatematikTahun4";

export interface KssrDskpDocument {
  id: string;
  title: string;
  arasKelas: string;
  mataPelajaran: string;
  kategoriBidang: string;
  aliran: "SK" | "SJKC" | "SJKT" | "Umum";
  bpkUrl: string;
  organisasiKandungan: DskpBidang[];
}

export const KSSR_DSKP_CATALOG: KssrDskpDocument[] = [
  // TAHUN 4 (Tahap 2)
  {
    id: "kssr-semakan-2017-matematik-t4-sk",
    title: "DSKP KSSR (Semakan 2017) Matematik Tahun 4 (SK)",
    arasKelas: "Tahun 4",
    mataPelajaran: "Matematik",
    kategoriBidang: "Sains & Matematik",
    aliran: "SK",
    bpkUrl:
      "https://bpk.moe.gov.my/kurikulum/kssr/kssr-tahun-3-1/156-dskp-kssr-semakan-2017-matematik-tahun-4/file",
    organisasiKandungan: DSKP_MATEMATIK_TAHUN_4_SK,
  },
  {
    id: "kssr-semakan-2017-bm-t4-sk",
    title: "DSKP KSSR (Semakan 2017) Bahasa Melayu Tahun 4 (SK)",
    arasKelas: "Tahun 4",
    mataPelajaran: "Bahasa Melayu",
    kategoriBidang: "Bahasa",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "bm-t4-mendengar-bertutur",
        title: "KEMAHIRAN MENDENGAR DAN BERTUTUR",
        tajuk: [
          {
            code: "1.1",
            title: "1.1 Mendengar dan memberikan respons semasa berkomunikasi",
            standardKandungan: [
              {
                code: "1.1",
                title: "1.1 Mendengar dan memberikan respons semasa berkomunikasi dalam situasi formal dan tidak formal",
                standardPembelajaran: [
                  "1.1.1 Mendengar, mengecam sebutan, dan menyebut sesuatu yang diujarkan semula dalam situasi tidak formal.",
                  "1.1.2 Mendengar, memahami dan memberikan respons terhadap ujaran yang terdapat dalam situasi tidak formal.",
                  "1.1.3 Mendengar, mentafsir dan memberikan respons terhadap soalan secara kritis dan kreatif.",
                ],
              },
            ],
          },
          {
            code: "1.2",
            title: "1.2 Bertutur untuk menyampaikan maklumat dan idea",
            standardKandungan: [
              {
                code: "1.2",
                title: "1.2 Bertutur untuk menyampaikan maklumat dan idea bagi pelbagai tujuan",
                standardPembelajaran: [
                  "1.2.1 Bertutur untuk menilai, dan memberikan alasan tentang sesuatu perkara secara bertatasusila mengikut konteks.",
                  "1.2.2 Menjelaskan dan membanding beza maklumat tersurat dan tersirat dengan menggunakan idea yang kritis dan kreatif.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "bm-t4-membaca",
        title: "KEMAHIRAN MEMBACA",
        tajuk: [
          {
            code: "2.1",
            title: "2.1 Asas membaca dan memahami",
            standardKandungan: [
              {
                code: "2.1",
                title: "2.1 Asas membaca dan memahami pelbagai bahan",
                standardPembelajaran: [
                  "2.1.1 Membaca dan memahami petikan dengan sebutan yang betul dan intonasi yang sesuai.",
                ],
              },
              {
                code: "2.2",
                title: "2.2 Membaca, memahami, dan menaakul bahan multimedia",
                standardPembelajaran: [
                  "2.2.1 Membaca dan memahami bahan grafik daripada multimedia untuk membuat gambaran.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "bm-t4-menulis",
        title: "KEMAHIRAN MENULIS",
        tajuk: [
          {
            code: "3.2",
            title: "3.2 Menulis perkataan, frasa, dan ayat yang bermakna",
            standardKandungan: [
              {
                code: "3.2",
                title: "3.2 Menulis perkataan, frasa, dan ayat yang bermakna",
                standardPembelajaran: [
                  "3.2.1 Membina dan menulis ayat, dan perenggan daripada bahan multimedia.",
                  "3.2.2 Menghasilkan jawapan pemahaman berdasarkan soalan bertumpu dan bercapah secara kritis dan kreatif.",
                ],
              },
              {
                code: "3.3",
                title: "3.3 Menghasilkan penulisan",
                standardPembelajaran: [
                  "3.3.1 Menulis draf, dan menghasilkan penulisan imaginatif dan deskriptif.",
                  "3.3.2 Mengedit dan memurnikan ayat daripada aspek ejaan, tanda baca dan penggunaan imbuhan.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-bi-t4-sk",
    title: "DSKP KSSR (Semakan 2017) Bahasa Inggeris Tahun 4 (SK)",
    arasKelas: "Tahun 4",
    mataPelajaran: "Bahasa Inggeris",
    kategoriBidang: "Bahasa",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "bi-t4-listening-speaking",
        title: "LISTENING & SPEAKING",
        tajuk: [
          {
            code: "1.1",
            title: "1.1 Recognise and reproduce target language sounds / Understand meaning",
            standardKandungan: [
              {
                code: "1.2",
                title: "1.2 Understand meaning in a variety of familiar contexts",
                standardPembelajaran: [
                  "1.2.1 Understand with support the main idea of longer simple texts.",
                  "1.2.2 Understand with support specific information and details of longer simple texts.",
                ],
              },
              {
                code: "2.1",
                title: "2.1 Communicate simple information intelligibly",
                standardPembelajaran: [
                  "2.1.1 Explain and give reasons for basic opinions.",
                  "2.1.4 Give reasons for simple predictions.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "bi-t4-reading-writing",
        title: "READING & WRITING",
        tajuk: [
          {
            code: "3.2",
            title: "3.2 Understand a variety of linear and non-linear print and digital texts",
            standardKandungan: [
              {
                code: "3.2",
                title: "3.2 Understand texts using appropriate reading strategies",
                standardPembelajaran: [
                  "3.2.1 Understand the main idea of simple texts of one or two paragraphs.",
                  "3.2.2 Understand specific information and details of simple texts of one or two paragraphs.",
                ],
              },
              {
                code: "4.2",
                title: "4.2 Communicate basic information intelligibly for a range of purposes",
                standardPembelajaran: [
                  "4.2.1 Explain and give reasons for simple opinions.",
                  "4.2.4 Describe people and objects using suitable statements.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-sains-t4-sk",
    title: "DSKP KSSR (Semakan 2017) Sains Tahun 4 (SK)",
    arasKelas: "Tahun 4",
    mataPelajaran: "Sains",
    kategoriBidang: "Sains & Matematik",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "sc-t4-inkuiri",
        title: "INKUIRI DALAM SAINS",
        tajuk: [
          {
            code: "1.0",
            title: "1.0 KEMAHIRAN SAINTIFIK",
            standardKandungan: [
              {
                code: "1.1",
                title: "1.1 Kemahiran Proses Sains",
                standardPembelajaran: [
                  "1.1.1 Memerhati dengan menggunakan semua deria yang terlibat dan alat jika perlu untuk membuat pemerhatian secara kualitatif.",
                  "1.1.2 Mengelas dengan membandingkan atau mengenal pasti persamaan dan perbezaan berdasarkan ciri sepunya.",
                  "1.1.3 Mengukur dan menggunakan nombor dengan menggunakan alat dan unit piawai dengan teknik yang betul.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "sc-t4-hayat",
        title: "SAINS HAYAT",
        tajuk: [
          {
            code: "2.0",
            title: "2.0 MANUSIA",
            standardKandungan: [
              {
                code: "2.1",
                title: "2.1 Pernafasan Manusia",
                standardPembelajaran: [
                  "2.1.1 Mengenal pasti organ yang terlibat dalam proses pernafasan.",
                  "2.1.2 Memerihalkan proses pernafasan dari aspek laluan udara dan pertukaran gas yang berlaku di peparu.",
                ],
              },
            ],
          },
          {
            code: "4.0",
            title: "4.0 TUMBUHAN",
            standardKandungan: [
              {
                code: "4.2",
                title: "4.2 Fotosintesis",
                standardPembelajaran: [
                  "4.2.1 Menyatakan maksud fotosintesis.",
                  "4.2.2 Menyenaraikan keperluan tumbuhan semasa proses fotosintesis.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "sc-t4-fizikal",
        title: "SAINS FIZIKAL",
        tajuk: [
          {
            code: "5.0",
            title: "5.0 SIFAT CAHAYA",
            standardKandungan: [
              {
                code: "5.1",
                title: "5.1 Cahaya Bergerak Lurus",
                standardPembelajaran: [
                  "5.1.1 Menyatakan cahaya bergerak lurus dengan menjalankan aktiviti.",
                  "5.1.2 Membanding dan membezakan bayang-bayang yang terhasil apabila cahaya dihalang oleh objek lutsinar, lutcahaya dan legap.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-sejarah-t4-sk",
    title: "DSKP KSSR (Semakan 2017) Sejarah Tahun 4 (SK)",
    arasKelas: "Tahun 4",
    mataPelajaran: "Sejarah",
    kategoriBidang: "Kemanusiaan",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "sej-t4-awal",
        title: "MARI BELAJAR SEJARAH",
        tajuk: [
          {
            code: "1.0",
            title: "1.0 MENGENALI SEJARAH",
            standardKandungan: [
              {
                code: "1.1",
                title: "1.1 Pengertian Sejarah dan Kemahiran Sejarah",
                standardPembelajaran: [
                  "1.1.1 Menyatakan pengertian sejarah.",
                  "1.1.2 Mengenal pasti konsep masa dalam sejarah.",
                  "1.1.3 Menghuraikan sumber sejarah.",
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
                title: "5.1 Tokoh Terbilang",
                standardPembelajaran: [
                  "5.1.1 Menyatakan maksud tokoh terbilang.",
                  "5.1.2 Menjelaskan kedudukan tokoh terbilang dalam masyarakat Melayu lama.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-rbt-t4-sk",
    title: "DSKP KSSR (Semakan 2017) Reka Bentuk dan Teknologi Tahun 4 (SK)",
    arasKelas: "Tahun 4",
    mataPelajaran: "Reka Bentuk dan Teknologi",
    kategoriBidang: "Teknologi & Vokasional",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "rbt-t4-keselamatan",
        title: "KESELAMATAN BENGKEL & ASAS REKA BENTUK",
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
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-pi-t4-sk",
    title: "DSKP KSSR (Semakan 2017) Pendidikan Islam Tahun 4 (SK)",
    arasKelas: "Tahun 4",
    mataPelajaran: "Pendidikan Islam",
    kategoriBidang: "Pendidikan Islam & Moral",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "pi-t4-alquran",
        title: "BIDANG AL-QURAN & AKIDAH",
        tajuk: [
          {
            code: "1.1",
            title: "1.1 Tilawah dan Kefahaman Surah Al-Qari'ah & Al-Takathur",
            standardKandungan: [
              {
                code: "1.1",
                title: "1.1 Membaca dan mengamalkan Surah Al-Qari'ah dengan betul dan bertajwid",
                standardPembelajaran: [
                  "1.1.1 Membaca Surah Al-Qari'ah dengan betul dan bertajwid.",
                  "1.1.2 Merumuskan kefahaman Surah Al-Qari'ah serta mengamalkannya.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // TAHUN 1 - 3 & TAHUN 5 - 6 (KSSR Semakan 2017 Catalog from bpk.moe.gov.my/kurikulum/kssr)
  {
    id: "kssr-semakan-2017-bm-t1-sk",
    title: "DSKP KSSR (Semakan 2017) Bahasa Melayu Tahun 1 (SK)",
    arasKelas: "Tahun 1",
    mataPelajaran: "Bahasa Melayu",
    kategoriBidang: "Bahasa",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "bm-t1-asas",
        title: "KEMAHIRAN MENDENGAR, BERTUTUR, MEMBACA & MENULIS",
        tajuk: [
          {
            code: "1.1",
            title: "1.1 Mendengar dan memberikan respons",
            standardKandungan: [
              {
                code: "1.1",
                title: "1.1 Mendengar dan memberikan respons",
                standardPembelajaran: [
                  "1.1.1 Mengajuk, dan menyebut perkataan, frasa dan ayat yang mengandungi pelbagai bunyi dengan betul.",
                  "1.1.2 Mendengar, memahami, dan memberikan respons terhadap soalan, suruhan dan pesanan.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-math-t2-sk",
    title: "DSKP KSSR (Semakan 2017) Matematik Tahun 2 (SK)",
    arasKelas: "Tahun 2",
    mataPelajaran: "Matematik",
    kategoriBidang: "Sains & Matematik",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "math-t2-nombor",
        title: "NOMBOR DAN OPERASI",
        tajuk: [
          {
            code: "1.0",
            title: "1.0 NOMBOR BULAT HINGGA 1000",
            standardKandungan: [
              {
                code: "1.1",
                title: "1.1 Nilai nombor",
                standardPembelajaran: [
                  "1.1.1 Menamakan nombor hingga 1000.",
                  "1.1.2 Menentukan nilai nombor hingga 1000.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-sains-t3-sk",
    title: "DSKP KSSR (Semakan 2017) Sains Tahun 3 (SK)",
    arasKelas: "Tahun 3",
    mataPelajaran: "Sains",
    kategoriBidang: "Sains & Matematik",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "sc-t3-hayat",
        title: "SAINS HAYAT",
        tajuk: [
          {
            code: "3.0",
            title: "3.0 MANUSIA",
            standardKandungan: [
              {
                code: "3.1",
                title: "3.1 Gigi",
                standardPembelajaran: [
                  "3.1.1 Memerihalkan jenis gigi dan fungsinya.",
                  "3.1.2 Melabelkan struktur gigi.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-bm-t5-sk",
    title: "DSKP KSSR (Semakan 2017) Bahasa Melayu Tahun 5 (SK)",
    arasKelas: "Tahun 5",
    mataPelajaran: "Bahasa Melayu",
    kategoriBidang: "Bahasa",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "bm-t5-menulis",
        title: "KEMAHIRAN MENULIS",
        tajuk: [
          {
            code: "3.3",
            title: "3.3 Menghasilkan penulisan",
            standardKandungan: [
              {
                code: "3.3",
                title: "3.3 Menghasilkan penulisan",
                standardPembelajaran: [
                  "3.3.1 Mendraf dan menghasilkan penulisan berformat, dan tidak berformat.",
                  "3.3.2 Mengedit dan memurnikan perenggan daripada aspek ejaan, tanda baca, penggunaan imbuhan, penggunaan kata, dan struktur ayat.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-math-t5-sk",
    title: "DSKP KSSR (Semakan 2017) Matematik Tahun 5 (SK)",
    arasKelas: "Tahun 5",
    mataPelajaran: "Matematik",
    kategoriBidang: "Sains & Matematik",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "math-t5-nombor",
        title: "NOMBOR DAN OPERASI",
        tajuk: [
          {
            code: "1.0",
            title: "1.0 NOMBOR BULAT DAN OPERASI ASAS",
            standardKandungan: [
              {
                code: "1.1",
                title: "1.1 Nilai nombor",
                standardPembelajaran: [
                  "1.1.1 Menyatakan nombor hingga 1 000 000.",
                  "1.1.2 Menentukan nilai nombor hingga 1 000 000.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-sains-t6-sk",
    title: "DSKP KSSR (Semakan 2017) Sains Tahun 6 (SK)",
    arasKelas: "Tahun 6",
    mataPelajaran: "Sains",
    kategoriBidang: "Sains & Matematik",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "sc-t6-daya",
        title: "SAINS FIZIKAL",
        tajuk: [
          {
            code: "6.0",
            title: "6.0 DAYA",
            standardKandungan: [
              {
                code: "6.2",
                title: "6.2 Daya Geseran",
                standardPembelajaran: [
                  "6.2.1 Menyatakan maksud daya geseran dengan menjalankan aktiviti.",
                  "6.2.2 Menerangkan kesan daya geseran melalui aktiviti penyiasatan saintifik.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "kssr-semakan-2017-math-t6-sk",
    title: "DSKP KSSR (Semakan 2017) Matematik Tahun 6 (SK)",
    arasKelas: "Tahun 6",
    mataPelajaran: "Matematik",
    kategoriBidang: "Sains & Matematik",
    aliran: "SK",
    bpkUrl: "https://bpk.moe.gov.my/kurikulum/kssr",
    organisasiKandungan: [
      {
        id: "math-t6-nombor",
        title: "NOMBOR DAN OPERASI",
        tajuk: [
          {
            code: "1.0",
            title: "1.0 NOMBOR BULAT DAN OPERASI",
            standardKandungan: [
              {
                code: "1.1",
                title: "1.1 Nombor hingga 10 000 000",
                standardPembelajaran: [
                  "1.1.1 Membaca, menyebut dan menulis sebarang nombor hingga 10 000 000.",
                  "1.2.1 Menyelesaikan ayat matematik melibatkan nombor bulat, pecahan jutan dan perpuluhan juta.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
