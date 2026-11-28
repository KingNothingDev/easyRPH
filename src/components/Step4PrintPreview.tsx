import React from "react";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { ASIE_COMPETENCIES } from "../data/curriculumPresets";
import { RphRecord } from "../types/rph";

interface Step4PrintPreviewProps {
  record: RphRecord;
  onBack: () => void;
}

export const Step4PrintPreview: React.FC<Step4PrintPreviewProps> = ({ record, onBack }) => {
  const activeRows = record.aktivitiRows.filter((r) => r.active);
  const totalMinutes = activeRows.reduce((sum, r) => sum + (Number(r.minutes) || 0), 0);

  const selectedDim2 = ASIE_COMPETENCIES.filter((c) => record.dimensi2Ids.includes(c.id));
  const selectedDim3 = ASIE_COMPETENCIES.filter((c) => record.dimensi3Ids.includes(c.id));
  const selectedDim4 = ASIE_COMPETENCIES.filter((c) => record.dimensi4Ids.includes(c.id));

  const handleDownloadTxt = () => {
    const lines = [
      `RANCANGAN PENGAJARAN HARIAN (MODEL ASIE)`,
      `${record.namaSekolah} | ${record.namaGuru}`,
      `====================================================`,
      `Mata Pelajaran : ${record.mataPelajaran} (${record.arasKelas} - ${record.kelas})`,
      `Tarikh         : ${record.tarikhRph} | Masa: ${record.masaPertamaDari} - ${record.masaPertamaHingga}`,
      `Minggu         : Minggu Instruksional ${record.mingguDari} (Kalendar ${record.mingguKalendar})`,
      `Kehadiran      : ${record.kehadiranPelajar || `- / ${record.jumlahPelajar}`}`,
      ``,
      `1. ANALISIS (DIMENSI 1: PENGETAHUAN)`,
      `Bidang Pembelajaran   : ${record.bidangPembelajaran.join("; ")}`,
      `Tajuk Pembelajaran    : ${record.tajukPembelajaran.join("; ")}`,
      `Standard Kandungan    : ${record.standardKandungan.join("; ")}`,
      `Standard Pembelajaran : ${record.standardPembelajaran.join("; ")}`,
      `Objektif Pembelajaran : ${record.objektifPembelajaran.join(" | ")}`,
      `Kriteria Kejayaan     : ${record.kriteriaKejayaan.join(" | ")}`,
      `Tema Antara Disiplin  : ${record.temaAntaraDisiplin.join(", ")}`,
      ``,
      `2. MENYUSUN STRATEGI`,
      `Dimensi 2 (Kemahiran) : ${selectedDim2.map((c) => `${c.code} ${c.description}`).join("; ")}`,
      `Dimensi 3 (Karakter)  : ${selectedDim3.map((c) => `${c.code} ${c.description}`).join("; ")}`,
      `Dimensi 4 (Meta)      : ${selectedDim4.map((c) => `${c.code} ${c.description}`).join("; ")}`,
      `Aras Keupayaan Murid  : ${record.arasKeupayaanMurid}`,
      `Kaedah PAK-21         : ${record.kaedahPak21.join(", ")}`,
      `BBM                   : ${record.bbm.join(", ")}`,
      ``,
      `3. MELAKSANA (AKTIVITI PDPC - JUMLAH ${totalMinutes} MINIT)`,
      ...activeRows.map(
        (r) =>
          `\n[${r.title} - ${r.minutes} Minit]\nPemudahcaraan & Pelibatan:\n${r.pemudahcaraan || "-"}\nCatatan:\n${r.catatan || "-"}`
      ),
      ``,
      `4. MENILAI & REFLEKSI`,
      `Penilaian Murid:\n${record.bahanPenilaian || "-"}`,
      `Refleksi Guru:\n${record.refleksi || "-"}`,
    ];

    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `RPH-${record.mataPelajaran}-${record.kelas || record.arasKelas}-${record.tarikhRph}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Screen Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Editor RPH
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            Muat Turun (.txt)
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
          >
            <Printer className="h-4 w-4" />
            Cetak / Simpan PDF
          </button>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <article className="print-only-container mx-auto max-w-5xl rounded-xl border border-slate-300 bg-white p-6 text-slate-900 shadow-sm sm:p-8">
        {/* Document Header */}
        <header className="flex flex-col justify-between gap-4 border-b-2 border-slate-800 pb-4 sm:flex-row sm:items-start">
          <div className="space-y-1 text-xs">
            <p className="text-sm font-bold uppercase text-slate-950">{record.namaGuru}</p>
            <p>
              <span className="font-semibold">Aras / Kelas:</span> {record.arasKelas} ({record.kelas})
            </p>
            <p className="tabular-nums">
              <span className="font-semibold">Jumlah Pelajar:</span> {record.jumlahPelajar} ·{" "}
              <span className="font-semibold">Kehadiran:</span> {record.kehadiranPelajar || "—"}
            </p>
            <p>
              <span className="font-semibold">Mata Pelajaran:</span> {record.mataPelajaran}
            </p>
            <p className="tabular-nums">
              <span className="font-semibold">Minggu Kalendar:</span> {record.mingguKalendar} ·{" "}
              <span className="font-semibold">Minggu Instruksional:</span> {record.mingguDari}
            </p>
            <p className="tabular-nums">
              <span className="font-semibold">Tarikh:</span> {record.tarikhRph} ·{" "}
              <span className="font-semibold">Masa:</span> {record.masaPertamaDari} –{" "}
              {record.masaPertamaHingga}
              {record.masaKeduaDari ? ` & ${record.masaKeduaDari}–${record.masaKeduaHingga}` : ""}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs font-bold uppercase text-slate-900">{record.namaSekolah}</p>
            <p className="mt-0.5 text-sm font-bold uppercase tracking-wide text-blue-800">
              Rancangan Pengajaran Harian
            </p>
            <p className="text-[11px] text-slate-500">Model Instruksional ASIE · Sesi {record.sesiAkademik}</p>
          </div>
        </header>

        {/* ANALISIS & MENYUSUN STRATEGI Table */}
        <table className="mt-4 w-full border-collapse border border-slate-400 text-xs">
          <thead>
            <tr>
              <th className="w-5/12 border border-slate-400 bg-blue-700 px-3 py-2 text-center font-bold text-white">
                ANALISIS (Analyze) — Pengetahuan
              </th>
              <th className="w-7/12 border border-slate-400 bg-red-700 px-3 py-2 text-center font-bold text-white">
                MENYUSUN STRATEGI (Strategize) — Kompetensi &amp; Alat Pedagogi
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-400 p-3 align-top space-y-2">
                <div>
                  <p className="font-bold text-slate-900">Bidang Pembelajaran:</p>
                  <p>{record.bidangPembelajaran.join("; ") || "—"}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Tajuk Pembelajaran:</p>
                  <p>{record.tajukPembelajaran.join("; ") || "—"}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Standard Kandungan:</p>
                  <p>{record.standardKandungan.join("; ") || "—"}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Standard Pembelajaran:</p>
                  <p>{record.standardPembelajaran.join("; ") || "—"}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Objektif Pembelajaran:</p>
                  <ul className="list-disc pl-4">
                    {record.objektifPembelajaran.map((o, i) => (
                      <li key={i}>{o}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Kriteria Kejayaan:</p>
                  <ul className="list-disc pl-4">
                    {record.kriteriaKejayaan.map((k, i) => (
                      <li key={i}>{k}</li>
                    ))}
                  </ul>
                </div>
              </td>
              <td className="border border-slate-400 p-3 align-top space-y-2.5">
                <div>
                  <p className="font-bold text-slate-900">Dimensi 2 (Membangun - Kemahiran):</p>
                  <p>{selectedDim2.map((c) => `${c.code}: ${c.description}`).join("; ") || "—"}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Dimensi 3 (Membentuk - Karakter):</p>
                  <p>{selectedDim3.map((c) => `${c.code}: ${c.description}`).join("; ") || "—"}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Dimensi 4 (Menerap - Pembelajaran-Meta):</p>
                  <p>{selectedDim4.map((c) => `${c.code}: ${c.description}`).join("; ") || "—"}</p>
                </div>
                <div className="border-t border-slate-200 pt-2">
                  <p className="font-bold text-slate-900">Aras Keupayaan Murid:</p>
                  <p>{record.arasKeupayaanMurid}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Strategi PAK-21 &amp; EMK:</p>
                  <p>
                    {[...record.kaedahPak21, ...record.temaAntaraDisiplin].join(" · ") || "—"}
                  </p>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Bahan Bantu Mengajar (BBM):</p>
                  <p>{record.bbm.join(", ") || "—"}</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* MELAKSANA Table */}
        <table className="mt-4 w-full border-collapse border border-slate-400 text-xs">
          <thead>
            <tr>
              <th
                colSpan={3}
                className="border border-slate-400 bg-emerald-700 px-3 py-2 text-center font-bold text-white"
              >
                MELAKSANA (Implement) — Aktiviti Pengajaran dan Pembelajaran (Jumlah: {totalMinutes} Minit)
              </th>
            </tr>
            <tr className="bg-slate-100 font-semibold text-slate-800">
              <th className="w-2/12 border border-slate-400 px-2.5 py-2 text-left">Adegan / Masa</th>
              <th className="w-6/12 border border-slate-400 px-2.5 py-2 text-left">
                Pemudahcaraan &amp; Pelibatan Pelajar
              </th>
              <th className="w-4/12 border border-slate-400 px-2.5 py-2 text-left">Catatan</th>
            </tr>
          </thead>
          <tbody>
            {activeRows.map((row) => (
              <tr key={row.id}>
                <td className="border border-slate-400 p-2.5 align-top font-semibold tabular-nums">
                  <p>{row.title}</p>
                  <p className="mt-0.5 text-slate-600">{row.minutes} Minit</p>
                </td>
                <td className="whitespace-pre-line border border-slate-400 p-2.5 align-top leading-relaxed">
                  {row.pemudahcaraan || "—"}
                </td>
                <td className="whitespace-pre-line border border-slate-400 p-2.5 align-top leading-relaxed">
                  {row.catatan || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* MENILAI Table */}
        <table className="mt-4 w-full border-collapse border border-slate-400 text-xs">
          <thead>
            <tr>
              <th
                colSpan={2}
                className="border border-slate-400 bg-red-600 px-3 py-2 text-center font-bold text-white"
              >
                MENILAI (Evaluate) — Penilaian &amp; Refleksi
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="w-1/2 whitespace-pre-line border border-slate-400 p-3 align-top leading-relaxed">
                <p className="mb-1 font-bold text-slate-900">Bahan Penilaian Murid (PBD):</p>
                {record.bahanPenilaian || "—"}
              </td>
              <td className="w-1/2 whitespace-pre-line border border-slate-400 p-3 align-top leading-relaxed">
                <p className="mb-1 font-bold text-slate-900">Refleksi Guru:</p>
                {record.refleksi || "—"}
              </td>
            </tr>
          </tbody>
        </table>
      </article>
    </div>
  );
};
