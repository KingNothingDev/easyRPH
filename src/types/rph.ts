export type InstitutionCategory = "Sekolah Rendah" | "Sekolah Menengah";

export type OutputLanguage = "Bahasa Melayu" | "English";

export interface AsieCompetency {
  id: string;
  dimension: "dimensi2" | "dimensi3" | "dimensi4";
  category: string;
  code: string;
  description: string;
}

export interface ActivityRow {
  id: string;
  title: string;
  active: boolean;
  minutes: number;
  pemudahcaraan: string; // Ruang 1
  catatan: string; // Ruang 2
}

export interface RphRecord {
  id: string;
  updatedAt: string;
  // Step 1: Maklumat Asas Rekod (MIW)
  namaRekod: string;
  kategoriInstitusi: InstitutionCategory;
  arasKelas: string;
  mataPelajaran: string;
  kategoriBidang: string;
  selectedDskpId?: string;
  selectedDskpTitle?: string;
  selectedDskpUrl?: string;
  sesiAkademik: string;
  tarikhMula: string;
  tarikhTamat: string;
  mingguDari: number;
  mingguHingga: number;

  // Step 2: Dimensi 1 - Pengetahuan (Profil Pembelajaran)
  pemberitahuan: string[];
  bidangPembelajaran: string[];
  tajukPembelajaran: string[];
  standardKandungan: string[];
  standardPembelajaran: string[];
  objektifPembelajaran: string[];
  kriteriaKejayaan: string[];
  temaAntaraDisiplin: string[];

  // Step 3: Header RPH & ASIE (Analisis, Menyusun Strategi, Melaksana, Menilai)
  namaGuru: string;
  namaSekolah: string;
  kelas: string;
  jumlahPelajar: number;
  kehadiranPelajar: string;
  mingguKalendar: number;
  tarikhRph: string;
  masaPertamaDari: string;
  masaPertamaHingga: string;
  masaKeduaDari: string;
  masaKeduaHingga: string;
  masaKetigaDari: string;
  masaKetigaHingga: string;

  // Menyusun Strategi: Kompetensi Dimensi 2, 3, 4 & Alat Pedagogi
  dimensi2Ids: string[];
  dimensi3Ids: string[];
  dimensi4Ids: string[];
  arasKeupayaanMurid: string;
  kaedahPak21: string[];
  bbm: string[];

  // Melaksana: Aktiviti PdPc
  aktivitiRows: ActivityRow[];

  // Menilai: Penilaian & Refleksi
  bahanPenilaian: string;
  refleksi: string;
  tahapPenguasaanRingkasan: string;
}

export interface AiModalContext {
  isOpen: boolean;
  rowId: string | null;
  rowTitle: string;
  rowMinutes: number;
}
