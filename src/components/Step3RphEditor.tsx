import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  List,
  ListOrdered,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  ABILITY_LEVELS,
  ASIE_COMPETENCIES,
  BBM_OPTIONS,
  PAK21_STRATEGIES,
} from "../data/curriculumPresets";
import { ActivityRow, AiModalContext, OutputLanguage, RphRecord } from "../types/rph";
import { AiActivityModal } from "./AiActivityModal";

interface Step3RphEditorProps {
  record: RphRecord;
  onChange: (updater: (prev: RphRecord) => RphRecord) => void;
  onEditDimensi1: () => void;
  onBack: () => void;
  onNext: () => void;
}

const MINUTE_OPTIONS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60];

export const Step3RphEditor: React.FC<Step3RphEditorProps> = ({
  record,
  onChange,
  onEditDimensi1,
  onBack,
  onNext,
}) => {
  const [showExtraSlots, setShowExtraSlots] = useState(
    Boolean(record.masaKeduaDari || record.masaKetigaDari)
  );
  const [aiModal, setAiModal] = useState<AiModalContext>({
    isOpen: false,
    rowId: null,
    rowTitle: "",
    rowMinutes: 20,
  });
  const [evalLoading, setEvalLoading] = useState(false);
  const [evalError, setEvalError] = useState<string | null>(null);

  const totalActiveMinutes = record.aktivitiRows
    .filter((row) => row.active)
    .reduce((sum, row) => sum + (Number(row.minutes) || 0), 0);

  const toggleCompetency = (
    field: "dimensi2Ids" | "dimensi3Ids" | "dimensi4Ids",
    id: string
  ) => {
    onChange((prev) => {
      const exists = prev[field].includes(id);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((x) => x !== id) : [...prev[field], id],
      };
    });
  };

  const toggleArrayTag = (field: "kaedahPak21" | "bbm", value: string) => {
    onChange((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((x) => x !== value) : [...prev[field], value],
      };
    });
  };

  const updateActivityRow = (rowId: string, patch: Partial<ActivityRow>) => {
    onChange((prev) => ({
      ...prev,
      aktivitiRows: prev.aktivitiRows.map((row) =>
        row.id === rowId ? { ...row, ...patch } : row
      ),
    }));
  };

  const addActivityRow = () => {
    const nextIdx = record.aktivitiRows.length + 1;
    const newRow: ActivityRow = {
      id: `act-${Date.now()}`,
      title: `Langkah ${nextIdx}`,
      active: true,
      minutes: 15,
      pemudahcaraan: "",
      catatan: "",
    };
    onChange((prev) => ({
      ...prev,
      aktivitiRows: [...prev.aktivitiRows, newRow],
    }));
  };

  const removeActivityRow = (rowId: string) => {
    if (record.aktivitiRows.length <= 1) return;
    onChange((prev) => ({
      ...prev,
      aktivitiRows: prev.aktivitiRows.filter((row) => row.id !== rowId),
    }));
  };

  const appendPrefix = (
    rowId: string,
    field: "pemudahcaraan" | "catatan",
    prefix: string
  ) => {
    const row = record.aktivitiRows.find((r) => r.id === rowId);
    if (!row) return;
    const existing = row[field];
    const next = existing ? `${existing}\n${prefix}` : prefix;
    updateActivityRow(rowId, { [field]: next });
  };

  const handleGenerateEvaluation = async () => {
    setEvalLoading(true);
    setEvalError(null);
    const language: OutputLanguage =
      record.mataPelajaran.toLowerCase().includes("inggeris") ||
      record.mataPelajaran.toLowerCase().includes("english")
        ? "English"
        : "Bahasa Melayu";
    try {
      const response = await fetch("/api/rph/generate-evaluation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: record.mataPelajaran,
          gradeLevel: record.arasKelas,
          tajuk: record.tajukPembelajaran,
          standardPembelajaran: record.standardPembelajaran,
          objektif: record.objektifPembelajaran,
          totalStudents: record.jumlahPelajar,
          language,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Penjanaan penilaian gagal.");
      }
      onChange((prev) => ({
        ...prev,
        bahanPenilaian: data.bahanPenilaian || prev.bahanPenilaian,
        refleksi: data.refleksiTemplate || prev.refleksi,
      }));
    } catch (err) {
      setEvalError(err instanceof Error ? err.message : "Ralat sambungan.");
    } finally {
      setEvalLoading(false);
    }
  };

  const dim2List = ASIE_COMPETENCIES.filter((c) => c.dimension === "dimensi2");
  const dim3List = ASIE_COMPETENCIES.filter((c) => c.dimension === "dimensi3");
  const dim4List = ASIE_COMPETENCIES.filter((c) => c.dimension === "dimensi4");

  const selectedDim2 = dim2List.filter((c) => record.dimensi2Ids.includes(c.id));
  const selectedDim3 = dim3List.filter((c) => record.dimensi3Ids.includes(c.id));
  const selectedDim4 = dim4List.filter((c) => record.dimensi4Ids.includes(c.id));

  return (
    <div className="space-y-6">
      {/* RPH Teacher & Class Header (matching Screenshot 3) */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Rancangan Pengajaran Harian (RPH) · Model ASIE · Langkah 3 daripada 4
            </p>
            <h1 className="mt-1 text-xl font-semibold text-slate-900">
              {record.mataPelajaran} — {record.arasKelas} ({record.kelas || "Kelas"})
            </h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
              <span>Minggu Kalendar: {record.mingguKalendar}</span>
              <span aria-hidden="true">·</span>
              <span>Minggu Instruksional: {record.mingguDari}</span>
              <span aria-hidden="true">·</span>
              <span>Sesi {record.sesiAkademik}</span>
            </div>
          </div>

          <div className="text-left lg:text-right">
            <p className="text-sm font-semibold text-slate-900">
              {record.namaSekolah || "Nama Sekolah"}
            </p>
            <p className="text-xs text-slate-600">{record.namaGuru || "Nama Guru"}</p>
          </div>
        </div>

        {/* Editable Header Fields */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="namaGuru" className="block text-xs font-medium text-slate-600">
              Nama Guru
            </label>
            <input
              id="namaGuru"
              type="text"
              value={record.namaGuru}
              onChange={(e) => onChange((p) => ({ ...p, namaGuru: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="namaSekolah" className="block text-xs font-medium text-slate-600">
              Nama Sekolah
            </label>
            <input
              id="namaSekolah"
              type="text"
              value={record.namaSekolah}
              onChange={(e) => onChange((p) => ({ ...p, namaSekolah: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="kelasInput" className="block text-xs font-medium text-slate-600">
              Kelas
            </label>
            <input
              id="kelasInput"
              type="text"
              value={record.kelas}
              onChange={(e) => onChange((p) => ({ ...p, kelas: e.target.value }))}
              placeholder="cth: 4 Bestari"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="jumlahPelajar" className="block text-xs font-medium text-slate-600">
                Jumlah Pelajar
              </label>
              <input
                id="jumlahPelajar"
                type="number"
                min={1}
                max={100}
                value={record.jumlahPelajar}
                onChange={(e) =>
                  onChange((p) => ({ ...p, jumlahPelajar: Number(e.target.value) || 0 }))
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="kehadiranPelajar" className="block text-xs font-medium text-slate-600">
                Kehadiran
              </label>
              <input
                id="kehadiranPelajar"
                type="text"
                value={record.kehadiranPelajar}
                onChange={(e) => onChange((p) => ({ ...p, kehadiranPelajar: e.target.value }))}
                placeholder="29 / 30"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Date & Instructional Time Slots */}
        <div className="mt-4 flex flex-wrap items-end gap-4 border-t border-slate-100 pt-4">
          <div>
            <label htmlFor="tarikhRph" className="block text-xs font-medium text-slate-600">
              Tarikh RPH
            </label>
            <input
              id="tarikhRph"
              type="date"
              value={record.tarikhRph}
              onChange={(e) => onChange((p) => ({ ...p, tarikhRph: e.target.value }))}
              className="mt-1 rounded-lg border border-slate-300 px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <span className="block text-xs font-medium text-slate-600">
              Masa (Waktu Instruksional Pertama)
            </span>
            <div className="mt-1 flex items-center gap-2">
              <input
                type="time"
                aria-label="Masa mula pertama"
                value={record.masaPertamaDari}
                onChange={(e) => onChange((p) => ({ ...p, masaPertamaDari: e.target.value }))}
                className="rounded-lg border border-slate-300 px-2.5 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
              />
              <span className="text-xs text-slate-500">hingga</span>
              <input
                type="time"
                aria-label="Masa tamat pertama"
                value={record.masaPertamaHingga}
                onChange={(e) => onChange((p) => ({ ...p, masaPertamaHingga: e.target.value }))}
                className="rounded-lg border border-slate-300 px-2.5 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowExtraSlots((prev) => !prev)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            {showExtraSlots
              ? "Sembunyikan Waktu Kedua & Ketiga"
              : "+ Waktu Pengajaran Kedua / Ketiga (Opsyenal)"}
          </button>
        </div>

        {showExtraSlots && (
          <div className="mt-3 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-medium text-slate-600">
                Waktu Instruksional Kedua (Opsyenal)
              </span>
              <div className="mt-1 flex items-center gap-2">
                <input
                  type="time"
                  value={record.masaKeduaDari}
                  onChange={(e) => onChange((p) => ({ ...p, masaKeduaDari: e.target.value }))}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums"
                />
                <span className="text-xs text-slate-500">hingga</span>
                <input
                  type="time"
                  value={record.masaKeduaHingga}
                  onChange={(e) => onChange((p) => ({ ...p, masaKeduaHingga: e.target.value }))}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums"
                />
              </div>
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-600">
                Waktu Instruksional Ketiga (Opsyenal)
              </span>
              <div className="mt-1 flex items-center gap-2">
                <input
                  type="time"
                  value={record.masaKetigaDari}
                  onChange={(e) => onChange((p) => ({ ...p, masaKetigaDari: e.target.value }))}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums"
                />
                <span className="text-xs text-slate-500">hingga</span>
                <input
                  type="time"
                  value={record.masaKetigaHingga}
                  onChange={(e) => onChange((p) => ({ ...p, masaKetigaHingga: e.target.value }))}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm tabular-nums"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ASIE PHASE 1 & 2: ANALISIS (Blue) & MENYUSUN STRATEGI (Crimson) matching Screenshot 3 */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* ANALISIS (4 cols) */}
          <div className="border-b border-slate-200 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div className="bg-blue-700 px-4 py-2.5 text-center text-white">
              <p className="text-xs font-bold tracking-wider uppercase">ANALISIS</p>
              <p className="text-[11px] italic text-blue-100">(Analyze) · Pengetahuan</p>
            </div>
            <div className="space-y-4 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Dimensi 1: Pengetahuan
                </span>
                <button
                  type="button"
                  onClick={onEditDimensi1}
                  className="text-xs font-medium text-blue-600 hover:underline"
                >
                  Sunting Profil
                </button>
              </div>

              <div className="space-y-2.5 text-xs">
                <div>
                  <p className="font-semibold text-slate-700">Bidang Pembelajaran</p>
                  <p className="mt-0.5 text-blue-800">
                    {record.bidangPembelajaran.join(" / ") || "—"}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700">Tajuk Pembelajaran</p>
                  <p className="mt-0.5 text-blue-800">
                    {record.tajukPembelajaran.join(" / ") || "—"}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700">Standard Kandungan</p>
                  <p className="mt-0.5 text-blue-800">
                    {record.standardKandungan.join("; ") || "—"}
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700">Standard Pembelajaran</p>
                  <ul className="mt-0.5 space-y-1 text-blue-800">
                    {record.standardPembelajaran.length > 0 ? (
                      record.standardPembelajaran.map((sp, i) => <li key={i}>{sp}</li>)
                    ) : (
                      <li>—</li>
                    )}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-slate-700">Tema Antara Disiplin / EMK</p>
                  <p className="mt-0.5 text-slate-700">
                    {record.temaAntaraDisiplin.join(" · ") || "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* MENYUSUN STRATEGI (8 cols) */}
          <div className="lg:col-span-8">
            <div className="bg-red-700 px-4 py-2.5 text-center text-white">
              <p className="text-xs font-bold tracking-wider uppercase">MENYUSUN STRATEGI</p>
              <p className="text-[11px] italic text-red-100">
                (Strategize) · Kompetensi &amp; Alat Pedagogi
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-12 md:divide-x md:divide-y-0">
              {/* Kompetensi Dimensi 2, 3, 4 (7 cols) */}
              <div className="space-y-4 p-4 md:col-span-7">
                <div>
                  <h3 className="text-xs font-semibold text-slate-900">
                    Dimensi 2: Membangun - Kemahiran
                  </h3>
                  <p className="text-[11px] italic text-slate-500">
                    Bagaimana murid menggunakan apa yang diketahui
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {dim2List.map((comp) => {
                      const active = record.dimensi2Ids.includes(comp.id);
                      return (
                        <label
                          key={comp.id}
                          className={`flex cursor-pointer items-start gap-2 rounded-lg border px-2.5 py-2 text-xs transition-colors ${
                            active
                              ? "border-blue-500 bg-blue-50 text-slate-900"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleCompetency("dimensi2Ids", comp.id)}
                            className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>
                            <span className="font-semibold text-blue-800">{comp.code}:</span>{" "}
                            {comp.description}{" "}
                            <span className="text-slate-500">({comp.category})</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-900">
                    Dimensi 3: Membentuk - Karakter
                  </h3>
                  <div className="mt-2 space-y-1.5">
                    {dim3List.map((comp) => {
                      const active = record.dimensi3Ids.includes(comp.id);
                      return (
                        <label
                          key={comp.id}
                          className={`flex cursor-pointer items-start gap-2 rounded-lg border px-2.5 py-2 text-xs transition-colors ${
                            active
                              ? "border-blue-500 bg-blue-50 text-slate-900"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleCompetency("dimensi3Ids", comp.id)}
                            className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>
                            <span className="font-semibold text-blue-800">{comp.code}:</span>{" "}
                            {comp.description}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-slate-900">
                    Dimensi 4: Menerap - Pembelajaran-Meta
                  </h3>
                  <div className="mt-2 space-y-1.5">
                    {dim4List.map((comp) => {
                      const active = record.dimensi4Ids.includes(comp.id);
                      return (
                        <label
                          key={comp.id}
                          className={`flex cursor-pointer items-start gap-2 rounded-lg border px-2.5 py-2 text-xs transition-colors ${
                            active
                              ? "border-blue-500 bg-blue-50 text-slate-900"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleCompetency("dimensi4Ids", comp.id)}
                            className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>
                            <span className="font-semibold text-blue-800">{comp.code}:</span>{" "}
                            {comp.description}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Alat Pedagogi (5 cols) */}
              <div className="space-y-4 p-4 md:col-span-5">
                <div>
                  <label htmlFor="arasKeupayaan" className="block text-xs font-semibold text-slate-900">
                    Aras Keupayaan Murid
                  </label>
                  <select
                    id="arasKeupayaan"
                    value={record.arasKeupayaanMurid}
                    onChange={(e) =>
                      onChange((p) => ({ ...p, arasKeupayaanMurid: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    {ABILITY_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-900">
                    Kaedah &amp; Aktiviti PAK-21
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {PAK21_STRATEGIES.map((item) => {
                      const active = record.kaedahPak21.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleArrayTag("kaedahPak21", item)}
                          className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                            active
                              ? "border-red-600 bg-red-50 font-medium text-red-800"
                              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-900">
                    Bahan Bantu Mengajar (BBM)
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {BBM_OPTIONS.map((item) => {
                      const active = record.bbm.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleArrayTag("bbm", item)}
                          className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                            active
                              ? "border-red-600 bg-red-50 font-medium text-red-800"
                              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ASIE PHASE 3: MELAKSANA (Emerald) matching Screenshot 4 */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-emerald-700 px-5 py-3 text-white">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase">
              MELAKSANA (Implement) · Strategi Perancangan Instruksional (RPH)
            </p>
            <p className="text-xs text-emerald-100">
              Aktiviti Pengajaran dan Pembelajaran — Klik &ldquo;AI Assistant&rdquo; pada mana-mana fasa untuk menjana aktiviti PdPc
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-800/80 px-3 py-1.5 text-xs font-semibold tabular-nums text-white">
              <Clock className="h-3.5 w-3.5" />
              Jumlah Masa: {totalActiveMinutes} Minit
            </span>
            <button
              type="button"
              onClick={addActivityRow}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-50 whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah Fasa
            </button>
          </div>
        </div>

        {/* Activity Table with combined Item Perancangan RPH Ini column */}
        <div className="overflow-x-auto">
          <table className="block w-full border-collapse lg:table lg:table-fixed">
            <thead className="hidden border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 lg:table-header-group">
              <tr>
                <th className="w-[17%] border-r border-slate-200 px-3 py-2.5 text-center">
                  Adegan Pengajaran
                </th>
                <th className="w-[33%] border-r border-slate-200 px-4 py-2.5 text-left">
                  Pemudahcaraan &amp; Pelibatan Pelajar (Ruang 1)
                </th>
                <th className="w-[25%] border-r border-slate-200 px-4 py-2.5 text-left">
                  Item Perancangan RPH Ini
                </th>
                <th className="w-[25%] px-4 py-2.5 text-left">Catatan (Ruang 2)</th>
              </tr>
            </thead>
            <tbody className="block divide-y divide-slate-200 lg:table-row-group">
              {record.aktivitiRows.map((row, idx) => (
                <tr key={row.id} className="block lg:table-row">
                  {/* Adegan Pengajaran + AI Assistant Button */}
                  <td className="block border-b border-slate-200 bg-slate-50/70 p-3.5 align-top lg:table-cell lg:border-r">
                    <div className="flex h-full flex-col justify-between gap-3">
                      <div className="space-y-2.5">
                        <input
                          type="text"
                          aria-label="Nama Fasa Aktiviti"
                          value={row.title}
                          onChange={(e) =>
                            updateActivityRow(row.id, { title: e.target.value })
                          }
                          className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-blue-600 focus:outline-none"
                        />

                        <div className="flex items-center justify-between gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-700">
                            <input
                              type="checkbox"
                              checked={row.active}
                              onChange={(e) =>
                                updateActivityRow(row.id, { active: e.target.checked })
                              }
                              className="rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                            />
                            Aktiviti
                          </label>

                          <div className="flex items-center gap-1">
                            <select
                              aria-label="Tempoh Minit"
                              value={row.minutes}
                              onChange={(e) =>
                                updateActivityRow(row.id, {
                                  minutes: Number(e.target.value),
                                })
                              }
                              className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none"
                            >
                              {MINUTE_OPTIONS.map((m) => (
                                <option key={m} value={m}>
                                  {m}
                                </option>
                              ))}
                            </select>
                            <span className="text-xs text-slate-500">Minit</span>
                          </div>
                        </div>

                        {/* Yellow AI Assistant Button matching Screenshot 4 */}
                        <button
                          type="button"
                          onClick={() =>
                            setAiModal({
                              isOpen: true,
                              rowId: row.id,
                              rowTitle: row.title,
                              rowMinutes: row.minutes,
                            })
                          }
                          className="flex w-full flex-col items-center justify-center gap-1 rounded-lg border border-amber-400 bg-amber-400 px-3 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300"
                        >
                          <Sparkles className="h-4 w-4" />
                          <span>AI Assistant</span>
                        </button>
                      </div>

                      {record.aktivitiRows.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeActivityRow(row.id)}
                          className="inline-flex items-center justify-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3 w-3" />
                          Buang Fasa
                        </button>
                      )}
                    </div>
                  </td>

                  {/* Ruang 1: Pemudahcaraan & Pelibatan Pelajar */}
                  <td className="block border-b border-slate-200 p-3.5 align-top lg:table-cell lg:border-r">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700 lg:hidden">
                        Pemudahcaraan &amp; Pelibatan Pelajar (Ruang 1)
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => appendPrefix(row.id, "pemudahcaraan", "• ")}
                          title="Tambah butiran"
                          className="rounded border border-slate-200 p-1 text-slate-600 hover:bg-slate-100"
                        >
                          <List className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => appendPrefix(row.id, "pemudahcaraan", "1. ")}
                          title="Tambah senarai bernombor"
                          className="rounded border border-slate-200 p-1 text-slate-600 hover:bg-slate-100"
                        >
                          <ListOrdered className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={7}
                      value={row.pemudahcaraan}
                      onChange={(e) =>
                        updateActivityRow(row.id, { pemudahcaraan: e.target.value })
                      }
                      placeholder="Tulis aktiviti pemudahcaraan guru & pelibatan murid, atau gunakan AI Assistant di sebelah kiri..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </td>

                  {/* Combined Middle Column: Item Perancangan RPH Ini */}
                  {idx === 0 && (
                    <td
                      rowSpan={record.aktivitiRows.length}
                      className="block border-b border-slate-200 bg-slate-50/40 p-4 text-xs align-top lg:table-cell lg:border-r"
                    >
                      <p className="mb-2 text-xs font-semibold text-slate-800 lg:hidden">
                        Item Perancangan RPH Ini
                      </p>
                      <div className="space-y-3">
                        <div>
                          <p className="font-semibold text-slate-800">Objektif Pembelajaran</p>
                          <ul className="mt-1 space-y-1 text-slate-600 leading-relaxed">
                            {record.objektifPembelajaran.length > 0 ? (
                              record.objektifPembelajaran.map((obj, oIdx) => (
                                <li key={oIdx}>{obj}</li>
                              ))
                            ) : (
                              <li className="italic text-slate-400">
                                Belum ditetapkan dalam Dimensi 1
                              </li>
                            )}
                          </ul>
                        </div>

                        {record.kriteriaKejayaan.length > 0 && (
                          <div className="border-t border-slate-200 pt-2.5">
                            <p className="font-semibold text-slate-800">Kriteria Kejayaan</p>
                            <ul className="mt-1 space-y-1 text-slate-600 leading-relaxed">
                              {record.kriteriaKejayaan.map((kk, kIdx) => (
                                <li key={kIdx}>{kk}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="space-y-2.5 border-t border-slate-200 pt-2.5">
                          <div>
                            <p className="font-semibold text-slate-800">
                              Dimensi 2: Membangun - Kemahiran
                            </p>
                            <p className="mt-0.5 text-blue-800 leading-relaxed">
                              {selectedDim2.length > 0
                                ? selectedDim2
                                    .map((c) => `${c.code}: ${c.description}`)
                                    .join("; ")
                                : "Belum dipilih"}
                            </p>
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">
                              Dimensi 3: Membentuk - Karakter
                            </p>
                            <p className="mt-0.5 text-blue-800 leading-relaxed">
                              {selectedDim3.length > 0
                                ? selectedDim3
                                    .map((c) => `${c.code}: ${c.description}`)
                                    .join("; ")
                                : "Belum dipilih"}
                            </p>
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">
                              Dimensi 4: Menerap - Pembelajaran-Meta
                            </p>
                            <p className="mt-0.5 text-blue-800 leading-relaxed">
                              {selectedDim4.length > 0
                                ? selectedDim4
                                    .map((c) => `${c.code}: ${c.description}`)
                                    .join("; ")
                                : "Belum dipilih"}
                            </p>
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">
                              Aras Keupayaan Murid
                            </p>
                            <p className="mt-0.5 text-blue-800">{record.arasKeupayaanMurid}</p>
                          </div>
                        </div>
                      </div>
                    </td>
                  )}

                  {/* Ruang 2: Catatan */}
                  <td className="block border-b border-slate-200 p-3.5 align-top lg:table-cell">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700 lg:hidden">
                        Catatan (Ruang 2)
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => appendPrefix(row.id, "catatan", "BBM: ")}
                          className="rounded border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-100"
                        >
                          + BBM
                        </button>
                        <button
                          type="button"
                          onClick={() => appendPrefix(row.id, "catatan", "KBAT: ")}
                          className="rounded border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-100"
                        >
                          + KBAT
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={7}
                      value={row.catatan}
                      onChange={(e) =>
                        updateActivityRow(row.id, { catatan: e.target.value })
                      }
                      placeholder="BBM, Nilai Murni, EMK, pembezaan atau catatan guru..."
                      className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ASIE PHASE 4: MENILAI (Red/Amber Header matching Screenshot 4) */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-red-600 px-5 py-3 text-white">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase">
              MENILAI (Evaluate) · Penilaian &amp; Refleksi
            </p>
            <p className="text-xs text-red-100">
              Bahan Penilaian Murid (PBD), Tahap Penguasaan dan Refleksi Pengajaran
            </p>
          </div>
          <button
            type="button"
            disabled={evalLoading}
            onClick={handleGenerateEvaluation}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 disabled:opacity-60 whitespace-nowrap"
          >
            {evalLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {evalLoading ? "Menjana Penilaian..." : "AI Cadang Penilaian & Refleksi"}
          </button>
        </div>

        <div className="space-y-4 p-5">
          {evalError && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800">
              {evalError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div>
              <label htmlFor="bahanPenilaian" className="block text-sm font-semibold text-slate-900">
                Bahan Penilaian Murid (PBD / Pentaksiran Formatif)
              </label>
              <p className="mt-0.5 text-xs text-slate-500">
                Instrumen pentaksiran, soalan semakan, atau indikator Tahap Penguasaan (TP1–TP6).
              </p>
              <textarea
                id="bahanPenilaian"
                rows={5}
                value={record.bahanPenilaian}
                onChange={(e) => onChange((p) => ({ ...p, bahanPenilaian: e.target.value }))}
                placeholder="Nyatakan kaedah penilaian murid seperti latihan bertulis, soal jawab lisan, pemerhatian atau kuiz..."
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            <div>
              <label htmlFor="refleksiGuru" className="block text-sm font-semibold text-slate-900">
                Refleksi Guru
              </label>
              <p className="mt-0.5 text-xs text-slate-500">
                Bilangan murid menguasai objektif serta tindakan susulan pemulihan atau pengayaan.
              </p>
              <textarea
                id="refleksiGuru"
                rows={5}
                value={record.refleksi}
                onChange={(e) => onChange((p) => ({ ...p, refleksi: e.target.value }))}
                placeholder={`Contoh: __ / ${record.jumlahPelajar} murid berjaya mencapai objektif pembelajaran dan diberikan latihan pengayaan...`}
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>
        </div>

        {/* Step Navigation Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Dimensi 1
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
          >
            Pratonton &amp; Cetak RPH
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* AI Assistant Modal (Screenshot 5) */}
      <AiActivityModal
        isOpen={aiModal.isOpen}
        record={record}
        rowTitle={aiModal.rowTitle}
        rowMinutes={aiModal.rowMinutes}
        onClose={() => setAiModal((prev) => ({ ...prev, isOpen: false }))}
        onCopyToSlot1={(text) => {
          if (!aiModal.rowId) return;
          updateActivityRow(aiModal.rowId, { pemudahcaraan: text });
        }}
        onCopyToSlot2={(text) => {
          if (!aiModal.rowId) return;
          updateActivityRow(aiModal.rowId, { catatan: text });
        }}
      />
    </div>
  );
};
