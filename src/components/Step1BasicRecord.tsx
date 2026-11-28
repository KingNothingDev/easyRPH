import React, { useMemo, useState } from "react";
import { ArrowRight, BookMarked, BookOpen, Calendar, Check, ExternalLink, RotateCcw, Search } from "lucide-react";
import { CURRICULUM_PRESETS, CurriculumPreset } from "../data/curriculumPresets";
import { KSSR_DSKP_CATALOG, KssrDskpDocument } from "../data/kssrDskpCatalog";
import { InstitutionCategory, RphRecord } from "../types/rph";

interface Step1BasicRecordProps {
  record: RphRecord;
  onChange: (updater: (prev: RphRecord) => RphRecord) => void;
  onApplyPreset: (preset: CurriculumPreset) => void;
  onNext: () => void;
  onCreateBlank: () => void;
}

const GRADE_SUBJECT_OPTIONS = [
  "Tahun 1 - Bahasa Melayu",
  "Tahun 1 - Bahasa Inggeris",
  "Tahun 1 - Matematik",
  "Tahun 1 - Sains",
  "Tahun 1 - Pendidikan Jasmani dan Pendidikan Kesihatan",
  "Tahun 1 - Pendidikan Islam",
  "Tahun 1 - Pendidikan Moral",
  "Tahun 1 - Pendidikan Kesenian",
  "Tahun 1 - Bahasa Arab",
  "Tahun 2 - Bahasa Melayu",
  "Tahun 2 - Bahasa Inggeris",
  "Tahun 2 - Matematik",
  "Tahun 2 - Sains",
  "Tahun 2 - Pendidikan Jasmani dan Pendidikan Kesihatan",
  "Tahun 2 - Pendidikan Islam",
  "Tahun 2 - Pendidikan Moral",
  "Tahun 2 - Pendidikan Kesenian",
  "Tahun 2 - Bahasa Arab",
  "Tahun 3 - Bahasa Melayu",
  "Tahun 3 - Bahasa Inggeris",
  "Tahun 3 - Matematik",
  "Tahun 3 - Sains",
  "Tahun 3 - Pendidikan Jasmani dan Pendidikan Kesihatan",
  "Tahun 3 - Pendidikan Islam",
  "Tahun 3 - Pendidikan Moral",
  "Tahun 3 - Pendidikan Kesenian",
  "Tahun 3 - Bahasa Arab",
  "Tahun 4 - Matematik",
  "Tahun 4 - Bahasa Melayu",
  "Tahun 4 - Bahasa Inggeris",
  "Tahun 4 - Sains",
  "Tahun 4 - Pendidikan Jasmani dan Pendidikan Kesihatan",
  "Tahun 4 - Sejarah",
  "Tahun 4 - Reka Bentuk dan Teknologi",
  "Tahun 4 - Pendidikan Islam",
  "Tahun 4 - Pendidikan Moral",
  "Tahun 4 - Pendidikan Seni Visual",
  "Tahun 4 - Pendidikan Muzik",
  "Tahun 4 - Bahasa Arab",
  "Tahun 5 - Bahasa Melayu",
  "Tahun 5 - Bahasa Inggeris",
  "Tahun 5 - Matematik",
  "Tahun 5 - Sains",
  "Tahun 5 - Pendidikan Jasmani dan Pendidikan Kesihatan",
  "Tahun 5 - Sejarah",
  "Tahun 5 - Reka Bentuk dan Teknologi",
  "Tahun 5 - Pendidikan Islam",
  "Tahun 5 - Pendidikan Moral",
  "Tahun 5 - Pendidikan Seni Visual",
  "Tahun 5 - Pendidikan Muzik",
  "Tahun 5 - Bahasa Arab",
  "Tahun 6 - Bahasa Melayu",
  "Tahun 6 - Bahasa Inggeris",
  "Tahun 6 - Matematik",
  "Tahun 6 - Sains",
  "Tahun 6 - Pendidikan Jasmani dan Pendidikan Kesihatan",
  "Tahun 6 - Sejarah",
  "Tahun 6 - Reka Bentuk dan Teknologi",
  "Tahun 6 - Pendidikan Islam",
  "Tahun 6 - Pendidikan Moral",
  "Tahun 6 - Pendidikan Seni Visual",
  "Tahun 6 - Pendidikan Muzik",
  "Tahun 6 - Bahasa Arab",
  "Tingkatan 1 - Sains",
  "Tingkatan 2 - Bahasa Inggeris",
  "Tingkatan 3 - Matematik",
  "Tingkatan 4 - Sejarah",
  "Tingkatan 5 - Fizik",
];

export const Step1BasicRecord: React.FC<Step1BasicRecordProps> = ({
  record,
  onChange,
  onApplyPreset,
  onNext,
  onCreateBlank,
}) => {
  const combinedCombo = `${record.arasKelas} - ${record.mataPelajaran}`;
  const weeks = Array.from({ length: 43 }, (_, idx) => idx + 1);
  const [showDskpList, setShowDskpList] = useState(false);
  const [showAllDskp, setShowAllDskp] = useState(false);
  const [dskpQuery, setDskpQuery] = useState("");

  const relevantDskpList = useMemo(() => {
    const q = dskpQuery.trim().toLowerCase();
    const subjLower = record.mataPelajaran.trim().toLowerCase();
    const arasLower = record.arasKelas.trim().toLowerCase();

    return KSSR_DSKP_CATALOG.filter((doc) => {
      if (q) {
        const matchesQuery =
          doc.title.toLowerCase().includes(q) ||
          doc.arasKelas.toLowerCase().includes(q) ||
          doc.mataPelajaran.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      if (showAllDskp) return true;
      const matchAras = arasLower ? doc.arasKelas.toLowerCase().includes(arasLower) : true;
      const matchSubj = subjLower ? doc.mataPelajaran.toLowerCase().includes(subjLower) : true;
      return matchAras && matchSubj;
    });
  }, [dskpQuery, record.arasKelas, record.mataPelajaran, showAllDskp]);

  const handleSelectDskp = (doc: KssrDskpDocument, proceedNext: boolean) => {
    const firstBidang = doc.organisasiKandungan[0];
    const firstTajuk = firstBidang?.tajuk[0];
    const firstSk = firstTajuk?.standardKandungan[0];
    const firstSp = firstSk?.standardPembelajaran[0];

    onChange((prev) => ({
      ...prev,
      kategoriInstitusi: "Sekolah Rendah",
      arasKelas: doc.arasKelas,
      mataPelajaran: doc.mataPelajaran,
      kategoriBidang: doc.kategoriBidang,
      selectedDskpId: doc.id,
      selectedDskpTitle: doc.title,
      selectedDskpUrl: doc.bpkUrl,
      bidangPembelajaran:
        prev.mataPelajaran === doc.mataPelajaran &&
        prev.arasKelas === doc.arasKelas &&
        prev.bidangPembelajaran.length > 0
          ? prev.bidangPembelajaran
          : firstBidang
            ? [firstBidang.title]
            : prev.bidangPembelajaran,
      tajukPembelajaran:
        prev.mataPelajaran === doc.mataPelajaran &&
        prev.arasKelas === doc.arasKelas &&
        prev.tajukPembelajaran.length > 0
          ? prev.tajukPembelajaran
          : firstTajuk
            ? [firstTajuk.title]
            : prev.tajukPembelajaran,
      standardKandungan:
        prev.mataPelajaran === doc.mataPelajaran &&
        prev.arasKelas === doc.arasKelas &&
        prev.standardKandungan.length > 0
          ? prev.standardKandungan
          : firstSk
            ? [firstSk.title]
            : prev.standardKandungan,
      standardPembelajaran:
        prev.mataPelajaran === doc.mataPelajaran &&
        prev.arasKelas === doc.arasKelas &&
        prev.standardPembelajaran.length > 0
          ? prev.standardPembelajaran
          : firstSp
            ? [firstSp]
            : prev.standardPembelajaran,
    }));

    setShowDskpList(false);
    if (proceedNext) {
      onNext();
    }
  };

  const handleComboSelect = (value: string) => {
    const [aras, ...rest] = value.split(" - ");
    const subj = rest.join(" - ");
    const isSecondary = aras.toLowerCase().includes("tingkatan");
    const kategoriInstitusi: InstitutionCategory = isSecondary ? "Sekolah Menengah" : "Sekolah Rendah";

    onChange((prev) => ({
      ...prev,
      arasKelas: aras.trim(),
      mataPelajaran: subj.trim(),
      kategoriInstitusi,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Phase Banner */}
      <div className="rounded-xl border border-blue-800/20 bg-blue-700 px-6 py-5 text-white">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-blue-100">
              Aliran Prosedur Perancangan Instruksional · Langkah 1 daripada 4
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-white">
              Maklumat Asas Rekod Instruksional (MIW)
            </h1>
            <p className="mt-1 text-sm text-blue-100">
              Lengkapkan maklumat kelas, subjek, sesi akademik dan minggu instruksional sebelum membina profil pembelajaran.
            </p>
          </div>
          <button
            type="button"
            onClick={onCreateBlank}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-blue-400/40 bg-blue-800/60 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Rekod Kosong Baharu
          </button>
        </div>
      </div>

      {/* Quick DSKP Preset Bar */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Templat Pantas Sukatan DSKP</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Pilih contoh sukatan KSSR/KSSM untuk mengisi Bidang, Tajuk dan Standard Pembelajaran secara automatik.
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {CURRICULUM_PRESETS.map((preset) => {
            const isSelected =
              record.arasKelas === preset.arasKelas &&
              record.mataPelajaran === preset.mataPelajaran &&
              record.tajukPembelajaran[0] === preset.tajukPembelajaran[0];
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  isSelected
                    ? "border-blue-600 bg-blue-50 text-blue-800"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                {preset.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Form Table (matching CIDS Step 1 layout cleanly) */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="divide-y divide-slate-200">
          {/* Nama Rekod */}
          <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12 md:items-start md:gap-6">
            <div className="md:col-span-4">
              <label htmlFor="namaRekod" className="block text-sm font-semibold text-slate-900">
                Nama Rekod
              </label>
              <p className="mt-1 text-xs text-slate-500">
                Pengenalan rekod mingguan atau tajuk pengajaran utama anda.
              </p>
            </div>
            <div className="md:col-span-8">
              <input
                id="namaRekod"
                type="text"
                value={record.namaRekod}
                onChange={(e) => onChange((prev) => ({ ...prev, namaRekod: e.target.value }))}
                placeholder="Contoh: Minggu 43 — Penolakan Perpuluhan (4 Bestari)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>

          {/* Aras Kelas & Mata Pelajaran */}
          <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12 md:items-start md:gap-6">
            <div className="md:col-span-4">
              <label htmlFor="arasSubjekPreset" className="block text-sm font-semibold text-slate-900">
                Aras Kelas &amp; Mata Pelajaran
              </label>
              <p className="mt-1 text-xs text-slate-500">
                Pilih daripada senarai jadual waktu atau sunting aras dan subjek secara manual di sebelah kanan.
              </p>
            </div>
            <div className="space-y-3 md:col-span-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <select
                  id="arasSubjekPreset"
                  value={GRADE_SUBJECT_OPTIONS.includes(combinedCombo) ? combinedCombo : ""}
                  onChange={(e) => {
                    if (e.target.value) handleComboSelect(e.target.value);
                  }}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  <option value="">Pilih Aras &amp; Mata Pelajaran (atau isi manual di bawah)</option>
                  {GRADE_SUBJECT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setShowDskpList((prev) => !prev)}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                >
                  <BookMarked className="h-4 w-4" />
                  Pilih DSKP
                </button>
              </div>

              {record.selectedDskpTitle && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs text-blue-900">
                  <span>
                    <span className="font-semibold">DSKP Dipilih:</span> {record.selectedDskpTitle}
                  </span>
                  {record.selectedDskpUrl && (
                    <a
                      href={record.selectedDskpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-blue-700 hover:underline whitespace-nowrap"
                    >
                      Rujukan BPK KPM
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}

              {showDskpList && (
                <div className="space-y-3 rounded-xl border border-blue-200 bg-slate-50 p-4">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        Senarai DSKP KSSR (BPK KPM · bpk.moe.gov.my/kurikulum/kssr)
                      </p>
                      <p className="text-[11px] text-slate-600 tabular-nums">
                        {showAllDskp
                          ? `Memaparkan semua ${relevantDskpList.length} DSKP`
                          : `Ditapis mengikut input: ${record.arasKelas || "Semua aras"} · ${record.mataPelajaran || "Semua subjek"} (${relevantDskpList.length} DSKP)`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAllDskp((prev) => !prev)}
                        className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                      >
                        {showAllDskp ? "Tapis Mengikut Input" : "Papar Semua DSKP"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowDskpList(false)}
                        className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>

                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={dskpQuery}
                      onChange={(e) => setDskpQuery(e.target.value)}
                      placeholder="Cari DSKP mengikut tahun atau mata pelajaran (cth: Tahun 4, Matematik, Sains)..."
                      className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                    />
                  </div>

                  {relevantDskpList.length === 0 ? (
                    <div className="rounded-lg border border-slate-200 bg-white p-4 text-center">
                      <p className="text-xs text-slate-600">
                        Tiada DSKP dalam senarai yang sepadan dengan input &ldquo;{record.arasKelas || "Semua"}&rdquo; dan &ldquo;{record.mataPelajaran || "Semua"}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setShowAllDskp(true);
                          setDskpQuery("");
                        }}
                        className="mt-2 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        Papar Semua DSKP
                      </button>
                    </div>
                  ) : (
                    <ul className="max-h-72 divide-y divide-slate-200 overflow-y-auto rounded-lg border border-slate-200 bg-white">
                      {relevantDskpList.map((doc) => {
                        const isCurrent = record.selectedDskpId === doc.id;
                        const isExactMatch =
                          doc.arasKelas.toLowerCase() === record.arasKelas.toLowerCase() &&
                          doc.mataPelajaran.toLowerCase() === record.mataPelajaran.toLowerCase();
                        return (
                          <li
                            key={doc.id}
                            className={`flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between ${
                              isCurrent ? "bg-blue-50/70" : ""
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-slate-900">
                                {doc.title}
                              </p>
                              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                                <span>{doc.arasKelas}</span>
                                <span aria-hidden="true">·</span>
                                <span>{doc.mataPelajaran}</span>
                                <span aria-hidden="true">·</span>
                                <span>{doc.organisasiKandungan.length} Bidang</span>
                                {isExactMatch && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-medium text-emerald-700">
                                      Padanan tepat
                                    </span>
                                  </>
                                )}
                                <span aria-hidden="true">·</span>
                                <a
                                  href={doc.bpkUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                                >
                                  Sumber BPK
                                  <ExternalLink className="h-2.5 w-2.5" />
                                </a>
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleSelectDskp(doc, false)}
                                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
                              >
                                {isCurrent && <Check className="h-3.5 w-3.5 text-blue-600" />}
                                Pilih
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSelectDskp(doc, true)}
                                className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                              >
                                Pilih &amp; Ke Dimensi 1
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label htmlFor="kategoriInstitusi" className="block text-xs font-medium text-slate-600">
                    Kategori Institusi
                  </label>
                  <select
                    id="kategoriInstitusi"
                    value={record.kategoriInstitusi}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        kategoriInstitusi: e.target.value as InstitutionCategory,
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    <option value="Sekolah Rendah">Sekolah Rendah</option>
                    <option value="Sekolah Menengah">Sekolah Menengah</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="arasKelas" className="block text-xs font-medium text-slate-600">
                    Aras Kelas
                  </label>
                  <input
                    id="arasKelas"
                    type="text"
                    value={record.arasKelas}
                    onChange={(e) => {
                      setShowAllDskp(false);
                      onChange((prev) => ({ ...prev, arasKelas: e.target.value }));
                    }}
                    placeholder="cth: Tahun 4"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
                <div>
                  <label htmlFor="mataPelajaran" className="block text-xs font-medium text-slate-600">
                    Mata Pelajaran
                  </label>
                  <input
                    id="mataPelajaran"
                    type="text"
                    value={record.mataPelajaran}
                    onChange={(e) => {
                      setShowAllDskp(false);
                      onChange((prev) => ({ ...prev, mataPelajaran: e.target.value }));
                    }}
                    placeholder="cth: Matematik"
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sesi Persekolahan / Akademik */}
          <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12 md:items-center md:gap-6">
            <div className="md:col-span-4">
              <label htmlFor="sesiAkademik" className="block text-sm font-semibold text-slate-900">
                Sesi Persekolahan / Akademik
              </label>
            </div>
            <div className="md:col-span-8">
              <input
                id="sesiAkademik"
                type="text"
                value={record.sesiAkademik}
                onChange={(e) => onChange((prev) => ({ ...prev, sesiAkademik: e.target.value }))}
                className="w-40 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>

          {/* Tarikh Perancangan Instruksional (Mingguan) */}
          <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12 md:items-start md:gap-6">
            <div className="md:col-span-4">
              <span className="block text-sm font-semibold text-slate-900">
                Tarikh Perancangan Instruksional (Mingguan)
              </span>
              <p className="mt-1 text-xs text-slate-500">
                Tetapkan tempoh minggu pengajaran (lazimnya Isnin hingga Jumaat).
              </p>
            </div>
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label htmlFor="tarikhMula" className="text-xs font-medium text-slate-600">
                    Dari
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="tarikhMula"
                      type="date"
                      value={record.tarikhMula}
                      onChange={(e) => onChange((prev) => ({ ...prev, tarikhMula: e.target.value }))}
                      className="rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="tarikhTamat" className="text-xs font-medium text-slate-600">
                    Hingga
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      id="tarikhTamat"
                      type="date"
                      value={record.tarikhTamat}
                      onChange={(e) => onChange((prev) => ({ ...prev, tarikhTamat: e.target.value }))}
                      className="rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Minggu Instruksional */}
          <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12 md:items-start md:gap-6">
            <div className="md:col-span-4">
              <span className="block text-sm font-semibold text-slate-900">Minggu Instruksional</span>
              <p className="mt-1 text-xs text-slate-500">
                Kekalkan nombor minggu yang sama jika perancangan hanya untuk 1 minggu.
              </p>
            </div>
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <label htmlFor="mingguDari" className="text-xs font-medium text-slate-600">
                    Dari
                  </label>
                  <select
                    id="mingguDari"
                    value={record.mingguDari}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      onChange((prev) => ({
                        ...prev,
                        mingguDari: val,
                        mingguHingga: prev.mingguHingga < val ? val : prev.mingguHingga,
                      }));
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    {weeks.map((w) => (
                      <option key={w} value={w}>
                        Minggu {w}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="mingguHingga" className="text-xs font-medium text-slate-600">
                    Hingga
                  </label>
                  <select
                    id="mingguHingga"
                    value={record.mingguHingga}
                    onChange={(e) =>
                      onChange((prev) => ({
                        ...prev,
                        mingguHingga: Number(e.target.value),
                      }))
                    }
                    className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                  >
                    {weeks.map((w) => (
                      <option key={w} value={w}>
                        Minggu {w}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-4">
          <p className="text-xs text-slate-500">
            Semua perubahan disimpan secara automatik dalam pelayar anda.
          </p>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
          >
            Simpan &amp; Teruskan ke Dimensi 1
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
