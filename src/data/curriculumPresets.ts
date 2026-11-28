import { AsieCompetency, InstitutionCategory, RphRecord } from "../types/rph";

export interface CurriculumPreset {
  id: string;
  label: string;
  kategoriInstitusi: InstitutionCategory;
  arasKelas: string;
  mataPelajaran: string;
  kategoriBidang: string;
  bidangPembelajaran: string[];
  tajukPembelajaran: string[];
  standardKandungan: string[];
  standardPembelajaran: string[];
  objektifPembelajaran: string[];
  kriteriaKejayaan: string[];
  temaAntaraDisiplin: string[];
}

export const CURRICULUM_PRESETS: CurriculumPreset[] = [
  {
    id: "math-t4-perpuluhan",
    label: "Tahun 4 - Matematik (Perpuluhan)",
    kategoriInstitusi: "Sekolah Rendah",
    arasKelas: "Tahun 4",
    mataPelajaran: "Matematik",
    kategoriBidang: "Sains & Matematik",
    bidangPembelajaran: ["NOMBOR DAN OPERASI"],
    tajukPembelajaran: ["2.0 PECAHAN, PERPULUHAN DAN PERATUS"],
    standardKandungan: ["2.2 Perpuluhan"],
    standardPembelajaran: [
      "2.2.2 Menolak hingga dua perpuluhan daripada satu perpuluhan hingga tiga tempat perpuluhan.",
    ],
    objektifPembelajaran: [
      "Pada akhir pengajaran dan pembelajaran, murid dapat menyelesaikan sekurang-kurangnya 4 daripada 5 soalan penolakan perpuluhan hingga tiga tempat perpuluhan dengan tepat.",
    ],
    kriteriaKejayaan: [
      "Murid berjaya sekiranya dapat menyusun titik perpuluhan secara menegak dengan betul dan melaksanakan penolakan melibatkan pengumpulan semula.",
    ],
    temaAntaraDisiplin: ["Literasi Numerasi & Penyelesaian Masalah", "Teknologi Maklumat dan Komunikasi (TMK)"],
  },
  {
    id: "bm-t5-karangan",
    label: "Tahun 5 - Bahasa Melayu",
    kategoriInstitusi: "Sekolah Rendah",
    arasKelas: "Tahun 5",
    mataPelajaran: "Bahasa Melayu",
    kategoriBidang: "Bahasa",
    bidangPembelajaran: ["KEMAHIRAN MENULIS"],
    tajukPembelajaran: ["Tema 3: Keselamatan Diutamakan"],
    standardKandungan: ["3.3 Menghasilkan penulisan"],
    standardPembelajaran: [
      "3.3.1 Mendraf dan menghasilkan penulisan berformat dan tidak berformat secara kohesif dan koheren.",
    ],
    objektifPembelajaran: [
      "Pada akhir pengajaran dan pembelajaran, murid dapat mendraf dan menulis sekurang-kurangnya tiga perenggan karangan tidak berformat berkaitan keselamatan jalan raya dengan ejaan dan tanda baca yang betul.",
    ],
    kriteriaKejayaan: [
      "Murid berjaya sekiranya dapat menyenaraikan 3 isi penting menggunakan peta minda dan membina ayat gramatis bagi setiap perenggan.",
    ],
    temaAntaraDisiplin: ["Pendidikan Keselamatan Jalan Raya (PKJR)", "Nilai Murni & Kesedaran Sivik"],
  },
  {
    id: "sains-t6-daya",
    label: "Tahun 6 - Sains",
    kategoriInstitusi: "Sekolah Rendah",
    arasKelas: "Tahun 6",
    mataPelajaran: "Sains",
    kategoriBidang: "Sains & Matematik",
    bidangPembelajaran: ["SAINS FIZIKAL"],
    tajukPembelajaran: ["6.0 DAYA"],
    standardKandungan: ["6.2 Daya Geseran"],
    standardPembelajaran: [
      "6.2.2 Menerangkan kesan daya geseran melalui aktiviti penyiasatan saintifik.",
    ],
    objektifPembelajaran: [
      "Pada akhir pengajaran dan pembelajaran, murid dapat menyatakan sekurang-kurangnya 2 kebaikan dan 2 keburukan daya geseran serta cara mengurangkan atau menambah daya geseran.",
    ],
    kriteriaKejayaan: [
      "Murid berjaya sekiranya dapat menjalankan eksperimen permukaan berbeza dengan tepat dan merekodkan pemerhatian dalam jadual.",
    ],
    temaAntaraDisiplin: ["Sains, Teknologi, Kejuruteraan dan Matematik (STEM)", "Kreativiti dan Inovasi"],
  },
  {
    id: "bi-f2-environment",
    label: "Tingkatan 2 - Bahasa Inggeris",
    kategoriInstitusi: "Sekolah Menengah",
    arasKelas: "Tingkatan 2",
    mataPelajaran: "Bahasa Inggeris",
    kategoriBidang: "Bahasa",
    bidangPembelajaran: ["READING & SPEAKING SKILLS"],
    tajukPembelajaran: ["Unit 4: Sustainable Future & Green Living"],
    standardKandungan: ["3.1 Understand a variety of texts by using a range of appropriate reading strategies"],
    standardPembelajaran: [
      "3.1.2 Understand specific details and information in simple longer texts on a range of familiar topics.",
    ],
    objektifPembelajaran: [
      "By the end of the lesson, pupils will be able to identify at least 4 key environmental facts from the passage and present 2 practical green habits in pairs.",
    ],
    kriteriaKejayaan: [
      "Pupils succeed if they can locate main ideas using skimming/scanning techniques and share group solutions clearly.",
    ],
    temaAntaraDisiplin: ["Global Sustainability", "Environmental Education"],
  },
  {
    id: "sej-t4-nasionalisme",
    label: "Tingkatan 4 - Sejarah",
    kategoriInstitusi: "Sekolah Menengah",
    arasKelas: "Tingkatan 4",
    mataPelajaran: "Sejarah",
    kategoriBidang: "Kemanusiaan",
    bidangPembelajaran: ["PEMBINAAN NEGARA"],
    tajukPembelajaran: ["Bab 2: Kebangkitan Nasionalisme"],
    standardKandungan: ["9.2 Nasionalisme di Negara Kita Sebelum Perang Dunia"],
    standardPembelajaran: [
      "9.2.3 Menghuraikan peranan akhbar, majalah dan persatuan dalam menggerakkan kesedaran kebangsaan.",
    ],
    objektifPembelajaran: [
      "Pada akhir pengajaran dan pembelajaran, murid dapat menganalisis sekurang-kurangnya 3 faktor dan peranan media cetak dalam membangkitkan semangat nasionalisme di Tanah Melayu.",
    ],
    kriteriaKejayaan: [
      "Murid berjaya sekiranya dapat membandingkan isu perjuangan dua akhbar sejarah melalui aktiviti Gallery Walk.",
    ],
    temaAntaraDisiplin: ["Patriotisme & Kewarganegaraan", "Literasi Sejarah & Sumber Primer"],
  },
];

export const ASIE_COMPETENCIES: AsieCompetency[] = [
  // Dimensi 2: Membangun - Kemahiran
  {
    id: "CRI5",
    dimension: "dimensi2",
    category: "Pemikiran kritis",
    code: "CRI5",
    description: "Mengaplikasikan penaakulan yang wajar dalam membuat keputusan",
  },
  {
    id: "CRI2",
    dimension: "dimensi2",
    category: "Pemikiran kritis",
    code: "CRI2",
    description: "Menganalisis maklumat dan menilai kesahihan bukti sebelum merumus kesimpulan",
  },
  {
    id: "COM3",
    dimension: "dimensi2",
    category: "Komunikasi",
    code: "COM3",
    description: "Menyampaikan idea secara berstruktur dan berkesan kepada pelbagai audiens",
  },
  {
    id: "COL2",
    dimension: "dimensi2",
    category: "Kolaborasi",
    code: "COL2",
    description: "Bekerjasama secara aktif dan berkongsi tanggungjawab dalam pasukan",
  },
  {
    id: "CRE4",
    dimension: "dimensi2",
    category: "Kreativiti",
    code: "CRE4",
    description: "Menjana alternatif penyelesaian baharu yang bernilai dan praktikal",
  },

  // Dimensi 3: Membentuk - Karakter
  {
    id: "RES1",
    dimension: "dimensi3",
    category: "Daya Ketahanan (Resilience)",
    code: "RES1",
    description: "Tabah mengharungi cabaran dan mencari bantuan apabila diperlukan",
  },
  {
    id: "VAL2",
    dimension: "dimensi3",
    category: "Etika & Nilai Murni",
    code: "VAL2",
    description: "Menunjukkan integriti, sikap hormat dan amanah dalam tugasan kumpulan",
  },
  {
    id: "CIT3",
    dimension: "dimensi3",
    category: "Kewarganegaraan Global",
    code: "CIT3",
    description: "Peka terhadap isu komuniti dan bertanggungjawab dalam tindakan sosial",
  },
  {
    id: "LDR1",
    dimension: "dimensi3",
    category: "Kepimpinan",
    code: "LDR1",
    description: "Mengambil inisiatif membimbing rakan sebaya ke arah matlamat bersama",
  },

  // Dimensi 4: Menerap - Pembelajaran-Meta
  {
    id: "MET5",
    dimension: "dimensi4",
    category: "Metakognisi, Metaemosi",
    code: "MET5",
    description: "Menentukan matlamat, merancang cara untuk mencapainya, dan menilai kemajuan diri",
  },
  {
    id: "MET2",
    dimension: "dimensi4",
    category: "Pembelajaran Kendiri",
    code: "MET2",
    description: "Mengenal pasti kekuatan serta jurang kefahaman diri semasa proses pembelajaran",
  },
  {
    id: "ADP3",
    dimension: "dimensi4",
    category: "Kebolehsuaian",
    code: "ADP3",
    description: "Menyesuaikan strategi penyelesaian apabila berhadapan kekangan tugasan",
  },
];

export const ABILITY_LEVELS = [
  "Murid berkeupayaan pelbagai",
  "Murid aras tinggi (Pengayaan)",
  "Murid aras sederhana",
  "Murid memerlukan bimbingan (Pemulihan)",
];

export const PAK21_STRATEGIES = [
  "Think-Pair-Share",
  "Gallery Walk",
  "Round Table",
  "Hot Seat",
  "Station Learning",
  "Role Play / Simulasi",
  "Pembelajaran Berasaskan Masalah (PBL)",
  "Peta Pemikiran i-THINK",
];

export const BBM_OPTIONS = [
  "Buku Teks & DSKP",
  "Kad Imbasan / Bahan Maujud",
  "Lembaran Kerja Berperingkat",
  "Paparan Slaid / LCD Projektor",
  "Papan Mini & Pen Marker",
  "Kuiz Interaktif Digital",
];

export const AI_INSTRUCTION_PRESETS = [
  "Bina aktiviti PdPc berpusatkan murid dengan elemen PAK-21 dan soalan KBAT",
  "Hasilkan set induksi 5 minit yang mengaitkan konsep dengan situasi kehidupan harian",
  "Sertakan aktiviti pembezaan untuk murid pemulihan, sederhana dan pengayaan",
  "Cadangkan aktiviti hands-on berkumpulan menggunakan bahan maujud di dalam kelas",
  "Ringkaskan langkah pengajaran secara bernombor yang mudah diikuti oleh guru",
];

export function createStarterRecord(): RphRecord {
  const preset = CURRICULUM_PRESETS[0];
  return {
    id: "rph-starter-1",
    updatedAt: new Date().toISOString(),
    namaRekod: "Minggu 43 — Penolakan Perpuluhan (4 Bestari)",
    kategoriInstitusi: preset.kategoriInstitusi,
    arasKelas: preset.arasKelas,
    mataPelajaran: preset.mataPelajaran,
    kategoriBidang: preset.kategoriBidang,
    sesiAkademik: "2026",
    tarikhMula: "2026-11-30",
    tarikhTamat: "2026-12-04",
    mingguDari: 43,
    mingguHingga: 43,

    pemberitahuan: [],
    bidangPembelajaran: [...preset.bidangPembelajaran],
    tajukPembelajaran: [...preset.tajukPembelajaran],
    standardKandungan: [...preset.standardKandungan],
    standardPembelajaran: [...preset.standardPembelajaran],
    objektifPembelajaran: [...preset.objektifPembelajaran],
    kriteriaKejayaan: [...preset.kriteriaKejayaan],
    temaAntaraDisiplin: [...preset.temaAntaraDisiplin],

    namaGuru: "Cikgu Ahmad Firdaus",
    namaSekolah: "Sekolah Kebangsaan Seri Mutiara",
    kelas: "4 Bestari",
    jumlahPelajar: 30,
    kehadiranPelajar: "29 / 30",
    mingguKalendar: 49,
    tarikhRph: "2026-12-01",
    masaPertamaDari: "08:10",
    masaPertamaHingga: "09:10",
    masaKeduaDari: "",
    masaKeduaHingga: "",
    masaKetigaDari: "",
    masaKetigaHingga: "",

    dimensi2Ids: ["CRI5"],
    dimensi3Ids: ["RES1"],
    dimensi4Ids: ["MET5"],
    arasKeupayaanMurid: "Murid berkeupayaan pelbagai",
    kaedahPak21: ["Think-Pair-Share", "Round Table"],
    bbm: ["Buku Teks & DSKP", "Papan Mini & Pen Marker", "Lembaran Kerja Berperingkat"],

    aktivitiRows: [
      {
        id: "act-1",
        title: "Set Induksi",
        active: true,
        minutes: 10,
        pemudahcaraan:
          "1. Guru memaparkan resit pembelian dua barangan runcit di papan putih.\n2. Murid diminta mengira baki wang secara lisan dan mengaitkan kedudukan titik perpuluhan.",
        catatan: "BBM: Paparan Slaid / Resit Contoh\nNilai: Teliti & Berjimat Cermat",
      },
      {
        id: "act-2",
        title: "Aktiviti Utama (Perkembangan PdPc)",
        active: true,
        minutes: 35,
        pemudahcaraan: "",
        catatan: "",
      },
      {
        id: "act-3",
        title: "Penutup & Rumusan",
        active: true,
        minutes: 15,
        pemudahcaraan:
          "1. Murid membuat semakan jawapan rakan sebaya (Peer Assessment) dan merumuskan peraturan menyusun titik perpuluhan.\n2. Guru mengedarkan tiket keluar (Exit Ticket) untuk menilai penguasaan individu.",
        catatan: "PBD: Pemerhatian & Tiket Keluar\nEMK: Literasi Numerasi",
      },
    ],

    bahanPenilaian:
      "Latihan bertulis 5 soalan penolakan dua perpuluhan hingga tiga tempat perpuluhan (TP3–TP5) dan semakan Papan Mini berkumpulan.",
    refleksi: "",
    tahapPenguasaanRingkasan: "TP1–TP6 (Pentaksiran Bilik Darjah)",
  };
}
