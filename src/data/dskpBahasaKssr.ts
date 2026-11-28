import { DskpBidang, DskpTajuk } from "./dskpMatematikTahun4";

function standardizeBahasaBidang(bidangList: DskpBidang[]): DskpBidang[] {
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

export const DSKP_BM_TAHUN_1_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bm-t1-mendengar-bertutur",
    title: "KEMAHIRAN MENDENGAR DAN BERTUTUR",
    tajuk: [
      {
        code: "1.1",
        title: "Mendengar dan Memberikan Respons",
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
      {
        code: "1.2",
        title: "Bertutur untuk Menyampaikan Maklumat",
        standardKandungan: [
          {
            code: "1.2",
            title: "1.2 Bertutur untuk menyampaikan maklumat dan idea bagi pelbagai tujuan",
            standardPembelajaran: [
              "1.2.1 Bertutur dengan sebutan yang betul dan intonasi secara bertatasusila.",
              "1.2.2 Menyampaikan maklumat daripada bahan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t1-membaca",
    title: "KEMAHIRAN MEMBACA",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Asas Membaca, Memahami dan Mengapresiasi",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Asas membaca dan memahami",
            standardPembelajaran: [
              "2.1.1 Membaca dengan sebutan yang betul dan intonasi yang sesuai: (i) perkataan, (ii) ayat.",
              "2.1.2 Membaca dengan sebutan yang betul, intonasi yang sesuai dan memahami perkataan, ayat serta perenggan.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Membaca, memahami, dan menaakul bahan grafik dan bukan grafik",
            standardPembelajaran: [
              "2.2.1 Membaca, memahami dan menaakul bahan untuk mendapatkan kosa kata dan idea.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Membaca dan mengapresiasi karya sastera dan bukan sastera",
            standardPembelajaran: [
              "2.3.1 Membaca dan mengenal pasti kandungan teks bahan sastera dan bukan sastera.",
              "2.3.2 Membaca, memahami, dan mempersembahkan karya sastera.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t1-menulis",
    title: "KEMAHIRAN MENULIS",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Asas Menulis, Membina Ayat dan Menghasilkan Penulisan",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Asas menulis",
            standardPembelajaran: [
              "3.1.1 Menulis secara mekanis: (i) huruf, (ii) suku kata, (iii) perkataan, (iv) frasa, (v) ayat.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Menulis perkataan, frasa, dan ayat yang bermakna",
            standardPembelajaran: [
              "3.2.1 Membina dan menulis: (i) perkataan, (ii) frasa, (iii) ayat.",
              "3.2.2 Membina dan menulis jawapan pemahaman berdasarkan soalan bertumpu dan bercapah.",
              "3.2.3 Mencatat maklumat tentang sesuatu perkara.",
              "3.2.4 Menulis sesuatu yang diimlakkan.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Menghasilkan penulisan",
            standardPembelajaran: [
              "3.3.1 Menghasilkan penulisan naratif dan bukan naratif secara terkawal.",
              "3.3.2 Mengedit dan memurnikan hasil penulisan daripada aspek ejaan dan tanda baca.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t1-seni-bahasa",
    title: "ASPEK SENI BAHASA",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Keindahan Bahasa, Puisi dan Kreativiti",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Mengaplikasikan unsur keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.1.1 Bercerita dan menuturkan dialog yang mengandungi gaya bahasa yang indah.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Menghayati keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.2.1 Melafazkan pantun dengan intonasi yang betul.",
              "4.2.2 Menyanyikan lagu kanak-kanak dan lagu rakyat dengan sebutan yang betul dan intonasi yang sesuai.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Menghasilkan bahan sastera dengan menyerapkan keindahan dan kesantunan bahasa",
            standardPembelajaran: [
              "4.3.1 Mencipta secara terkawal dan mempersembahkan pantun dua kerat serta syair secara berpandu.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t1-tatabahasa",
    title: "ASPEK TATABAHASA",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Golongan Kata, Pembentukan Kata dan Pembinaan Ayat",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Memahami fungsi dan menggunakan golongan kata mengikut konteks",
            standardPembelajaran: [
              "5.1.1 Memahami dan mengenal pasti penggunaan golongan kata nama, kata kerja, kata adjektif dan kata tugas mengikut konteks.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Memahami dan menggunakan pembentukan kata mengikut konteks",
            standardPembelajaran: [
              "5.2.1 Memahami, mengenal pasti dan menggunakan kata dasar, kata tunggal, kata berimbuhan awalan dan kata majmuk mengikut konteks.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Memahami dan membina ayat mengikut konteks",
            standardPembelajaran: [
              "5.3.1 Memahami dan mengenal pasti jenis ayat penyata, ayat tanya, ayat perintah dan ayat seruan mengikut konteks.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BM_TAHUN_4_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bm-t4-mendengar-bertutur",
    title: "KEMAHIRAN MENDENGAR DAN BERTUTUR",
    tajuk: [
      {
        code: "1.1",
        title: "Mendengar dan Memberikan Respons",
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
        title: "Bertutur untuk Menyampaikan Maklumat",
        standardKandungan: [
          {
            code: "1.2",
            title: "1.2 Bertutur untuk menyampaikan maklumat dan idea bagi pelbagai tujuan",
            standardPembelajaran: [
              "1.2.1 Bertutur untuk menilai, dan memberikan alasan tentang sesuatu perkara secara bertatasusila mengikut konteks.",
              "1.2.2 Menjelaskan dan membanding beza maklumat tersurat dan tersirat dengan menggunakan idea yang kritis dan kreatif.",
              "1.2.3 Bersoal jawab untuk mendapatkan penjelasan.",
            ],
          },
        ],
      },
      {
        code: "1.3",
        title: "Bercerita dan Menceritakan Perkara",
        standardKandungan: [
          {
            code: "1.3",
            title: "1.3 Bercerita, dan menceritakan perkara yang didengar, ditonton dan dibaca dengan sebutan dan intonasi yang betul",
            standardPembelajaran: [
              "1.3.1 Bercerita dengan sebutan dan intonasi yang sesuai.",
              "1.3.2 Menceritakan sesuatu bahan yang ditonton dengan sebutan dan intonasi yang sesuai.",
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
        code: "2.1-2.3",
        title: "Asas Membaca, Menaakul dan Mengapresiasi Karya",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Asas membaca dan memahami",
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
          {
            code: "2.3",
            title: "2.3 Membaca dan mengapresiasi karya sastera dan bukan sastera",
            standardPembelajaran: [
              "2.3.1 Membaca dan menganalisis kandungan teks karya sastera, dan karya bukan sastera.",
              "2.3.2 Membaca karya sastera dan karya bukan sastera dengan gaya penyampaian yang sesuai.",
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
        code: "3.1-3.3",
        title: "Asas Menulis, Menulis Ayat dan Menghasilkan Penulisan",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Asas menulis",
            standardPembelajaran: [
              "3.1.1 Menulis secara mekanis menggunakan tulisan berangkai dalam bentuk ayat.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Menulis perkataan, frasa, dan ayat yang bermakna",
            standardPembelajaran: [
              "3.2.1 Membina dan menulis ayat, dan perenggan daripada bahan multimedia.",
              "3.2.2 Menghasilkan jawapan pemahaman berdasarkan soalan bertumpu dan bercapah secara kritis dan kreatif.",
              "3.2.3 Menganalisis dan mencatat maklumat tentang sesuatu perkara yang dirujuk.",
              "3.2.4 Menulis ayat dalam perenggan yang diimlakkan.",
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
  {
    id: "bm-t4-seni-bahasa",
    title: "ASPEK SENI BAHASA",
    tajuk: [
      {
        code: "4.1-4.4",
        title: "Peribahasa, Puisi, Karya Kreatif dan Tulisan Jawi",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Mengaplikasikan unsur keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.1.1 Bercerita dan mengujarkan dialog yang mengandungi peribahasa.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Menghayati keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.2.1 Melafazkan dan menjelaskan maksud sajak.",
              "4.2.2 Menyanyikan lagu mengikut irama lagu rakyat, dan menjelaskan maksud lirik lagu.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Menghasilkan bahan sastera dengan menyerapkan keindahan dan kesantunan bahasa serta mempersembahkannya secara kreatif",
            standardPembelajaran: [
              "4.3.1 Mengubah suai puisi secara berpandu, dan mempersembahkannya secara kreatif.",
              "4.3.2 Mengubah suai cerita secara berpandu, dan mempersembahkannya secara kreatif.",
              "4.3.3 Mengubah suai seni kata lagu secara berpandu, dan mempersembahkannya secara kreatif.",
            ],
          },
          {
            code: "4.4",
            title: "4.4 Mengenal, mengecam, dan menyebut huruf tunggal yang ditulis mengikut tulisan Jawi dalam kata pinjaman",
            standardPembelajaran: [
              "4.4.1 Mengenal tulisan Jawi yang terdapat dalam sesuatu objek kehidupan harian (tugu, papan tanda, label).",
              "4.4.2 Mempamerkan tulisan Jawi melalui perkataan yang terdapat dalam sesuatu objek kehidupan harian.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t4-tatabahasa",
    title: "ASPEK TATABAHASA",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Golongan Kata, Pembentukan Kata dan Pembinaan Ayat",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Memahami dan menggunakan golongan kata mengikut konteks",
            standardPembelajaran: [
              "5.1.1 Memahami dan menggunakan kata nama mengikut konteks tidak formal: (i) kata nama am, (ii) kata nama khas, (iii) kata ganti nama, (iv) penjodoh bilangan.",
              "5.1.2 Memahami dan menggunakan kata kerja mengikut konteks: (i) kata kerja aktif transitif dan tak transitif, (ii) kata kerja pasif.",
              "5.1.3 Memahami dan menggunakan kata adjektif mengikut konteks: (i) cara, (ii) perasaan, (iii) pancaindera, (iv) waktu.",
              "5.1.4 Memahami dan menggunakan kata tugas mengikut konteks: (i) kata hubung, (ii) kata sendi nama, (iii) kata nafi, (iv) kata bilangan.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Memahami dan menggunakan bentuk kata mengikut konteks",
            standardPembelajaran: [
              "5.2.1 Memahami dan menggunakan kata berimbuhan mengikut konteks.",
              "5.2.2 Memahami dan menggunakan kata majmuk mengikut konteks.",
              "5.2.3 Memahami dan menggunakan kata ganda mengikut konteks.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Memahami dan membina ayat mengikut konteks",
            standardPembelajaran: [
              "5.3.1 Memahami dan membina pelbagai ayat tunggal dan ayat majmuk mengikut konteks.",
              "5.3.2 Memahami dan membina pelbagai jenis ayat mengikut konteks.",
              "5.3.3 Memahami dan membina ayat aktif.",
              "5.3.4 Memahami dan membina ayat susunan biasa dan susunan songsang.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BM_TAHUN_5_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bm-t5-mendengar-bertutur",
    title: "KEMAHIRAN MENDENGAR DAN BERTUTUR",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Komunikasi Berkesan dan Bercerita",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Mendengar dan memberikan respons semasa berkomunikasi dalam situasi formal dan tidak formal",
            standardPembelajaran: [
              "1.1.1 Mendengar, mengecam sebutan, dan menyebut semula ujaran yang terdapat dalam situasi formal.",
              "1.1.2 Mendengar, memahami dan memberikan respons terhadap maklumat yang diujarkan dalam situasi formal.",
              "1.1.3 Mendengar, mentafsir dan memberikan respons terhadap soalan secara kritis dan kreatif.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Bertutur untuk menyampaikan maklumat dan idea bagi pelbagai tujuan",
            standardPembelajaran: [
              "1.2.1 Bertutur untuk menyatakan pertimbangan dan keputusan tentang sesuatu bahan multimedia secara bertatasusila mengikut konteks.",
              "1.2.2 Bertutur untuk menghuraikan maklumat tersurat dan tersirat yang dikenal pasti dengan menggunakan idea yang kritis dan kreatif.",
              "1.2.3 Bersoal jawab untuk menjana idea tentang sesuatu perkara.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Bercerita, dan menceritakan perkara yang didengar, ditonton dan dibaca dengan sebutan dan intonasi yang betul",
            standardPembelajaran: [
              "1.3.1 Bercerita dengan sebutan yang betul, intonasi dan gaya yang sesuai.",
              "1.3.2 Menceritakan sesuatu perkara yang didengar, ditonton dan dibaca dengan sebutan yang betul dan intonasi serta gaya yang sesuai.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t5-membaca",
    title: "KEMAHIRAN MEMBACA",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Membaca, Menaakul dan Mengapresiasi",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Asas membaca dan memahami",
            standardPembelajaran: [
              "2.1.1 Membaca dan memahami maklumat tersurat dan tersirat untuk memberikan respons.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Membaca, memahami, dan menaakul bahan multimedia",
            standardPembelajaran: [
              "2.2.1 Membaca dan memahami maklumat berdasarkan bahan multimedia untuk membuat pertimbangan dan keputusan.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Membaca dan mengapresiasi karya sastera dan bukan sastera",
            standardPembelajaran: [
              "2.3.1 Membaca dan meneliti kandungan teks karya sastera dan karya bukan sastera untuk membuat rumusan.",
              "2.3.2 Membaca dan mempersembahkan karya sastera, dan karya bukan sastera dengan pelbagai bentuk penyampaian.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t5-menulis",
    title: "KEMAHIRAN MENULIS",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Menulis Mekanis, Membina Ayat dan Menghasilkan Penulisan",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Asas menulis",
            standardPembelajaran: [
              "3.1.1 Menulis ayat dalam perenggan secara mekanis dalam bentuk tulisan berangkai.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Menulis perkataan, frasa, dan ayat yang bermakna",
            standardPembelajaran: [
              "3.2.1 Membina dan menulis ayat untuk menyatakan pendapat daripada sesuatu bahan multimedia.",
              "3.2.2 Menghasilkan jawapan dengan memberikan alasan secara kritis dan kreatif.",
              "3.2.3 Mencatat maklumat berdasarkan bahan yang dibaca, dilihat dan didengar.",
              "3.2.4 Menulis teks prosa yang diimlakkan.",
            ],
          },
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
  {
    id: "bm-t5-seni-bahasa",
    title: "ASPEK SENI BAHASA",
    tajuk: [
      {
        code: "4.1-4.4",
        title: "Keindahan Bahasa, Puisi, Kreativiti dan Tulisan Jawi",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Mengaplikasikan unsur keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.1.1 Bercerita dan mengujarkan dialog yang mengandungi peribahasa dan bandingan semacam.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Menghayati keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.2.1 Melafazkan dan melagukan syair dengan irama yang sesuai serta menyatakan idea keseluruhan syair.",
              "4.2.2 Menyanyikan lagu mengikut irama lagu rakyat, dan menjelaskan maksud lirik lagu.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Menghasilkan bahan sastera dengan menyerapkan keindahan dan kesantunan bahasa",
            standardPembelajaran: [
              "4.3.1 Mengubah suai puisi dengan bahasa yang indah dan santun secara separa berpandu dan mempersembahkannya secara kreatif.",
              "4.3.2 Mengubah suai cerita dengan bahasa yang indah dan santun secara separa berpandu dan mempersembahkannya secara kreatif.",
              "4.3.3 Mengubah suai seni kata lagu dengan menggunakan diksi yang sesuai dan mempersembahkannya dengan gaya yang kreatif.",
            ],
          },
          {
            code: "4.4",
            title: "4.4 Mengaplikasikan tulisan Jawi dalam kehidupan harian",
            standardPembelajaran: [
              "4.4.1 Mengenal, mengecam, dan menyebut huruf tunggal yang ditulis mengikut tulisan Jawi dalam kata-kata hikmat.",
              "4.4.2 Mempamerkan tulisan Jawi melalui kata-kata hikmat.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t5-tatabahasa",
    title: "ASPEK TATABAHASA",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Golongan Kata, Bentuk Kata dan Pembinaan Ayat",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Memahami dan menggunakan golongan kata mengikut konteks",
            standardPembelajaran: [
              "5.1.1 Memahami dan menggunakan kata nama am, kata nama khas, kata ganti nama dan penjodoh bilangan mengikut konteks.",
              "5.1.2 Memahami dan menggunakan kata kerja transitif dan tak transitif mengikut konteks.",
              "5.1.3 Memahami dan menggunakan pelbagai kata adjektif mengikut konteks.",
              "5.1.4 Memahami dan menggunakan kata tugas mengikut konteks.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Memahami dan menggunakan bentuk kata mengikut konteks",
            standardPembelajaran: [
              "5.2.1 Memahami dan menggunakan kata berimbuhan mengikut konteks.",
              "5.2.2 Memahami dan menggunakan kata majmuk mengikut konteks.",
              "5.2.3 Memahami dan menggunakan kata ganda mengikut konteks.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Memahami dan membina ayat mengikut konteks",
            standardPembelajaran: [
              "5.3.1 Memahami dan membina ayat tunggal dan ayat majmuk dengan peluasan subjek dan predikat mengikut konteks.",
              "5.3.2 Memahami dan membina pelbagai jenis ayat mengikut konteks.",
              "5.3.3 Memahami dan membina ayat aktif, dan ayat pasif mengikut konteks.",
              "5.3.4 Memahami dan membina ayat susunan biasa dan susunan songsang mengikut konteks.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BI_TAHUN_4_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bi-t4-listening",
    title: "1.0 LISTENING SKILLS",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Listening for Sounds, Meaning and Listening Strategies",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Recognise and reproduce target language sounds",
            standardPembelajaran: [
              "1.1.1 Recognise and reproduce with support a wide range of target language phonemes.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Understand meaning in a variety of familiar contexts",
            standardPembelajaran: [
              "1.2.1 Understand with support the main idea of longer simple texts.",
              "1.2.2 Understand with support specific information and details of longer simple texts.",
              "1.2.3 Understand with support short simple narratives on a range of familiar topics.",
              "1.2.4 Understand longer supported classroom instructions.",
              "1.2.5 Understand longer supported questions.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Use appropriate listening strategies in a variety of contexts",
            standardPembelajaran: [
              "1.3.1 Guess the meaning of unfamiliar words from clues provided by knowledge of the topic.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t4-speaking",
    title: "2.0 SPEAKING SKILLS",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Communicating Information, Interaction Strategies & Narrating",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Communicate simple information intelligibly",
            standardPembelajaran: [
              "2.1.1 Explain and give reasons for basic opinions.",
              "2.1.2 Find out about and describe experiences in the past.",
              "2.1.3 Give a longer sequence of basic instructions or directions.",
              "2.1.4 Give reasons for simple predictions.",
              "2.1.5 Describe people, and objects using suitable statements.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Use appropriate communication strategies",
            standardPembelajaran: [
              "2.2.1 Keep interaction going in short exchanges by using suitable words: (i) to show understanding, (ii) to ask for clarification.",
              "2.2.2 Check steps needed to complete short classroom tasks.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Communicate appropriately to a small or large group",
            standardPembelajaran: [
              "2.3.1 Narrate short basic stories.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t4-reading",
    title: "3.0 READING SKILLS",
    tajuk: [
      {
        code: "3.2-3.3",
        title: "Reading Comprehension and Reading for Pleasure",
        standardKandungan: [
          {
            code: "3.2",
            title: "3.2 Understand a variety of linear and non-linear print and digital texts by using appropriate reading strategies",
            standardPembelajaran: [
              "3.2.1 Understand the main idea of simple texts of one or two paragraphs.",
              "3.2.2 Understand specific information and details of simple texts of one or two paragraphs.",
              "3.2.3 Guess the meaning of unfamiliar words from clues provided by title and topic.",
              "3.2.4 Recognise and use with little or no support key features of a simple monolingual dictionary.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Read independently for information and enjoyment",
            standardPembelajaran: [
              "3.3.1 Read and enjoy A1 fiction/non-fiction print and digital texts of interest.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t4-writing",
    title: "4.0 WRITING SKILLS",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Neat Print, Communicating Basic Information & Planning Writing",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Form letters and words in neat legible print using cursive writing",
            standardPembelajaran: [
              "4.1.2 Use cursive writing in written work.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Communicate basic information intelligibly for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.2.1 Explain and give reasons for simple opinions.",
              "4.2.2 Make and respond to simple offers and invitations.",
              "4.2.3 Describe basic everyday routines.",
              "4.2.4 Describe people and objects using suitable statements.",
              "4.2.5 Connect sentences into a coherent paragraph using basic coordinating conjunctions and reference pronouns.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Communicate with appropriate language form and style for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.3.1 Use capital letters, full stops, question marks and commas in lists appropriately in guided writing at discourse level.",
              "4.3.2 Spell most high frequency words accurately in guided writing.",
              "4.3.3 Produce a plan or draft of one paragraph for a familiar topic and modify this appropriately in response to feedback.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t4-language-arts",
    title: "5.0 LANGUAGE ARTS",
    tajuk: [
      {
        code: "5.2-5.3",
        title: "Personal Responses and Imaginative Expression",
        standardKandungan: [
          {
            code: "5.2",
            title: "5.2 Express personal responses to literary texts",
            standardPembelajaran: [
              "5.2.1 Say in simple words and phrases how a text makes them feel.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Express an imaginative response to literary texts",
            standardPembelajaran: [
              "5.3.1 Respond imaginatively and intelligibly through creating simple picture stories, simple poems and cartoon stories.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BM_TAHUN_2_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bm-t2-mendengar-bertutur",
    title: "KEMAHIRAN MENDENGAR DAN BERTUTUR",
    tajuk: [
      {
        code: "1.1-1.2",
        title: "Mendengar, Memberi Respons dan Bertutur",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Mendengar dan memberikan respons",
            standardPembelajaran: [
              "1.1.1 Mendengar, mengecam, memahami dan menyebut dengan betul dan tepat: (i) frasa, (ii) ayat tunggal, (iii) ayat majmuk.",
              "1.1.2 Mendengar, memahami, dan memberikan respons terhadap: (i) soalan, (ii) suruhan, (iii) pesanan, (iv) permintaan.",
              "1.1.3 Mendengar dan memberikan respons dengan membuat tafsiran terhadap: (i) soalan bercapah, (ii) pesanan.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Bertutur untuk menyampaikan maklumat dan idea bagi pelbagai tujuan",
            standardPembelajaran: [
              "1.2.1 Bertutur untuk menjelaskan sesuatu perkara secara bertatasusila mengikut konteks.",
              "1.2.2 Bertutur dan menjelaskan maklumat yang tersurat dan tersirat dengan menggunakan idea yang kritis dan kreatif.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t2-membaca",
    title: "KEMAHIRAN MEMBACA",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Asas Membaca, Menaakul dan Mengapresiasi Karya",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Asas membaca dan memahami",
            standardPembelajaran: [
              "2.1.1 Membaca dengan sebutan yang betul dan intonasi yang sesuai: (i) perkataan, (ii) ayat, (iii) perenggan, (iv) petikan.",
              "2.1.2 Membaca dan memahami: (i) perkataan, (ii) ayat, (iii) perenggan, (iv) petikan.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Membaca, memahami, dan menaakul bahan grafik dan bukan grafik",
            standardPembelajaran: [
              "2.2.1 Membaca, memahami dan mengenal pasti: (i) kosa kata, (ii) isi tersurat, (iii) isi tersirat.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Membaca dan mengapresiasi karya sastera dan bukan sastera",
            standardPembelajaran: [
              "2.3.1 Membaca, mengenal pasti dan menyatakan nilai daripada bahan sastera dan bahan bukan sastera.",
              "2.3.2 Membaca dan mempersembahkan karya sastera dan bukan sastera dengan sebutan yang betul dan intonasi yang sesuai.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t2-menulis",
    title: "KEMAHIRAN MENULIS",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Menulis Mekanis, Membina Ayat dan Menghasilkan Penulisan",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Asas menulis",
            standardPembelajaran: [
              "3.1.1 Menulis secara mekanis: (i) perkataan, (ii) ayat, (iii) perenggan.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Menulis perkataan, frasa, dan ayat yang bermakna",
            standardPembelajaran: [
              "3.2.1 Membina dan menulis: (i) perkataan, (ii) frasa, (iii) ayat, (iv) perenggan.",
              "3.2.2 Membina dan menulis jawapan pemahaman berdasarkan soalan bertumpu dan bercapah.",
              "3.2.3 Menyusun dan mencatat maklumat yang bermakna tentang sesuatu perkara.",
              "3.2.4 Menulis sesuatu yang diimlakkan: (i) perkataan, (ii) frasa, (iii) ayat.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Menghasilkan penulisan",
            standardPembelajaran: [
              "3.3.1 Menghasilkan penulisan naratif dan bukan naratif secara separa terkawal.",
              "3.3.2 Mengedit dan memurnikan hasil penulisan daripada aspek ejaan, tanda baca dan penggunaan kata.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t2-seni-bahasa",
    title: "ASPEK SENI BAHASA",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Keindahan Bahasa, Puisi dan Kreativiti",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Mengaplikasikan unsur keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.1.1 Bercerita, dan menuturkan dialog yang mengandungi gaya bahasa yang indah: (i) simpulan bahasa, (ii) bandingan semacam.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Menghayati keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.2.1 Melafazkan dan mengenal pasti ciri-ciri pantun: (i) pembayang dan maksud, (ii) rima akhir dan jeda.",
              "4.2.2 Menyanyikan lagu kanak-kanak dan lagu rakyat serta menjelaskan maksud lirik.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Menghasilkan bahan sastera dengan menyerapkan keindahan dan kesantunan bahasa",
            standardPembelajaran: [
              "4.3.1 Mencipta secara separa terkawal dan mempersembahkan: (i) pantun empat kerat, (ii) sajak.",
              "4.3.2 Mempersembahkan cerita secara kreatif.",
              "4.3.3 Mempersembahkan lagu kanak-kanak dan lagu rakyat secara kreatif.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t2-tatabahasa",
    title: "ASPEK TATABAHASA",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Golongan Kata, Bentuk Kata dan Pembinaan Ayat",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Memahami fungsi dan menggunakan golongan kata mengikut konteks",
            standardPembelajaran: [
              "5.1.1 Memahami, mengenal pasti dan menggunakan golongan kata nama mengikut konteks.",
              "5.1.2 Memahami, mengenal pasti dan menggunakan kata kerja mengikut konteks.",
              "5.1.3 Memahami, mengenal pasti dan menggunakan kata adjektif mengikut konteks.",
              "5.1.4 Memahami, mengenal pasti dan menggunakan kata tugas mengikut konteks.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Memahami dan membentuk kata mengikut konteks",
            standardPembelajaran: [
              "5.2.1 Memahami, mengenal pasti dan menggunakan kata dasar, kata tunggal, kata berimbuhan awalan dan akhiran.",
              "5.2.2 Memahami, mengenal pasti dan menggunakan kata majmuk mengikut konteks.",
              "5.2.3 Memahami, mengenal pasti dan menggunakan kata ganda mengikut konteks.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Memahami dan membina ayat mengikut konteks",
            standardPembelajaran: [
              "5.3.1 Memahami, mengenal pasti dan menggunakan ayat mengikut konteks: (i) pola ayat, (ii) ayat penyata, (iii) ayat tanya, (iv) ayat perintah.",
              "5.3.2 Memahami, mengenal pasti dan menggunakan ayat tunggal dan ayat majmuk mengikut konteks.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BM_TAHUN_3_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bm-t3-mendengar-bertutur",
    title: "KEMAHIRAN MENDENGAR DAN BERTUTUR",
    tajuk: [
      {
        code: "1.1-1.2",
        title: "Mendengar, Memberi Respons dan Bertutur",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Mendengar dan memberikan respons",
            standardPembelajaran: [
              "1.1.1 Mendengar, mengecam, memahami, dan menyebut dengan betul dan tepat: (i) ayat tunggal, (ii) ayat majmuk.",
              "1.1.2 Mendengar, memahami, dan memberikan respons terhadap: (i) suruhan dan permintaan, (ii) silaan dan larangan.",
              "1.1.3 Mendengar, mentafsir, dan memberikan respons terhadap: (i) soalan bertumpu, (ii) soalan bercapah.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Bertutur untuk menyampaikan maklumat dan idea bagi pelbagai tujuan",
            standardPembelajaran: [
              "1.2.1 Bertutur untuk menjelaskan dan menilai sesuatu perkara secara bertatasusila mengikut konteks.",
              "1.2.2 Menjelaskan dan membanding beza maklumat tersurat dengan menggunakan idea yang kritis dan kreatif.",
              "1.2.3 Bersoal jawab untuk mendapatkan dan menyampaikan maklumat.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t3-membaca",
    title: "KEMAHIRAN MEMBACA",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Membaca, Menaakul dan Mengapresiasi Karya",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Asas membaca dan memahami",
            standardPembelajaran: [
              "2.1.1 Membaca dengan sebutan yang betul dan intonasi yang sesuai: (i) ayat tunggal dan ayat majmuk, (ii) perenggan, (iii) teks.",
              "2.1.2 Membaca dengan sebutan yang betul, intonasi yang sesuai, dan memahami: (i) pelbagai jenis ayat, (ii) perenggan, (iii) teks.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Membaca, memahami, dan menaakul bahan grafik dan bukan grafik",
            standardPembelajaran: [
              "2.2.1 Membaca, memahami, dan mengecam: (i) maksud kosa kata, (ii) idea utama dan idea sampingan, (iii) idea keseluruhan.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Membaca dan mengapresiasi karya sastera dan bukan sastera",
            standardPembelajaran: [
              "2.3.1 Membaca, mengenal pasti, dan menerangkan kandungan teks daripada bahan bukan sastera dan bahan sastera.",
              "2.3.2 Membaca dan menghayati karya bukan sastera dan karya sastera dengan sebutan yang betul dan intonasi yang sesuai.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t3-menulis",
    title: "KEMAHIRAN MENULIS",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Tulisan Berangkai, Membina Ayat dan Penulisan Berpandu",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Asas menulis",
            standardPembelajaran: [
              "3.1.1 Menulis secara mekanis menggunakan tulisan berangkai dalam bentuk: (i) huruf, (ii) perkataan, (iii) frasa.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Menulis perkataan, frasa, dan ayat yang bermakna",
            standardPembelajaran: [
              "3.2.1 Membina dan menulis: (i) ayat, (ii) perenggan.",
              "3.2.2 Menghasilkan jawapan pemahaman berdasarkan soalan bertumpu dan bercapah.",
              "3.2.3 Membanding bezakan dan mencatat maklumat tentang sesuatu perkara.",
              "3.2.4 Menulis sesuatu yang diimlakkan: (i) ayat.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Menghasilkan penulisan",
            standardPembelajaran: [
              "3.3.1 Menghasilkan kerangka dan penulisan karangan naratif, dan bukan naratif secara berpandu.",
              "3.3.2 Mengedit dan memurnikan hasil penulisan daripada aspek: (i) ejaan, tanda baca dan penggunaan imbuhan, (ii) penggunaan kata dan struktur ayat.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t3-seni-bahasa",
    title: "ASPEK SENI BAHASA",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Simpulan Bahasa, Perumpamaan, Puisi dan Kreativiti",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Mengaplikasikan unsur keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.1.1 Bercerita dengan menggunakan gaya bahasa yang indah dan santun: (i) simpulan bahasa, (ii) bandingan semacam, (iii) perumpamaan.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Menghayati keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.2.1 Melafazkan pantun yang mengandungi bahasa yang indah dan menjelaskan maksud.",
              "4.2.2 Menyanyikan lagu mengikut irama lagu kanak-kanak, dan lagu rakyat serta menjelaskan maksud bahasa yang indah dalam lirik lagu.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Menghasilkan bahan sastera dengan menyerapkan keindahan dan kesantunan bahasa",
            standardPembelajaran: [
              "4.3.1 Mencipta bahan sastera secara berpandu dan mempersembahkan secara kreatif: (i) pantun empat kerat, (ii) sajak.",
              "4.3.2 Mengubah suai cerita yang mempunyai unsur pengajaran secara berpandu dan mempersembahkan cerita secara kreatif.",
              "4.3.3 Mengubah suai seni kata lagu secara berpandu dan mempersembahkan lagu secara kreatif.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t3-tatabahasa",
    title: "ASPEK TATABAHASA",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Golongan Kata, Pembentukan Kata dan Pembinaan Ayat",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Memahami fungsi dan menggunakan golongan kata mengikut konteks",
            standardPembelajaran: [
              "5.1.1 Memahami dan menggunakan golongan kata nama mengikut konteks: kata nama am, kata nama khas, kata ganti nama, penjodoh bilangan.",
              "5.1.2 Memahami dan menggunakan kata kerja mengikut konteks: kata kerja aktif transitif dan tak transitif, kata kerja pasif.",
              "5.1.3 Memahami dan menggunakan kata adjektif mengikut konteks: jarak, perasaan, pancaindera.",
              "5.1.4 Memahami dan menggunakan kata tugas mengikut konteks: kata hubung, kata sendi nama, kata arah, kata tanya, kata perintah, kata seru.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Memahami dan menggunakan pembentukan kata mengikut konteks",
            standardPembelajaran: [
              "5.2.1 Memahami dan menggunakan kata mengikut konteks: kata dasar, kata berimbuhan awalan, kata berimbuhan akhiran.",
              "5.2.2 Memahami dan menggunakan kata majmuk mengikut konteks.",
              "5.2.3 Memahami dan menggunakan kata ganda mengikut konteks: kata ganda penuh, kata ganda separa, kata ganda berentak.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Memahami dan membina ayat mengikut konteks",
            standardPembelajaran: [
              "5.3.1 Memahami dan membina ayat mengikut konteks: ayat seruan, ayat perintah, ayat tanya dengan kata tanya dan tanpa kata tanya.",
              "5.3.2 Memahami dan membina ayat tunggal dan ayat majmuk mengikut konteks.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BM_TAHUN_6_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bm-t6-mendengar-bertutur",
    title: "KEMAHIRAN MENDENGAR DAN BERTUTUR",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Komunikasi Kritis, Pertimbangan dan Bercerita",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Mendengar dan memberikan respons semasa berkomunikasi dalam situasi formal dan tidak formal",
            standardPembelajaran: [
              "1.1.1 Mendengar, mengecam sebutan, dan menyebut semula ujaran yang terdapat dalam pelbagai situasi.",
              "1.1.2 Mendengar, memahami dan memberikan respons terhadap maklumat yang diujarkan dalam pelbagai situasi.",
              "1.1.3 Mendengar, mentafsir dan memberikan respons terhadap pernyataan secara kritis dan kreatif.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Bertutur untuk menyampaikan maklumat dan idea bagi pelbagai tujuan",
            standardPembelajaran: [
              "1.2.1 Bertutur untuk membuat rumusan dan ramalan tentang sesuatu perkara secara bertatasusila mengikut konteks.",
              "1.2.2 Bertutur untuk menghujahkan sesuatu perkara menggunakan idea yang kritis dan kreatif berdasarkan maklumat yang tersurat dan tersirat.",
              "1.2.3 Bersoal jawab untuk membuat rumusan dan keputusan tentang sesuatu perkara.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Bercerita, dan menceritakan perkara yang didengar, ditonton dan dibaca",
            standardPembelajaran: [
              "1.3.1 Bercerita dengan sebutan yang betul, intonasi, gaya dan ekspresi yang sesuai.",
              "1.3.2 Menceritakan sesuatu perkara yang didengar, ditonton dan dibaca dengan sebutan yang betul, intonasi, gaya dan ekspresi yang sesuai.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t6-membaca",
    title: "KEMAHIRAN MEMBACA",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Membaca, Mentafsir Bahan Multimedia dan Mengapresiasi Karya",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Asas membaca dan memahami",
            standardPembelajaran: [
              "2.1.1 Membaca, memahami, dan mentafsir bahan sastera dan bahan bukan sastera.",
              "2.1.2 Membaca dan merujuk kamus serta media elektronik untuk mencari makna perkataan yang tepat mengikut konteks.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Membaca, memahami, dan menaakul bahan multimedia",
            standardPembelajaran: [
              "2.2.1 Membaca, memahami, dan menaakul bahan multimedia untuk membuat rumusan, dan ramalan.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Membaca dan mengapresiasi pelbagai bahan sastera dan bahan bukan sastera",
            standardPembelajaran: [
              "2.3.1 Membaca dan menganalisis kandungan teks karya sastera dan karya bukan sastera untuk membuat rumusan.",
              "2.3.2 Membaca dan menghargai ilmu dan nilai daripada pelbagai bahan sastera dan bahan bukan sastera, dan dipersembahkan dalam pelbagai bentuk.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t6-menulis",
    title: "KEMAHIRAN MENULIS",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Menulis Tulisan Berangkai, Penulisan Berformat dan Penyuntingan",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Asas menulis",
            standardPembelajaran: [
              "3.1.1 Menulis puisi secara mekanis dalam bentuk tulisan berangkai.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Menulis perkataan, frasa, dan ayat yang bermakna",
            standardPembelajaran: [
              "3.2.1 Membina dan menulis ayat untuk menyatakan pendapat daripada sesuatu bahan multimedia.",
              "3.2.2 Menghasilkan jawapan dengan memberikan cadangan secara kritis dan kreatif.",
              "3.2.3 Mencatat maklumat dan menjana idea berdasarkan bahan.",
              "3.2.4 Menulis teks prosa, dan puisi yang diimlakkan.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Menghasilkan penulisan",
            standardPembelajaran: [
              "3.3.1 Menghasilkan penulisan berformat, dan tidak berformat secara koheren dan kohesi.",
              "3.3.2 Mengedit dan memurnikan teks.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t6-seni-bahasa",
    title: "ASPEK SENI BAHASA",
    tajuk: [
      {
        code: "4.1-4.4",
        title: "Keindahan Bahasa, Puisi, Karya Kreatif dan Tulisan Jawi",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Mengaplikasikan unsur keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.1.1 Bercerita dan mengujarkan dialog yang mengandungi peribahasa dan bahasa yang santun.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Menghayati keindahan dan kesantunan bahasa dalam bahan sastera",
            standardPembelajaran: [
              "4.2.1 Melafazkan dan melagukan seloka dengan nada yang sesuai serta menyatakan pengajaran.",
              "4.2.2 Menyanyikan lagu mengikut irama lagu rakyat, dan menjelaskan maksud lirik lagu.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Menghasilkan bahan sastera dengan menyerapkan keindahan dan kesantunan bahasa",
            standardPembelajaran: [
              "4.3.1 Menghasilkan puisi dengan bahasa yang indah dan santun berdasarkan bahan rangsangan dan mempersembahkannya secara kreatif.",
              "4.3.2 Menghasilkan cerita dengan bahasa yang indah dan santun berdasarkan bahan rangsangan dan mempersembahkannya secara kreatif.",
              "4.3.3 Menghasilkan seni kata lagu berdasarkan bahan rangsangan dan mempersembahkannya dengan gaya yang kreatif.",
            ],
          },
          {
            code: "4.4",
            title: "4.4 Mengaplikasikan tulisan Jawi dalam kehidupan harian",
            standardPembelajaran: [
              "4.4.1 Mengenal, mengecam, dan menyebut huruf tunggal yang ditulis mengikut tulisan Jawi dalam kata-kata hikmat dan peribahasa.",
              "4.4.2 Mempamerkan tulisan Jawi melalui kata-kata hikmat.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bm-t6-tatabahasa",
    title: "ASPEK TATABAHASA",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Golongan Kata, Bentuk Kata dan Pembinaan Ayat",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Memahami dan menggunakan golongan kata mengikut konteks",
            standardPembelajaran: [
              "5.1.1 Memahami dan menggunakan kata nama mengikut konteks.",
              "5.1.2 Memahami dan menggunakan kata kerja mengikut konteks.",
              "5.1.3 Memahami dan menggunakan pelbagai kata adjektif mengikut konteks.",
              "5.1.4 Memahami dan menggunakan kata tugas mengikut konteks.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Memahami dan menggunakan bentuk kata mengikut konteks",
            standardPembelajaran: [
              "5.2.1 Memahami dan menggunakan pelbagai kata berimbuhan mengikut konteks.",
              "5.2.2 Memahami dan menggunakan pelbagai kata majmuk mengikut konteks.",
              "5.2.3 Memahami dan menggunakan pelbagai kata ganda mengikut konteks.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Memahami dan membina ayat mengikut konteks",
            standardPembelajaran: [
              "5.3.1 Memahami dan membina pelbagai ayat mengikut konteks.",
              "5.3.2 Memahami dan membina ayat tunggal dan ayat majmuk dengan peluasan subjek dan predikat mengikut konteks.",
              "5.3.3 Memahami dan membina ayat aktif, dan ayat pasif mengikut konteks.",
              "5.3.4 Memahami dan membina ayat susunan biasa dan susunan songsang mengikut konteks.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BI_TAHUN_1_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bi-t1-listening",
    title: "1.0 LISTENING SKILLS (CEFR Pre-A1)",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Phonemes, Familiar Contexts and Listening Strategies",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Recognise and reproduce target language sounds",
            standardPembelajaran: [
              "1.1.1 Recognise and reproduce with support a limited range of high frequency target language phonemes.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Understand meaning in a variety of familiar contexts",
            standardPembelajaran: [
              "1.2.1 Understand with support the main idea of very simple phrases and sentences.",
              "1.2.2 Understand with support specific information and details of very simple phrases and sentences.",
              "1.2.3 Understand with a high degree of support very short simple narratives.",
              "1.2.4 Understand short basic supported classroom instructions.",
              "1.2.5 Understand short supported questions.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Use appropriate listening strategies in a variety of contexts",
            standardPembelajaran: [
              "1.3.1 Predict words they will hear by using knowledge of a topic.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t1-speaking",
    title: "2.0 SPEAKING SKILLS",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Simple Information, Interaction and Group Speaking",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Communicate simple information intelligibly",
            standardPembelajaran: [
              "2.1.1 Give very basic personal information using fixed phrases.",
              "2.1.2 Find out about very basic personal information using fixed phrases.",
              "2.1.3 Express basic likes and dislikes.",
              "2.1.4 Greet, say goodbye, and express thanks using suitable fixed phrases.",
              "2.1.5 Name or describe objects using suitable words from word sets.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Use appropriate communication strategies",
            standardPembelajaran: [
              "2.2.1 No learning standard in Year 1 (receptive focus).",
              "2.2.2 Ask for attention or help from a teacher or classmate using one word or a fixed phrase.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Communicate appropriately to a small or large group",
            standardPembelajaran: [
              "2.3.1 Introduce self to an audience using fixed phrases.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t1-reading",
    title: "3.0 READING SKILLS",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Word Recognition, Print Texts and Reading for Enjoyment",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Recognise words in linear and non-linear texts by using knowledge of sounds of letters",
            standardPembelajaran: [
              "3.1.1 Identify and recognise the shapes of the letters in the alphabet.",
              "3.1.2 Recognise and sound out with support beginning, medial and final sounds in a word.",
              "3.1.3 Blend phonemes (CVC, CCVC).",
              "3.1.4 Segment phonemes (CVC, CCVC).",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Understand a variety of linear and non-linear print and digital texts by using appropriate reading strategies",
            standardPembelajaran: [
              "3.2.1 Understand the main idea of very simple phrases and sentences.",
              "3.2.2 Understand specific information and details of very simple phrases and sentences.",
              "3.2.3 Use visuals on the page to help understand a word or phrase; Identify and remember high frequency sound and letter patterns.",
              "3.2.4 Use with support a simple picture dictionary to find, list and categorise words from Year 1 topics and themes.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Read independently for information and enjoyment",
            standardPembelajaran: [
              "3.3.1 Read and enjoy simple print and digital games at word level.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t1-writing",
    title: "4.0 WRITING SKILLS",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Pre-writing, Neat Print and Basic Information",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Form letters and words in neat legible print using cursive writing",
            standardPembelajaran: [
              "4.1.1 Demonstrate fine motor control of hands and fingers by using pen or pencil correctly.",
              "4.1.2 Form upper and lower case letters of regular size and shape; write letters and words in a straight line from left to right with regular spaces.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Communicate basic information intelligibly for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.2.1 Give very basic personal information using fixed phrases.",
              "4.2.2 Greet, say goodbye, and express thanks using suitable fixed phrases.",
              "4.2.3 Express basic likes and dislikes.",
              "4.2.4 Name or describe objects using suitable words from word sets.",
              "4.2.5 Connect words and proper names using 'and'.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Communicate with appropriate language form and style for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.3.1 Use capital letters appropriately in personal and place names.",
              "4.3.2 Spell familiar high frequency words accurately.",
              "4.3.3 Plan, and write words and phrases.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t1-language-arts",
    title: "5.0 LANGUAGE ARTS",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Rhymes, Chants, Personal Responses and Creative Expression",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Enjoy and appreciate rhymes, poems and songs",
            standardPembelajaran: [
              "5.1.1 Demonstrate appreciation through non-verbal responses to simple chants, raps, rhymes, action songs and jazz chants.",
              "5.1.2 Say the words in simple texts, and sing simple songs with intelligible pronunciation, rhythm and intonation.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Express personal responses to literary texts",
            standardPembelajaran: [
              "5.2.1 Name people, things or places of interest in illustrations accompanying texts.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Express an imaginative response to literary texts",
            standardPembelajaran: [
              "5.3.1 Respond imaginatively and intelligibly through creating simple art and craft products.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BI_TAHUN_2_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bi-t2-listening",
    title: "1.0 LISTENING SKILLS (CEFR A1 Low)",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Sounds, Short Texts and Listening Strategies",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Recognise and reproduce target language sounds",
            standardPembelajaran: [
              "1.1.1 Recognise and reproduce with support a range of high frequency target language phonemes.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Understand meaning in a variety of familiar contexts",
            standardPembelajaran: [
              "1.2.1 Understand with support the main idea of simple sentences.",
              "1.2.2 Understand with support specific information and details of simple sentences.",
              "1.2.3 Understand with support very short simple narratives.",
              "1.2.4 Understand an increased range of short basic supported classroom instructions.",
              "1.2.5 Understand an increased range of short supported questions.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Use appropriate listening strategies in a variety of contexts",
            standardPembelajaran: [
              "1.3.1 Understand the message the teacher or classmate is communicating by using visual clues when they are speaking.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t2-speaking",
    title: "2.0 SPEAKING SKILLS",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Simple Information, Interaction and Group Presentation",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Communicate simple information intelligibly",
            standardPembelajaran: [
              "2.1.1 Give simple personal information using basic statements.",
              "2.1.2 Find out about personal information by asking basic questions.",
              "2.1.3 Give a short sequence of basic instructions.",
              "2.1.4 Ask about and express ability.",
              "2.1.5 Describe objects using suitable words and phrases.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Use appropriate communication strategies",
            standardPembelajaran: [
              "2.2.1 Keep interaction going in short exchanges by using suitable non-verbal responses.",
              "2.2.2 Ask for attention or help from a teacher or classmate by using suitable statements and questions.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Communicate appropriately to a small or large group",
            standardPembelajaran: [
              "2.3.1 Introduce self and others to an audience using fixed phrases.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t2-reading",
    title: "3.0 READING SKILLS",
    tajuk: [
      {
        code: "3.1-3.3",
        title: "Phonics, Simple Sentences and Independent Reading",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Recognise words in linear and non-linear texts by using knowledge of sounds of letters",
            standardPembelajaran: [
              "3.1.1 Identify, recognise and name the letters of the alphabet.",
              "3.1.2 Recognise and sound out with some support beginning, medial and final sounds in a word.",
              "3.1.3 Blend phonemes (CVC, CCVC, CVCV, CCV).",
              "3.1.4 Segment phonemes (CVC, CCVC, CVCV, CCV).",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Understand a variety of linear and non-linear print and digital texts by using appropriate reading strategies",
            standardPembelajaran: [
              "3.2.1 Understand the main idea of simple sentences.",
              "3.2.2 Understand specific information and details of simple sentences.",
              "3.2.3 Reread a word, phrase or sentence to understand meaning; Ignore unknown words in order to understand a phrase or sentence.",
              "3.2.4 Use a picture dictionary to find, list and categorise words from Year 2 topics and themes.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Read independently for information and enjoyment",
            standardPembelajaran: [
              "3.3.1 Read and enjoy simple print and digital games at sentence level.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t2-writing",
    title: "4.0 WRITING SKILLS",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Legible Print, Sentence Writing and Guided Mechanics",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Form letters and words in neat legible print using cursive writing",
            standardPembelajaran: [
              "4.1.2 Form letters and words in neat legible print using cursive writing.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Communicate basic information intelligibly for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.2.1 Ask for and give basic personal information using basic questions and statements.",
              "4.2.2 Express simple ability.",
              "4.2.3 Write short familiar instructions.",
              "4.2.4 Describe objects using suitable words and phrases.",
              "4.2.5 Connect words and phrases using basic coordinating conjunctions.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Communicate with appropriate language form and style for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.3.1 Use capital letters and full stops appropriately in guided writing at sentence level.",
              "4.3.2 Spell a narrow range of familiar high frequency words accurately in guided writing.",
              "4.3.3 Plan, draft and write simple sentences.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t2-language-arts",
    title: "5.0 LANGUAGE ARTS",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Chants, Songs, Responses and Craft Creation",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Enjoy and appreciate rhymes, poems and songs",
            standardPembelajaran: [
              "5.1.1 Demonstrate appreciation through non-verbal responses to simple chants, rhymes, action songs and jazz chants.",
              "5.1.2 Say the words in simple texts, and sing simple songs with intelligible pronunciation, rhythm and intonation.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Express personal responses to literary texts",
            standardPembelajaran: [
              "5.2.1 Name people, things, actions, or places of interest in texts.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Express an imaginative response to literary texts",
            standardPembelajaran: [
              "5.3.1 Respond imaginatively and intelligibly through creating simple short chants or raps.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BI_TAHUN_3_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bi-t3-listening",
    title: "1.0 LISTENING SKILLS (CEFR A1 Mid)",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Sounds, Longer Phrases and Listening Strategies",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Recognise and reproduce target language sounds",
            standardPembelajaran: [
              "1.1.1 Recognise and reproduce with support a range of target language phonemes.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Understand meaning in a variety of familiar contexts",
            standardPembelajaran: [
              "1.2.1 Understand with support the main idea of short simple texts.",
              "1.2.2 Understand with support specific information and details of short simple texts.",
              "1.2.3 Understand with support short simple narratives.",
              "1.2.4 Understand a wide range of short basic supported classroom instructions.",
              "1.2.5 Understand a wide range of short supported questions.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Use appropriate listening strategies in a variety of contexts",
            standardPembelajaran: [
              "1.3.1 Guess the meaning of unfamiliar words by using visual clues when a teacher or classmate is speaking.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t3-speaking",
    title: "2.0 SPEAKING SKILLS",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Simple Information, Interaction Strategies and Presentations",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Communicate simple information intelligibly",
            standardPembelajaran: [
              "2.1.1 Ask about and express basic opinions.",
              "2.1.2 Find out about and describe basic everyday routines.",
              "2.1.3 Give a short sequence of basic directions.",
              "2.1.4 Ask about, make and respond to simple predictions.",
              "2.1.5 Describe people and objects using suitable words and phrases.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Use appropriate communication strategies",
            standardPembelajaran: [
              "2.2.1 Keep interaction going in short exchanges by repeating key words from the other speaker.",
              "2.2.2 Ask for attention or help from a teacher or classmate by using suitable questions.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Communicate appropriately to a small or large group",
            standardPembelajaran: [
              "2.3.1 Narrate very short basic stories and events.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t3-reading",
    title: "3.0 READING SKILLS",
    tajuk: [
      {
        code: "3.2-3.3",
        title: "Reading Comprehension and Reading for Enjoyment",
        standardKandungan: [
          {
            code: "3.2",
            title: "3.2 Understand a variety of linear and non-linear print and digital texts by using appropriate reading strategies",
            standardPembelajaran: [
              "3.2.1 Understand the main idea of short simple texts.",
              "3.2.2 Understand specific information and details of short simple texts.",
              "3.2.3 Guess the meaning of unfamiliar words from clues provided by visuals and the topic.",
              "3.2.4 Recognise and use with support key features of a simple monolingual dictionary.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Read independently for information and enjoyment",
            standardPembelajaran: [
              "3.3.1 Read and enjoy A1 fiction/non-fiction print and digital texts of interest.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t3-writing",
    title: "4.0 WRITING SKILLS",
    tajuk: [
      {
        code: "4.1-4.3",
        title: "Cursive Writing, Paragraph Construction and Mechanics",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Form letters and words in neat legible print using cursive writing",
            standardPembelajaran: [
              "4.1.2 Begin to use cursive handwriting in a limited range of written work.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Communicate basic information intelligibly for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.2.1 Express simple opinions.",
              "4.2.2 Make and give reasons for simple predictions.",
              "4.2.3 Give simple directions.",
              "4.2.4 Describe people and objects using suitable words and phrases.",
              "4.2.5 Connect sentences using basic coordinating conjunctions.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Communicate with appropriate language form and style for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.3.1 Use capital letters, full stops and question marks appropriately in guided writing at sentence level.",
              "4.3.2 Spell an increased range of familiar high frequency words accurately in guided writing.",
              "4.3.3 Plan, draft and write an increased range of simple sentences.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t3-language-arts",
    title: "5.0 LANGUAGE ARTS",
    tajuk: [
      {
        code: "5.1-5.3",
        title: "Poems, Songs, Responses and Creative Works",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Enjoy and appreciate rhymes, poems and songs",
            standardPembelajaran: [
              "5.1.1 Demonstrate appreciation through non-verbal responses to jazz chants, rhymes, action songs and simple songs.",
              "5.1.2 In addition to Year 2 text types: simple poems.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Express personal responses to literary texts",
            standardPembelajaran: [
              "5.2.1 Ask and answer simple questions about characters, actions and events of interest in a text.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Express an imaginative response to literary texts",
            standardPembelajaran: [
              "5.3.1 Respond imaginatively and intelligibly through creating simple action songs on familiar topics.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BI_TAHUN_5_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bi-t5-listening",
    title: "1.0 LISTENING SKILLS (CEFR A2 Low)",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Listening for Sounds, Details and Strategies",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Recognise and reproduce target language sounds",
            standardPembelajaran: [
              "1.1.1 Recognise and reproduce with little or no support a wide range of target language phonemes.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Understand meaning in a variety of familiar contexts",
            standardPembelajaran: [
              "1.2.1 Understand with support the main idea of longer simple texts on a range of familiar topics.",
              "1.2.2 Understand with support specific information and details of longer simple texts on a range of familiar topics.",
              "1.2.3 Understand with support longer simple narratives on a range of familiar topics.",
              "1.2.4 Understand a sequence of supported classroom instructions.",
              "1.2.5 Understand a sequence of supported questions.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Use appropriate listening strategies in a variety of contexts",
            standardPembelajaran: [
              "1.3.1 Guess the meaning of unfamiliar words from clues provided by other known words.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t5-speaking",
    title: "2.0 SPEAKING SKILLS",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Communicating Information, Interaction and Narrating",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Communicate simple information intelligibly",
            standardPembelajaran: [
              "2.1.1 Give detailed information about themselves.",
              "2.1.2 Find out about and describe experiences up to now.",
              "2.1.3 Ask for, give and respond to simple advice.",
              "2.1.4 Ask about and describe future plans.",
              "2.1.5 Describe people, places and objects using suitable statements.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Use appropriate communication strategies",
            standardPembelajaran: [
              "2.2.1 Keep interaction going in short exchanges by asking suitable questions.",
              "2.2.2 Agree a set of basic steps needed to complete short classroom tasks.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Communicate appropriately to a small or large group",
            standardPembelajaran: [
              "2.3.1 Narrate short basic stories and events.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t5-reading",
    title: "3.0 READING SKILLS",
    tajuk: [
      {
        code: "3.2-3.3",
        title: "Reading Comprehension and Reading for Pleasure",
        standardKandungan: [
          {
            code: "3.2",
            title: "3.2 Understand a variety of linear and non-linear print and digital texts by using appropriate reading strategies",
            standardPembelajaran: [
              "3.2.1 Understand the main idea of simple texts of two paragraphs or more.",
              "3.2.2 Understand specific information and details of two paragraphs or more.",
              "3.2.3 Guess the meaning of unfamiliar words from clues provided by title, topic, and other known words.",
              "3.2.4 Use with support familiar print and digital resources to check meaning.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Read independently for information and enjoyment",
            standardPembelajaran: [
              "3.3.1 Read and enjoy A2 fiction/non-fiction print and digital texts of interest.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t5-writing",
    title: "4.0 WRITING SKILLS",
    tajuk: [
      {
        code: "4.2-4.3",
        title: "Communicating Information, Planning and Editing Writing",
        standardKandungan: [
          {
            code: "4.2",
            title: "4.2 Communicate basic information intelligibly for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.2.1 Give detailed information about themselves.",
              "4.2.2 Ask for, give and respond to simple advice.",
              "4.2.3 Narrate factual events and experiences of interest.",
              "4.2.4 Describe people, places and objects using suitable statements.",
              "4.2.5 Connect sentences into one or two coherent paragraphs using basic coordinating conjunctions and reference pronouns.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Communicate with appropriate language form and style for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.3.1 Use capital letters, full stops, commas in lists and question marks appropriately in independent writing at discourse level.",
              "4.3.2 Spell a range of high frequency words accurately in independent writing.",
              "4.3.3 Produce a plan or draft of one or two paragraphs for a familiar topic and modify this appropriately in response to feedback.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t5-language-arts",
    title: "5.0 LANGUAGE ARTS",
    tajuk: [
      {
        code: "5.2-5.3",
        title: "Personal Responses and Imaginative Expression",
        standardKandungan: [
          {
            code: "5.2",
            title: "5.2 Express personal responses to literary texts",
            standardPembelajaran: [
              "5.2.1 Explain in simple language why they like or dislike an event, description or character in a text.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Express an imaginative response to literary texts",
            standardPembelajaran: [
              "5.3.1 Respond imaginatively and intelligibly through creating simple role-plays and simple poems.",
            ],
          },
        ],
      },
    ],
  },
]);

export const DSKP_BI_TAHUN_6_SK: DskpBidang[] = standardizeBahasaBidang([
  {
    id: "bi-t6-listening",
    title: "1.0 LISTENING SKILLS (CEFR A2 High)",
    tajuk: [
      {
        code: "1.1-1.3",
        title: "Listening for Sounds, Extended Meaning and Strategies",
        standardKandungan: [
          {
            code: "1.1",
            title: "1.1 Recognise and reproduce target language sounds",
            standardPembelajaran: [
              "1.1.1 Recognise and reproduce independently a wide range of target language phonemes.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Understand meaning in a variety of familiar contexts",
            standardPembelajaran: [
              "1.2.1 Understand with little or no support the main idea of longer simple texts on a range of familiar topics.",
              "1.2.2 Understand with little or no support specific information and details of longer simple texts on a range of familiar topics.",
              "1.2.3 Understand with little or no support longer simple narratives on a range of familiar topics.",
              "1.2.4 Understand longer sequences of supported classroom instructions.",
              "1.2.5 Understand more complex supported questions.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Use appropriate listening strategies in a variety of contexts",
            standardPembelajaran: [
              "1.3.1 Guess the meaning of unfamiliar words from clues provided by other known words and by context on familiar topics.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t6-speaking",
    title: "2.0 SPEAKING SKILLS",
    tajuk: [
      {
        code: "2.1-2.3",
        title: "Detailed Information, Interaction Strategies and Narrating",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Communicate simple information intelligibly",
            standardPembelajaran: [
              "2.1.1 Give detailed information about themselves and others.",
              "2.1.2 Ask about and express rules and obligations.",
              "2.1.3 Explain and give reasons for simple advice.",
              "2.1.4 Ask about and describe future plans or events.",
              "2.1.5 Ask about and describe personality.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Use appropriate communication strategies",
            standardPembelajaran: [
              "2.2.1 Keep interaction going in short exchanges by checking understanding of what a speaker is saying.",
              "2.2.2 Agree a set of basic steps needed to complete extended classroom tasks.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Communicate appropriately to a small or large group",
            standardPembelajaran: [
              "2.3.1 Narrate short basic stories, events and experiences.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t6-reading",
    title: "3.0 READING SKILLS",
    tajuk: [
      {
        code: "3.2-3.3",
        title: "Extended Reading Comprehension and Reading for Pleasure",
        standardKandungan: [
          {
            code: "3.2",
            title: "3.2 Understand a variety of linear and non-linear print and digital texts by using appropriate reading strategies",
            standardPembelajaran: [
              "3.2.1 Understand the main idea of simple longer texts.",
              "3.2.2 Understand specific information and details of simple longer texts.",
              "3.2.3 Guess the meaning of unfamiliar words from clues provided by other known words and by context.",
              "3.2.4 Use with some support familiar print and digital resources to check meaning.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Read independently for information and enjoyment",
            standardPembelajaran: [
              "3.3.1 Read and enjoy A2 fiction/non-fiction print and digital texts of interest.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t6-writing",
    title: "4.0 WRITING SKILLS",
    tajuk: [
      {
        code: "4.2-4.3",
        title: "Coherent Paragraphs, Discourse Punctuation and Drafting",
        standardKandungan: [
          {
            code: "4.2",
            title: "4.2 Communicate basic information intelligibly for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.2.1 Give detailed information about themselves and others.",
              "4.2.2 Describe future plans or events.",
              "4.2.3 Narrate factual and imagined events and experiences.",
              "4.2.4 Describe personality.",
              "4.2.5 Connect sentences into two coherent paragraphs or more using basic coordinating conjunctions and reference pronouns.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Communicate with appropriate language form and style for a range of purposes in print and digital media",
            standardPembelajaran: [
              "4.3.1 Use capital letters, full stops, commas in lists, question marks, and speech marks appropriately at discourse level.",
              "4.3.2 Spell most high frequency words accurately in independent writing.",
              "4.3.3 Produce a plan or draft of two paragraphs or more for a familiar topic and modify this appropriately in response to feedback.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bi-t6-language-arts",
    title: "5.0 LANGUAGE ARTS",
    tajuk: [
      {
        code: "5.2-5.3",
        title: "Literary Analysis and Creative Expression",
        standardKandungan: [
          {
            code: "5.2",
            title: "5.2 Express personal responses to literary texts",
            standardPembelajaran: [
              "5.2.1 Describe in simple language a character's actions or feelings and explain the reasons for them.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Express an imaginative response to literary texts",
            standardPembelajaran: [
              "5.3.1 Respond imaginatively and intelligibly through creating simple stories and simple poems.",
            ],
          },
        ],
      },
    ],
  },
]);

