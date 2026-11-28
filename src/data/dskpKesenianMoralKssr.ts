import { DskpBidang } from "./dskpMatematikTahun4";

function buildPendidikanKesenian(
  year: 1 | 2 | 3,
  svFocus: string,
  svKarya: string,
  muzikFocus: string,
  rekoderOrAlat: string
): DskpBidang[] {
  const prefix = `kes-t${year}`;
  return [
    {
      id: `${prefix}-modul-1`,
      title: "1.0 MODUL BAHASA SENI (SENI VISUAL & MUZIK)",
      tajuk: [
        {
          code: "1.1",
          title: "1.1 Bahasa Seni Visual",
          standardKandungan: [
            {
              code: "1.1",
              title: `1.1 Bahasa Seni Visual (${svFocus})`,
              standardPembelajaran: [
                `1.1.1 Mengenal pasti, menerangkan dan membandingkan bahasa seni visual (unsur seni dan prinsip rekaan) dalam karya Tahun ${year}.`,
              ],
            },
          ],
        },
        {
          code: "1.2",
          title: "1.2 Bahasa Muzik",
          standardKandungan: [
            {
              code: "1.2",
              title: `1.2 Bahasa Muzik (${muzikFocus})`,
              standardPembelajaran: [
                `1.2.1 Mengenal, memahami dan membezakan elemen muzik (pic, tempo, dinamik, warna ton, detik, irama dan tekstur) Tahun ${year}.`,
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${prefix}-modul-2`,
      title: "2.0 MODUL KEMAHIRAN SENI (SENI VISUAL & MUZIK)",
      tajuk: [
        {
          code: "2.1",
          title: "2.1 Kemahiran Seni Visual",
          standardKandungan: [
            {
              code: "2.1",
              title: "2.1 Kemahiran Seni Visual (Penerokaan Media dan Teknik)",
              standardPembelajaran: [
                `2.1.1 Mengaplikasikan pengetahuan bahasa seni visual, media serta teknik dan proses dalam penghasilan karya ${svKarya}.`,
              ],
            },
          ],
        },
        {
          code: "2.2",
          title: "2.2 Kemahiran Muzik",
          standardKandungan: [
            {
              code: "2.2",
              title: "2.2 Kemahiran Muzik (Nyanyian, Perkusi & Pergerakan)",
              standardPembelajaran: [
                `2.2.1 Menyanyi lagu dengan sebutan, pic dan tempo yang betul serta memainkan ${rekoderOrAlat}.`,
                "2.2.2 Membuat pergerakan mengikut detik, tempo dan lirik lagu.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${prefix}-modul-3`,
      title: "3.0 MODUL KREATIVITI DAN INOVASI",
      tajuk: [
        {
          code: "3.1",
          title: "3.1 Penghasilan Karya Kreatif Seni Visual",
          standardKandungan: [
            {
              code: "3.1",
              title: "3.1 Penghasilan Karya Kreatif",
              standardPembelajaran: [
                "3.1.1 Menghasilkan karya kreatif dalam empat bidang (Menggambar, Membuat Corak & Rekaan, Membentuk & Membuat Binaan, Mengenal Kraf Tradisional).",
              ],
            },
          ],
        },
        {
          code: "3.2",
          title: "3.2 Pengkaryaan Muzik",
          standardKandungan: [
            {
              code: "3.2",
              title: "3.2 Pengkaryaan Muzik",
              standardPembelajaran: [
                "3.2.1 Menghasilkan bunyi atau mencipta corak irama mudah secara kreatif.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${prefix}-modul-4`,
      title: "4.0 MODUL APRESIASI KESENIAN",
      tajuk: [
        {
          code: "4.1",
          title: "4.1 Penghayatan Karya Seni Visual",
          standardKandungan: [
            {
              code: "4.1",
              title: "4.1 Penghayatan Karya Seni Visual",
              standardPembelajaran: [
                "4.1.1 Memerihalkan karya sendiri dan rakan secara lisan dengan menggunakan bahasa seni visual.",
              ],
            },
          ],
        },
        {
          code: "4.2",
          title: "4.2 Penghayatan Karya Muzik",
          standardKandungan: [
            {
              code: "4.2",
              title: "4.2 Penghayatan Karya Muzik",
              standardPembelajaran: [
                "4.2.1 Mengenal pasti dan menghayati muzik tradisional dan moden masyarakat Malaysia.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${prefix}-modul-5`,
      title: "5.0 MODUL PROJEK KESENIAN",
      tajuk: [
        {
          code: "5.1",
          title: "5.1 Persembahan Hasil Karya Kesenian Bersepadu",
          standardKandungan: [
            {
              code: "5.1",
              title: "5.1 Membuat persediaan pameran dan persembahan kesenian",
              standardPembelajaran: [
                "5.1.1 Merancang, mempamerkan karya seni visual dan mempersembahkan persembahan muzik secara berkumpulan.",
              ],
            },
          ],
        },
      ],
    },
  ];
}

export const DSKP_PENDIDIKAN_KESENIAN_TAHUN_1_SK = buildPendidikanKesenian(
  1,
  "Garisan, Rupa, Warna, Jalinan & Imbangan",
  "lukisan, capan, ikatan dan celupan, binaan serta kraf mudah",
  "Warna Ton, Pic Tinggi/Rendah, Tempo Cepat/Lambat & Dinamik",
  "alat perkusi badan dan alat perkusi konvensional mengikut detik"
);

export const DSKP_PENDIDIKAN_KESENIAN_TAHUN_2_SK = buildPendidikanKesenian(
  2,
  "Garisan, Bentuk, Ruang, Kepelbagaian & Ritma",
  "gosokan, catan, lipatan & guntingan, mobail serta gasing mudah",
  "Meter Duple/Quadruple, Corak Irama, Postur & Pernafasan Nyanyian",
  "alat perkusi mengikut corak irama dan melodi mudah"
);

export const DSKP_PENDIDIKAN_KESENIAN_TAHUN_3_SK = buildPendidikanKesenian(
  3,
  "Kontra, Penegasan, Kesatuan & Harmoni",
  "montaj, kolaj, tiupan, boneka serta anyaman asas",
  "Notasi Asas (Krocet, Kuaver, Minim, Semibrif) & Rekoder Asas",
  "rekoder not B, A, G dan alat perkusi mengikut skor mudah"
);

function buildPsvTahap2(year: 4 | 5 | 6, focus: string, bidang4: string): DskpBidang[] {
  const p = `psv-t${year}`;
  return [
    {
      id: `${p}-modul-1`,
      title: "1.0 MODUL BAHASA SENI VISUAL",
      tajuk: [
        {
          code: "1.1",
          title: "1.1 Bahasa Seni Visual",
          standardKandungan: [
            {
              code: "1.1",
              title: `1.1 Bahasa Seni Visual (${focus})`,
              standardPembelajaran: [
                "1.1.1 Mengenal pasti dan membanding beza bahasa seni visual yang ada pada karya dalam bidang Menggambar, Membuat Corak & Rekaan, Membentuk & Membuat Binaan serta Mengenal Kraf Tradisional.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${p}-modul-2`,
      title: "2.0 MODUL KEMAHIRAN SENI VISUAL",
      tajuk: [
        {
          code: "2.1",
          title: "2.1 Kemahiran Seni Visual",
          standardKandungan: [
            {
              code: "2.1",
              title: "2.1 Kemahiran Seni Visual",
              standardPembelajaran: [
                "2.1.1 Meneroka pelbagai media, teknik dan proses penghasilan karya seni visual secara terancang.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${p}-modul-3`,
      title: "3.0 MODUL KREATIVITI DAN INOVASI SENI VISUAL",
      tajuk: [
        {
          code: "3.1",
          title: "3.1 Penghasilan Karya Kreatif",
          standardKandungan: [
            {
              code: "3.1",
              title: "3.1 Penghasilan Karya Kreatif",
              standardPembelajaran: [
                `3.1.1 Menghasilkan karya kreatif dalam bidang Menggambar, Membuat Corak & Rekaan, Membentuk & Membuat Binaan serta ${bidang4} dengan mengaplikasikan bahasa seni visual.`,
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${p}-modul-4`,
      title: "4.0 MODUL APRESIASI SENI VISUAL",
      tajuk: [
        {
          code: "4.1",
          title: "4.1 Penghayatan Karya Seni Visual",
          standardKandungan: [
            {
              code: "4.1",
              title: "4.1 Penghayatan Karya Seni Visual",
              standardPembelajaran: [
                "4.1.1 Memerihalkan karya sendiri dan rakan secara kritis berpandukan bahasa seni visual serta nilai budaya.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${p}-modul-5`,
      title: "5.0 MODUL PROJEK SENI VISUAL",
      tajuk: [
        {
          code: "5.1",
          title: "5.1 Projek Pameran Seni Visual",
          standardKandungan: [
            {
              code: "5.1",
              title: "5.1 Projek Pameran Seni Visual",
              standardPembelajaran: [
                "5.1.1 Merancang dan menjayakan pameran hasil karya seni visual secara kolaboratif.",
              ],
            },
          ],
        },
      ],
    },
  ];
}

export const DSKP_PSV_TAHUN_4_SK = buildPsvTahap2(
  4,
  "Catan, Mozek, Cetakan, Ukiran & Anyaman",
  "Kraf Tradisional (Tembikar & Ukiran)"
);
export const DSKP_PSV_TAHUN_5_SK = buildPsvTahap2(
  5,
  "Kolaj, Poster, Pualaman, Diorama & Tekat",
  "Kraf Tradisional (Tenunan, Tekat & Batik)"
);
export const DSKP_PSV_TAHUN_6_SK = buildPsvTahap2(
  6,
  "Media Campuran, Ilustrasi Digital/Manual, Arca & Alat Pertahanan/Domestik",
  "Kraf Tradisional (Alat Permainan & Alat Domestik Tradisional)"
);

function buildMuzikTahap2(year: 4 | 5 | 6, notasi: string, rekoder: string): DskpBidang[] {
  const p = `muz-t${year}`;
  return [
    {
      id: `${p}-modul-1`,
      title: "1.0 MODUL BAHASA MUZIK",
      tajuk: [
        {
          code: "1.1",
          title: "1.1 Notasi Muzik",
          standardKandungan: [
            {
              code: "1.1",
              title: `1.1 Notasi Muzik (${notasi})`,
              standardPembelajaran: [
                "1.1.1 Membaca, menulis dan mengaplikasikan simbol serta notasi muzik pada baluk klef trebel.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${p}-modul-2`,
      title: "2.0 MODUL KEMAHIRAN MUZIK",
      tajuk: [
        {
          code: "2.1",
          title: "2.1 Nyanyian",
          standardKandungan: [
            {
              code: "2.1",
              title: "2.1 Nyanyian dengan Pic, Tempo, Dinamik dan Artikulasi Betul",
              standardPembelajaran: [
                "2.1.1 Menyanyi lagu dengan pic, tempo, dinamik dan artikulasi yang betul (solfa/harmoni asas).",
              ],
            },
          ],
        },
        {
          code: "2.2",
          title: "2.2 Permainan Alat Perkusi",
          standardKandungan: [
            {
              code: "2.2",
              title: "2.2 Permainan Alat Perkusi Mengikut Skor",
              standardPembelajaran: [
                "2.2.1 Memainkan alat perkusi mengikut skor corak irama dengan teknik yang betul.",
              ],
            },
          ],
        },
        {
          code: "2.3",
          title: "2.3 Pergerakan Mengikut Muzik",
          standardKandungan: [
            {
              code: "2.3",
              title: "2.3 Membuat Pergerakan Kreatif Mengikut Muzik",
              standardPembelajaran: [
                "2.3.1 Merancang dan melakukan pergerakan mengikut tema, tempo serta meter muzik yang didengar.",
              ],
            },
          ],
        },
        {
          code: "2.4",
          title: "2.4 Permainan Rekoder",
          standardKandungan: [
            {
              code: "2.4",
              title: `2.4 Permainan Rekoder (${rekoder})`,
              standardPembelajaran: [
                `2.4.1 Memainkan melodi dan kaunter melodi menggunakan rekoder bagi not ${rekoder} dengan pernafasan, penjarian serta penglidahan yang betul.`,
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${p}-modul-3`,
      title: "3.0 MODUL KREATIVITI MUZIK",
      tajuk: [
        {
          code: "3.1",
          title: "3.1 Pengkaryaan Muzik",
          standardKandungan: [
            {
              code: "3.1",
              title: "3.1 Pengkaryaan Muzik",
              standardPembelajaran: [
                "3.1.1 Mencipta corak irama atau melodi mudah dalam meter yang ditetapkan dan mempersembahkannya.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${p}-modul-4`,
      title: "4.0 MODUL APRESIASI MUZIK",
      tajuk: [
        {
          code: "4.1",
          title: "4.1 Penghayatan Karya Muzik",
          standardKandungan: [
            {
              code: "4.1",
              title: "4.1 Penghayatan Karya Muzik",
              standardPembelajaran: [
                "4.1.1 Membuat ulasan terhadap muzik tradisional Malaysia, muzik klasik dan muzik popular.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: `${p}-modul-5`,
      title: "5.0 MODUL PROJEK MUZIK",
      tajuk: [
        {
          code: "5.1",
          title: "5.1 Projek Persembahan Muzik",
          standardKandungan: [
            {
              code: "5.1",
              title: "5.1 Projek Persembahan Muzik",
              standardPembelajaran: [
                "5.1.1 Merancang dan membuat persembahan ensembel muzik secara berkumpulan.",
              ],
            },
          ],
        },
      ],
    },
  ];
}

export const DSKP_MUZIK_TAHUN_4_SK = buildMuzikTahap2(
  4,
  "Klef Trebel, Not G-A-B-C'-D', Meter 2/4 & 4/4",
  "G, A, B, C' dan D'"
);
export const DSKP_MUZIK_TAHUN_5_SK = buildMuzikTahap2(
  5,
  "Meter 3/4 & 4/4, Tanda Rehat, Dinamik p/f & Not E-F-G-A-B-C'-D'",
  "E, F, G, A, B, C' dan D'"
);
export const DSKP_MUZIK_TAHUN_6_SK = buildMuzikTahap2(
  6,
  "Skel C Major, Kord Asas, Tempo Andante/Allegro & Ensembel Dua Lapis",
  "C, D, E, F, G, A, B, C' dan D' dalam ensembel"
);

const MORAL_NILAI_14: Array<{ num: number; nilai: string }> = [
  { num: 1, nilai: "Kepercayaan kepada Tuhan" },
  { num: 2, nilai: "Baik Hati" },
  { num: 3, nilai: "Bertanggungjawab" },
  { num: 4, nilai: "Berterima Kasih" },
  { num: 5, nilai: "Hemah Tinggi" },
  { num: 6, nilai: "Hormat" },
  { num: 7, nilai: "Kasih Sayang" },
  { num: 8, nilai: "Keadilan" },
  { num: 9, nilai: "Keberanian" },
  { num: 10, nilai: "Kejujuran" },
  { num: 11, nilai: "Kerajinan" },
  { num: 12, nilai: "Kerjasama" },
  { num: 13, nilai: "Kesederhanaan" },
  { num: 14, nilai: "Toleransi" },
];

function buildPendidikanMoral(year: 1 | 2 | 3 | 4 | 5 | 6, konteks: string): DskpBidang[] {
  const prefix = `pm-t${year}`;
  return MORAL_NILAI_14.map((n) => ({
    id: `${prefix}-nilai-${n.num}`,
    title: `${n.num}.0 ${n.nilai.toUpperCase()}`,
    tajuk: [
      {
        code: `${n.num}.1`,
        title: `${n.num}.1 Amalan ${n.nilai} (${konteks})`,
        standardKandungan: [
          {
            code: `${n.num}.1`,
            title: `${n.num}.1 Mengamalkan nilai ${n.nilai} dalam konteks ${konteks}`,
            standardPembelajaran: [
              `${n.num}.1.1 Menjelaskan cara mengamalkan sikap ${n.nilai.toLowerCase()} dalam ${konteks.toLowerCase()}.`,
              `${n.num}.1.2 Menerangkan kepentingan bersikap ${n.nilai.toLowerCase()} demi keharmonian ${konteks.toLowerCase()}.`,
              `${n.num}.1.3 Meramalkan kesan sekiranya mengabaikan nilai ${n.nilai.toLowerCase()}.`,
              `${n.num}.1.4 Mengekspresikan perasaan apabila mengamalkan nilai ${n.nilai.toLowerCase()} dalam kehidupan seharian.`,
            ],
          },
        ],
      },
    ],
  }));
}

export const DSKP_PENDIDIKAN_MORAL_TAHUN_1_SK = buildPendidikanMoral(1, "Diri Sendiri");
export const DSKP_PENDIDIKAN_MORAL_TAHUN_2_SK = buildPendidikanMoral(2, "Diri dan Keluarga");
export const DSKP_PENDIDIKAN_MORAL_TAHUN_3_SK = buildPendidikanMoral(3, "Diri dan Sekolah");
export const DSKP_PENDIDIKAN_MORAL_TAHUN_4_SK = buildPendidikanMoral(4, "Diri dan Jiran");
export const DSKP_PENDIDIKAN_MORAL_TAHUN_5_SK = buildPendidikanMoral(5, "Diri dan Masyarakat");
export const DSKP_PENDIDIKAN_MORAL_TAHUN_6_SK = buildPendidikanMoral(6, "Diri dan Negara");
