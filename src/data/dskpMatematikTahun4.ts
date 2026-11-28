export interface DskpStandardKandungan {
  code: string;
  title: string;
  standardPembelajaran: string[];
}

export interface DskpTajuk {
  code: string;
  title: string;
  standardKandungan: DskpStandardKandungan[];
}

export interface DskpBidang {
  id: string;
  title: string;
  tajuk: DskpTajuk[];
}

export const DSKP_MATEMATIK_TAHUN_4_SK: DskpBidang[] = [
  {
    id: "nombor-dan-operasi",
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
              "1.1.1 Menyatakan nombor hingga 100 000: (i) Membaca sebarang nombor yang diberi dalam perkataan. (ii) Menyebut sebarang nombor yang diberi dalam bentuk angka. (iii) Menulis nombor dalam angka dan perkataan.",
              "1.1.2 Menentukan nilai nombor hingga 100 000: (i) Menyatakan nilai tempat dan nilai digit bagi sebarang nombor. (ii) Mencerakin sebarang nombor mengikut nilai tempat dan nilai digit. (iii) Membandingkan nilai dua nombor. (iv) Menyusun nombor mengikut tertib menaik dan tertib menurun. (v) Melengkapkan sebarang rangkaian nombor secara tertib menaik dan tertib menurun.",
            ],
          },
          {
            code: "1.2",
            title: "1.2 Nombor genap dan nombor ganjil",
            standardPembelajaran: [
              "1.2.1 Mencirikan nombor genap dan nombor ganjil.",
              "1.2.2 Mengelaskan nombor genap dan nombor ganjil.",
            ],
          },
          {
            code: "1.3",
            title: "1.3 Menganggar",
            standardPembelajaran: [
              "1.3.1 Memberi anggaran kuantiti berdasarkan set rujukan yang diberi dan menentukan kewajaran jawapan.",
            ],
          },
          {
            code: "1.4",
            title: "1.4 Pembundaran",
            standardPembelajaran: [
              "1.4.1 Membundarkan nombor bulat hingga puluh ribu terdekat.",
            ],
          },
          {
            code: "1.5",
            title: "1.5 Pola nombor",
            standardPembelajaran: [
              "1.5.1 Mengenal pasti pola bagi siri nombor yang diberi secara tertib menaik dan menurun satu-satu hingga sepuluh-sepuluh, seratus-seratus, seribu-seribu dan sepuluh ribu-sepuluh ribu.",
              "1.5.2 Melengkapkan pelbagai pola nombor yang diberi secara tertib menaik dan menurun.",
            ],
          },
          {
            code: "1.6",
            title: "1.6 Operasi asas dalam lingkungan 100 000",
            standardPembelajaran: [
              "1.6.1 Menyelesaikan ayat matematik tambah hingga empat nombor dan hasil tambahnya dalam lingkungan 100 000.",
              "1.6.2 Menyelesaikan ayat matematik tolak melibatkan dua nombor dalam lingkungan 100 000.",
              "1.6.3 Menyelesaikan ayat matematik tolak melibatkan dua nombor dari satu nombor dalam lingkungan 100 000.",
              "1.6.4 Menyelesaikan ayat matematik darab bagi sebarang nombor hingga lima digit dengan nombor hingga dua digit, 100 dan 1000, hasil darabnya hingga 100 000.",
              "1.6.5 Menyelesaikan ayat matematik bahagi bagi sebarang nombor dalam lingkungan 100 000 dengan nombor hingga dua digit, 100 dan 1000.",
            ],
          },
          {
            code: "1.7",
            title: "1.7 Operasi bergabung",
            standardPembelajaran: [
              "1.7.1 Menyelesaikan ayat matematik operasi bergabung tambah dan tolak dalam lingkungan 100 000.",
              "1.7.2 Menyelesaikan ayat matematik operasi bergabung darab dan bahagi dalam lingkungan 100 000.",
            ],
          },
          {
            code: "1.8",
            title: "1.8 Penggunaan anu",
            standardPembelajaran: [
              "1.8.1 Menentukan nilai anu bagi ayat matematik tambah melibatkan dua nombor hingga dua digit dengan satu anu.",
              "1.8.2 Menentukan nilai anu bagi ayat matematik tolak melibatkan dua nombor hingga dua digit dengan satu anu.",
            ],
          },
          {
            code: "1.9",
            title: "1.9 Penyelesaian masalah",
            standardPembelajaran: [
              "1.9.1 Menyelesaikan masalah melibatkan nombor bulat, operasi bergabung tambah dan tolak serta operasi bergabung darab dan bahagi dalam lingkungan 100 000 melibatkan situasi harian.",
              "1.9.2 Menyelesaikan masalah melibatkan penggunaan anu dalam penambahan dan penolakan dalam situasi harian.",
            ],
          },
        ],
      },
      {
        code: "2.0",
        title: "2.0 PECAHAN, PERPULUHAN DAN PERATUS",
        standardKandungan: [
          {
            code: "2.1",
            title: "2.1 Pecahan",
            standardPembelajaran: [
              "2.1.1 Menukarkan pecahan tak wajar kepada nombor bercampur dan sebaliknya.",
              "2.1.2 Menambah hingga tiga nombor melibatkan pecahan wajar, nombor bulat dan nombor bercampur.",
              "2.1.3 Penolakan pecahan: (i) Menolak sebarang dua nombor melibatkan nombor bulat, pecahan wajar dan nombor bercampur. (ii) Menolak sebarang dua nombor daripada satu nombor melibatkan nombor bulat, pecahan wajar dan nombor bercampur.",
              "2.1.4 Operasi bergabung tambah dan tolak melibatkan nombor bulat, pecahan wajar dan nombor bercampur.",
              "2.1.5 Menentukan nilai bagi pecahan wajar dan nombor bercampur daripada sesuatu kuantiti.",
            ],
          },
          {
            code: "2.2",
            title: "2.2 Perpuluhan",
            standardPembelajaran: [
              "2.2.1 Menambah hingga tiga perpuluhan hingga tiga tempat perpuluhan.",
              "2.2.2 Menolak hingga dua perpuluhan daripada satu perpuluhan hingga tiga tempat perpuluhan.",
              "2.2.3 Mendarab perpuluhan dengan nombor satu digit, 10, 100 dan 1000, hasil darabnya hingga tiga tempat perpuluhan.",
              "2.2.4 Membahagi perpuluhan dengan nombor satu digit, 10, 100 dan 1000, hasil bahaginya hingga tiga tempat perpuluhan.",
            ],
          },
          {
            code: "2.3",
            title: "2.3 Peratus",
            standardPembelajaran: [
              "2.3.1 Menukarkan pecahan kepada peratus dan sebaliknya.",
              "2.3.2 Mengira peratusan daripada suatu kuantiti objek.",
            ],
          },
          {
            code: "2.4",
            title: "2.4 Penyelesaian masalah",
            standardPembelajaran: [
              "2.4.1 Menyelesaikan masalah harian melibatkan pecahan, perpuluhan dan peratus.",
            ],
          },
        ],
      },
      {
        code: "3.0",
        title: "3.0 WANG",
        standardKandungan: [
          {
            code: "3.1",
            title: "3.1 Operasi asas wang",
            standardPembelajaran: [
              "3.1.1 Menyelesaikan ayat matematik tambah hingga tiga nilai wang dan hasil tambahnya hingga RM100 000.",
              "3.1.2 Menyelesaikan ayat matematik tolak hingga dua nilai wang dari satu nilai wang dalam lingkungan RM100 000.",
              "3.1.3 Menyelesaikan ayat matematik darab melibatkan nilai wang dengan nombor hingga dua digit, hasil darabnya hingga RM100 000.",
              "3.1.4 Menyelesaikan ayat matematik bahagi melibatkan nilai wang dalam lingkungan RM100 000 dengan nombor hingga dua digit.",
            ],
          },
          {
            code: "3.2",
            title: "3.2 Operasi bergabung wang",
            standardPembelajaran: [
              "3.2.1 Menyelesaikan ayat matematik operasi bergabung tambah dan tolak dalam lingkungan RM100 000.",
              "3.2.2 Menyelesaikan ayat matematik operasi bergabung darab dan bahagi dalam lingkungan RM100 000.",
            ],
          },
          {
            code: "3.3",
            title: "3.3 Pengurusan kewangan",
            standardPembelajaran: [
              "3.3.1 Merancang bajet harian, mingguan dan bulanan bagi mencapai matlamat kewangan jangka pendek.",
              "3.3.2 Merekod simpanan dan perbelanjaan bagi mencapai matlamat kewangan.",
              "3.3.3 Menjelaskan keperluan menyimpan rekod simpanan dan perbelanjaan.",
            ],
          },
          {
            code: "3.4",
            title: "3.4 Tanggungjawab dalam membuat keputusan berkaitan kewangan",
            standardPembelajaran: [
              "3.4.1 Menjelaskan kesan sesuatu keputusan kewangan yang dibuat.",
              "3.4.2 Membuat keputusan kewangan berdasarkan keutamaan keperluan dan kehendak.",
              "3.4.3 Membuat keputusan kewangan dengan menganalisis maklumat kewangan daripada pelbagai sumber.",
            ],
          },
          {
            code: "3.5",
            title: "3.5 Mata wang asing",
            standardPembelajaran: [
              "3.5.1 Mengenal mata wang negara utama dunia.",
              "3.5.2 Menyatakan nilai wang RM1 dengan nilai mata wang semasa negara lain.",
            ],
          },
          {
            code: "3.6",
            title: "3.6 Instrumen pembayaran",
            standardPembelajaran: [
              "3.6.1 Mengenal pelbagai instrumen pembayaran.",
              "3.6.2 Menjelaskan penggunaan pelbagai instrumen pembayaran dalam transaksi barangan dan perkhidmatan.",
            ],
          },
          {
            code: "3.7",
            title: "3.7 Penyelesaian masalah",
            standardPembelajaran: [
              "3.7.1 Menyelesaikan masalah wang dalam lingkungan RM100 000 melibatkan situasi harian.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sukatan-dan-geometri",
    title: "SUKATAN DAN GEOMETRI",
    tajuk: [
      {
        code: "4.0",
        title: "4.0 MASA DAN WAKTU",
        standardKandungan: [
          {
            code: "4.1",
            title: "4.1 Sistem 12 jam dan 24 jam",
            standardPembelajaran: [
              "4.1.1 Mengetahui perkaitan antara sistem 12 jam dengan sistem 24 jam.",
            ],
          },
          {
            code: "4.2",
            title: "4.2 Tempoh masa",
            standardPembelajaran: [
              "4.2.1 Menentukan tempoh masa melibatkan unit jam dan minit dalam tempoh 24 jam.",
            ],
          },
          {
            code: "4.3",
            title: "4.3 Anggaran masa",
            standardPembelajaran: [
              "4.3.1 Memberi anggaran masa melibatkan jam dan minit berdasarkan set rujukan yang diberi dalam situasi harian.",
            ],
          },
          {
            code: "4.4",
            title: "4.4 Perkaitan dalam masa dan waktu",
            standardPembelajaran: [
              "4.4.1 Menyatakan perkaitan antara alaf, abad, dekad dan tahun.",
              "4.4.2 Menukar unit masa melibatkan: (i) jam dan hari, (ii) hari dan minggu, (iii) bulan dan tahun, (iv) tahun, dekad dan abad.",
            ],
          },
          {
            code: "4.5",
            title: "4.5 Operasi asas masa",
            standardPembelajaran: [
              "4.5.1 Menyelesaikan ayat matematik tambah dan tolak hingga tiga nilai masa melibatkan: (i) jam dan hari, (ii) hari dan minggu, (iii) bulan dan tahun, (iv) tahun, dekad dan abad.",
              "4.5.2 Menyelesaikan ayat matematik darab dan bahagi melibatkan masa: (i) jam dan hari, (ii) hari dan minggu, (iii) bulan dan tahun, (iv) tahun dan dekad, (v) tahun dan abad, dengan nombor hingga dua digit.",
            ],
          },
          {
            code: "4.6",
            title: "4.6 Penyelesaian masalah",
            standardPembelajaran: [
              "4.6.1 Menyelesaikan masalah berkaitan masa dan waktu dalam situasi harian.",
            ],
          },
        ],
      },
      {
        code: "5.0",
        title: "5.0 UKURAN DAN SUKATAN",
        standardKandungan: [
          {
            code: "5.1",
            title: "5.1 Panjang",
            standardPembelajaran: [
              "5.1.1 Mengenal unit panjang milimeter dan kilometer.",
              "5.1.2 Menyatakan perkaitan melibatkan unit ukuran panjang milimeter dan sentimeter serta meter dan kilometer.",
              "5.1.3 Menukar unit ukuran panjang melibatkan milimeter dan sentimeter serta meter dan kilometer.",
              "5.1.4 Mengukur objek dalam unit milimeter.",
              "5.1.5 Menganggar jarak dalam unit kilometer.",
              "5.1.6 Menyelesaikan ayat matematik tambah hingga tiga ukuran panjang melibatkan milimeter dan sentimeter serta meter dan kilometer.",
              "5.1.7 Menyelesaikan ayat matematik tolak ukuran panjang hingga dua nilai dari satu nilai melibatkan milimeter dan sentimeter serta meter dan kilometer.",
              "5.1.8 Menyelesaikan ayat matematik darab melibatkan ukuran panjang dengan nombor satu digit berkaitan milimeter, sentimeter, meter dan kilometer.",
              "5.1.9 Menyelesaikan ayat matematik bahagi melibatkan ukuran panjang dengan nombor satu digit berkaitan milimeter, sentimeter, meter dan kilometer.",
            ],
          },
          {
            code: "5.2",
            title: "5.2 Jisim",
            standardPembelajaran: [
              "5.2.1 Menyelesaikan ayat matematik operasi bergabung tambah dan tolak jisim melibatkan unit gram dan kilogram.",
              "5.2.2 Menyelesaikan ayat matematik operasi bergabung darab dan bahagi jisim melibatkan unit gram dan kilogram.",
            ],
          },
          {
            code: "5.3",
            title: "5.3 Isi padu cecair",
            standardPembelajaran: [
              "5.3.1 Menyelesaikan ayat matematik operasi bergabung tambah dan tolak isi padu cecair melibatkan unit mililiter dan liter.",
              "5.3.2 Menyelesaikan ayat matematik operasi bergabung darab dan bahagi isi padu cecair melibatkan unit mililiter dan liter.",
            ],
          },
          {
            code: "5.4",
            title: "5.4 Penyelesaian masalah",
            standardPembelajaran: [
              "5.4.1 Menyelesaikan masalah berkaitan ukuran dan sukatan dalam situasi harian.",
            ],
          },
        ],
      },
      {
        code: "6.0",
        title: "6.0 RUANG",
        standardKandungan: [
          {
            code: "6.1",
            title: "6.1 Sudut",
            standardPembelajaran: [
              "6.1.1 Mengenal dan menamakan sudut tegak, sudut tirus dan sudut cakah pada bentuk segi empat tepat, segi empat sama dan segi tiga.",
            ],
          },
          {
            code: "6.2",
            title: "6.2 Garis selari dan garis serenjang",
            standardPembelajaran: [
              "6.2.1 Mengenal pasti dan menamakan garis selari dan garis serenjang.",
              "6.2.2 Melukis garis selari dan garis serenjang.",
            ],
          },
          {
            code: "6.3",
            title: "6.3 Perimeter dan luas",
            standardPembelajaran: [
              "6.3.1 Menentukan perimeter bagi bentuk poligon sehingga lapan sisi.",
              "6.3.2 Menentukan luas segi empat sama, segi empat tepat, segi tiga bersudut tegak, segi tiga sama sisi dan segi tiga sama kaki menggunakan petak segi empat sama 1 unit persegi dan rumus.",
            ],
          },
          {
            code: "6.4",
            title: "6.4 Isi padu pepejal",
            standardPembelajaran: [
              "6.4.1 Menentukan isi padu kubus dan kuboid menggunakan kubus 1 unit padu dan rumus.",
            ],
          },
          {
            code: "6.5",
            title: "6.5 Penyelesaian masalah",
            standardPembelajaran: [
              "6.5.1 Menyelesaikan masalah melibatkan ruang.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "perkaitan-dan-algebra",
    title: "PERKAITAN DAN ALGEBRA",
    tajuk: [
      {
        code: "7.0",
        title: "7.0 KOORDINAT, NISBAH DAN KADARAN",
        standardKandungan: [
          {
            code: "7.1",
            title: "7.1 Koordinat pada sukuan pertama",
            standardPembelajaran: [
              "7.1.1 Mengenal paksi-x, paksi-y dan asalan (O).",
              "7.1.2 Menentukan koordinat bagi sesuatu titik pada sukuan pertama dan juga sebaliknya.",
            ],
          },
          {
            code: "7.2",
            title: "7.2 Nisbah",
            standardPembelajaran: [
              "7.2.1 Mewakilkan hubungan antara dua kuantiti dalam nisbah 1:1 hingga 1:10, 1:100 dan 1:1000.",
            ],
          },
          {
            code: "7.3",
            title: "7.3 Kadaran",
            standardPembelajaran: [
              "7.3.1 Menentukan suatu nilai yang tidak diketahui menggunakan kaedah unitari.",
            ],
          },
          {
            code: "7.4",
            title: "7.4 Penyelesaian masalah",
            standardPembelajaran: [
              "7.4.1 Menyelesaikan masalah melibatkan koordinat, nisbah dan kadaran dalam situasi harian.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "statistik-dan-kebarangkalian",
    title: "STATISTIK DAN KEBARANGKALIAN",
    tajuk: [
      {
        code: "8.0",
        title: "8.0 PENGURUSAN DATA",
        standardKandungan: [
          {
            code: "8.1",
            title: "8.1 Piktograf dan carta palang",
            standardPembelajaran: [
              "8.1.1 Membina piktograf dan carta palang bagi data tak terkumpul.",
              "8.1.2 Mentafsir piktograf dan carta palang yang dibina.",
            ],
          },
          {
            code: "8.2",
            title: "8.2 Penyelesaian masalah",
            standardPembelajaran: [
              "8.2.1 Menyelesaikan masalah melibatkan pengurusan data dalam situasi harian.",
            ],
          },
        ],
      },
    ],
  },
];
