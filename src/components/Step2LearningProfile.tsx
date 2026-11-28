import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { KSSR_DSKP_CATALOG } from "../data/kssrDskpCatalog";
import { OutputLanguage, RphRecord } from "../types/rph";
import { DskpMatematikPicker } from "./DskpMatematikPicker";

interface Step2LearningProfileProps {
  record: RphRecord;
  onChange: (updater: (prev: RphRecord) => RphRecord) => void;
  onBack: () => void;
  onNext: () => void;
}

type ListFieldKey =
  | "pemberitahuan"
  | "bidangPembelajaran"
  | "tajukPembelajaran"
  | "standardKandungan"
  | "standardPembelajaran"
  | "objektifPembelajaran"
  | "kriteriaKejayaan"
  | "temaAntaraDisiplin";

interface ListFieldEditorProps {
  label: string;
  helper: string;
  items: string[];
  placeholder: string;
  multiline?: boolean;
  presetOptions?: string[];
  presetLabel?: string;
  onAdd: (val: string) => void;
  onUpdate: (index: number, val: string) => void;
  onRemove: (index: number) => void;
  extraAction?: React.ReactNode;
}

const ListFieldEditor: React.FC<ListFieldEditorProps> = ({
  label,
  helper,
  items,
  placeholder,
  multiline = false,
  presetOptions,
  presetLabel,
  onAdd,
  onUpdate,
  onRemove,
  extraAction,
}) => {
  const [draft, setDraft] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  const handleAdd = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setDraft("");
  };

  const commitEdit = (index: number) => {
    const trimmed = editingText.trim();
    if (trimmed) {
      onUpdate(index, trimmed);
    }
    setEditingIndex(null);
    setEditingText("");
  };

  return (
    <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-12 md:items-start md:gap-6">
      <div className="md:col-span-4">
        <span className="block text-sm font-semibold text-slate-900">{label}</span>
        <p className="mt-1 text-xs leading-relaxed text-slate-500">{helper}</p>
        {extraAction && <div className="mt-3">{extraAction}</div>}
      </div>

      <div className="space-y-3 md:col-span-8">
        {items.length > 0 && (
          <ul className="space-y-2">
            {items.map((item, idx) => (
              <li
                key={`${label}-${idx}`}
                className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800"
              >
                {editingIndex === idx ? (
                  <div className="flex w-full flex-col gap-2">
                    <textarea
                      rows={2}
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      className="w-full rounded-md border border-blue-500 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => commitEdit(idx)}
                        className="rounded-md bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700"
                      >
                        Simpan
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingIndex(null)}
                        className="rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingIndex(idx);
                        setEditingText(item);
                      }}
                      title="Klik untuk menyunting"
                      className="flex-1 text-left leading-relaxed hover:text-blue-700"
                    >
                      {item}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(idx)}
                      aria-label={`Padam ${label}`}
                      className="shrink-0 rounded-md p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}

        {presetOptions && presetOptions.length > 0 && (
          <select
            aria-label={`Pilih ${label} daripada senarai DSKP`}
            value=""
            onChange={(e) => {
              const selected = e.target.value;
              if (selected && !items.includes(selected)) {
                onAdd(selected);
              }
            }}
            className="w-full rounded-lg border border-blue-200 bg-blue-50/50 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            <option value="">
              {presetLabel || `Pilih ${label} daripada senarai DSKP (${presetOptions.length} pilihan)...`}
            </option>
            {presetOptions.map((opt) => (
              <option key={opt} value={opt} disabled={items.includes(opt)}>
                {items.includes(opt) ? `✓ ${opt}` : opt}
              </option>
            ))}
          </select>
        )}

        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          {multiline ? (
            <textarea
              rows={2}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                  e.preventDefault();
                  handleAdd();
                }
              }}
              placeholder={placeholder}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          ) : (
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAdd();
                }
              }}
              placeholder={placeholder}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          )}
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            Tambah
          </button>
        </div>
      </div>
    </div>
  );
};

export const Step2LearningProfile: React.FC<Step2LearningProfileProps> = ({
  record,
  onChange,
  onBack,
  onNext,
}) => {
  const [aiLoading, setAiLoading] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiLanguage, setAiLanguage] = useState<OutputLanguage>(
    record.mataPelajaran.toLowerCase().includes("inggeris") || record.mataPelajaran.toLowerCase().includes("english")
      ? "English"
      : "Bahasa Melayu"
  );

  const addItem = (key: ListFieldKey, value: string) => {
    onChange((prev) => ({
      ...prev,
      [key]: [...prev[key], value],
    }));
  };

  const updateItem = (key: ListFieldKey, index: number, value: string) => {
    onChange((prev) => ({
      ...prev,
      [key]: prev[key].map((item, i) => (i === index ? value : item)),
    }));
  };

  const removeItem = (key: ListFieldKey, index: number) => {
    onChange((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== index),
    }));
  };

  const activeDskp = useMemo(() => {
    if (record.selectedDskpId) {
      const byId = KSSR_DSKP_CATALOG.find((d) => d.id === record.selectedDskpId);
      if (byId) return byId;
    }
    const byMatch = KSSR_DSKP_CATALOG.find(
      (d) =>
        d.arasKelas.toLowerCase() === record.arasKelas.toLowerCase() &&
        d.mataPelajaran.toLowerCase() === record.mataPelajaran.toLowerCase()
    );
    return byMatch ?? KSSR_DSKP_CATALOG[0];
  }, [record.selectedDskpId, record.arasKelas, record.mataPelajaran]);

  const activeBidangTree = activeDskp.organisasiKandungan;

  const bidangOptions = useMemo(
    () => activeBidangTree.map((b) => b.title),
    [activeBidangTree]
  );

  const tajukOptions = useMemo(() => {
    const matchedBidang =
      record.bidangPembelajaran.length > 0
        ? activeBidangTree.filter((b) =>
            record.bidangPembelajaran.includes(b.title)
          )
        : activeBidangTree;
    const pool = matchedBidang.length > 0 ? matchedBidang : activeBidangTree;
    return pool.flatMap((b) => b.tajuk.map((t) => t.title));
  }, [activeBidangTree, record.bidangPembelajaran]);

  const standardKandunganOptions = useMemo(() => {
    const allTajuk = activeBidangTree.flatMap((b) => b.tajuk);
    const matchedTajuk =
      record.tajukPembelajaran.length > 0
        ? allTajuk.filter((t) => record.tajukPembelajaran.includes(t.title))
        : allTajuk;
    const pool = matchedTajuk.length > 0 ? matchedTajuk : allTajuk;
    return pool.flatMap((t) => t.standardKandungan.map((sk) => sk.title));
  }, [activeBidangTree, record.tajukPembelajaran]);

  const standardPembelajaranOptions = useMemo(() => {
    const allTajuk = activeBidangTree.flatMap((b) => b.tajuk);
    const allSk = allTajuk.flatMap((t) => t.standardKandungan);
    const matchedSk =
      record.standardKandungan.length > 0
        ? allSk.filter((sk) => record.standardKandungan.includes(sk.title))
        : record.tajukPembelajaran.length > 0
          ? allTajuk
              .filter((t) => record.tajukPembelajaran.includes(t.title))
              .flatMap((t) => t.standardKandungan)
          : allSk;
    const pool = matchedSk.length > 0 ? matchedSk : allSk;
    return pool.flatMap((sk) => sk.standardPembelajaran);
  }, [activeBidangTree, record.standardKandungan, record.tajukPembelajaran]);

  const handleGenerateProfile = async (
    target: "all" | "objektif" | "kriteria" | "tema"
  ) => {
    setAiLoading(target);
    setAiError(null);
    try {
      const response = await fetch("/api/rph/generate-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: record.mataPelajaran,
          gradeLevel: record.arasKelas,
          institutionCategory: record.kategoriInstitusi,
          bidang: record.bidangPembelajaran,
          tajuk: record.tajukPembelajaran,
          standardKandungan: record.standardKandungan,
          standardPembelajaran: record.standardPembelajaran,
          language: aiLanguage,
          target,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Penjanaan gagal.");
      }

      onChange((prev) => ({
        ...prev,
        objektifPembelajaran:
          (target === "all" || target === "objektif") && Array.isArray(data.objektifPembelajaran) && data.objektifPembelajaran.length > 0
            ? data.objektifPembelajaran
            : prev.objektifPembelajaran,
        kriteriaKejayaan:
          (target === "all" || target === "kriteria") && Array.isArray(data.kriteriaKejayaan) && data.kriteriaKejayaan.length > 0
            ? data.kriteriaKejayaan
            : prev.kriteriaKejayaan,
        temaAntaraDisiplin:
          (target === "all" || target === "tema") && Array.isArray(data.temaAntaraDisiplin) && data.temaAntaraDisiplin.length > 0
            ? data.temaAntaraDisiplin
            : prev.temaAntaraDisiplin,
      }));
    } catch (err) {
      setAiError(err instanceof Error ? err.message : "Ralat tidak dijangka.");
    } finally {
      setAiLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Blue Header Banner matching CIDS Screenshot 2 */}
      <div className="rounded-xl border border-blue-800/20 bg-blue-700 px-6 py-5 text-white">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-medium text-blue-100">
              Dimensi 1: Pengetahuan (Apa yang kita tahu dan faham) · Langkah 2 daripada 4
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-white">
              Profil Pembelajaran &amp; Tema Antara Disiplin
            </h1>
            <p className="mt-1 text-sm text-blue-100">
              Tentukan Standard Kandungan, Standard Pembelajaran, Objektif, Kriteria Kejayaan, dan EMK.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Bahasa Penjanaan AI"
              value={aiLanguage}
              onChange={(e) => setAiLanguage(e.target.value as OutputLanguage)}
              className="rounded-lg border border-blue-400/40 bg-blue-800/80 px-3 py-2 text-xs font-medium text-white focus:outline-none"
            >
              <option value="Bahasa Melayu">Bahasa Melayu</option>
              <option value="English">English</option>
            </select>
            <button
              type="button"
              disabled={aiLoading !== null}
              onClick={() => handleGenerateProfile("all")}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 disabled:opacity-60 whitespace-nowrap"
            >
              {aiLoading === "all" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              Jana Objektif, Kriteria &amp; EMK (AI)
            </button>
          </div>
        </div>
      </div>

      {aiError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {aiError}
        </div>
      )}

      {/* Summary Metadata Grid */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600">
            Ringkasan Rekod Instruksional
          </h2>
        </div>
        <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="p-4">
            <p className="text-xs text-slate-500">Nama Rekod</p>
            <p className="mt-1 text-sm font-medium text-slate-900">{record.namaRekod || "Belum dinamakan"}</p>
          </div>
          <div className="p-4">
            <p className="text-xs text-slate-500">Institusi &amp; Aras</p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {record.kategoriInstitusi} · {record.arasKelas}
            </p>
          </div>
          <div className="p-4">
            <p className="text-xs text-slate-500">Mata Pelajaran</p>
            <p className="mt-1 text-sm font-medium text-slate-900">
              {record.mataPelajaran} · Sesi {record.sesiAkademik}
            </p>
          </div>
          <div className="p-4">
            <p className="text-xs text-slate-500">Minggu &amp; Tarikh</p>
            <p className="mt-1 text-sm font-medium tabular-nums text-slate-900">
              Minggu {record.mingguDari}
              {record.mingguHingga !== record.mingguDari ? `–${record.mingguHingga}` : ""} · {record.tarikhMula}
            </p>
          </div>
        </div>
      </section>

      {/* DSKP Organisasi Kandungan Picker */}
      <DskpMatematikPicker
        selectedDskpId={record.selectedDskpId}
        arasKelas={record.arasKelas}
        mataPelajaran={record.mataPelajaran}
        defaultExpanded={Boolean(
          record.selectedDskpId ||
            (record.mataPelajaran.toLowerCase().includes("matematik") &&
              record.arasKelas.toLowerCase().includes("tahun 4"))
        )}
        onApplySelection={({
          bidang,
          tajuk,
          standardKandungan,
          standardPembelajaran,
          mode,
        }) => {
          onChange((prev) => {
            if (mode === "replace") {
              return {
                ...prev,
                bidangPembelajaran: [bidang],
                tajukPembelajaran: [tajuk],
                standardKandungan: [standardKandungan],
                standardPembelajaran: [...standardPembelajaran],
              };
            }
            return {
              ...prev,
              bidangPembelajaran: Array.from(
                new Set([...prev.bidangPembelajaran, bidang])
              ),
              tajukPembelajaran: Array.from(
                new Set([...prev.tajukPembelajaran, tajuk])
              ),
              standardKandungan: Array.from(
                new Set([...prev.standardKandungan, standardKandungan])
              ),
              standardPembelajaran: Array.from(
                new Set([...prev.standardPembelajaran, ...standardPembelajaran])
              ),
            };
          });
        }}
      />

      {/* Dimensi 1 Editors */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white divide-y divide-slate-200">
        <ListFieldEditor
          label="Pemberitahuan (Opsyenal)"
          helper="Catatan khas seperti cuti sekolah, ujian, atau makluman pentadbiran."
          items={record.pemberitahuan}
          placeholder="Isi makluman jika perlu dan tekan Tambah..."
          onAdd={(val) => addItem("pemberitahuan", val)}
          onUpdate={(idx, val) => updateItem("pemberitahuan", idx, val)}
          onRemove={(idx) => removeItem("pemberitahuan", idx)}
        />

        <ListFieldEditor
          label="Bidang Pembelajaran"
          helper="Pilih daripada senarai DSKP atau klik teks untuk menyunting terus."
          items={record.bidangPembelajaran}
          placeholder="Contoh: NOMBOR DAN OPERASI"
          presetOptions={bidangOptions}
          presetLabel={`Pilih Bidang Pembelajaran (${activeDskp.arasKelas} · ${activeDskp.mataPelajaran})...`}
          onAdd={(val) => addItem("bidangPembelajaran", val)}
          onUpdate={(idx, val) => updateItem("bidangPembelajaran", idx, val)}
          onRemove={(idx) => removeItem("bidangPembelajaran", idx)}
        />

        <ListFieldEditor
          label="Tajuk Pembelajaran"
          helper="Pilih Tajuk berdasarkan Bidang daripada senarai DSKP atau isi manual."
          items={record.tajukPembelajaran}
          placeholder="Contoh: 2.0 PECAHAN, PERPULUHAN DAN PERATUS"
          presetOptions={tajukOptions}
          presetLabel={`Pilih Tajuk Pembelajaran (${activeDskp.arasKelas} · ${activeDskp.mataPelajaran})...`}
          onAdd={(val) => addItem("tajukPembelajaran", val)}
          onUpdate={(idx, val) => updateItem("tajukPembelajaran", idx, val)}
          onRemove={(idx) => removeItem("tajukPembelajaran", idx)}
        />

        <ListFieldEditor
          label="Standard Kandungan"
          helper="Pilih Standard Kandungan daripada senarai DSKP subjek."
          items={record.standardKandungan}
          placeholder="Contoh: 2.2 Perpuluhan"
          presetOptions={standardKandunganOptions}
          presetLabel={`Pilih Standard Kandungan (${activeDskp.arasKelas} · ${activeDskp.mataPelajaran})...`}
          onAdd={(val) => addItem("standardKandungan", val)}
          onUpdate={(idx, val) => updateItem("standardKandungan", idx, val)}
          onRemove={(idx) => removeItem("standardKandungan", idx)}
        />

        <ListFieldEditor
          label="Standard Pembelajaran"
          helper="Pilih kod dan pernyataan Standard Pembelajaran daripada senarai DSKP."
          items={record.standardPembelajaran}
          placeholder="Contoh: 2.2.2 Menolak hingga dua perpuluhan daripada satu perpuluhan..."
          multiline
          presetOptions={standardPembelajaranOptions}
          presetLabel={`Pilih Standard Pembelajaran (${activeDskp.arasKelas} · ${activeDskp.mataPelajaran})...`}
          onAdd={(val) => addItem("standardPembelajaran", val)}
          onUpdate={(idx, val) => updateItem("standardPembelajaran", idx, val)}
          onRemove={(idx) => removeItem("standardPembelajaran", idx)}
        />

        <ListFieldEditor
          label="Objektif Pembelajaran"
          helper="1. Tulis atau jana dengan AI. 2. Klik teks untuk suntingan."
          items={record.objektifPembelajaran}
          placeholder="Pada akhir PdPc, murid dapat..."
          multiline
          onAdd={(val) => addItem("objektifPembelajaran", val)}
          onUpdate={(idx, val) => updateItem("objektifPembelajaran", idx, val)}
          onRemove={(idx) => removeItem("objektifPembelajaran", idx)}
          extraAction={
            <button
              type="button"
              disabled={aiLoading !== null}
              onClick={() => handleGenerateProfile("objektif")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 disabled:opacity-60"
            >
              {aiLoading === "objektif" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              AI Cadang Objektif
            </button>
          }
        />

        <ListFieldEditor
          label="Kriteria Kejayaan"
          helper="Bukti pencapaian murid yang boleh diperhatikan semasa PdPc."
          items={record.kriteriaKejayaan}
          placeholder="Murid berjaya sekiranya dapat..."
          multiline
          onAdd={(val) => addItem("kriteriaKejayaan", val)}
          onUpdate={(idx, val) => updateItem("kriteriaKejayaan", idx, val)}
          onRemove={(idx) => removeItem("kriteriaKejayaan", idx)}
          extraAction={
            <button
              type="button"
              disabled={aiLoading !== null}
              onClick={() => handleGenerateProfile("kriteria")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 disabled:opacity-60"
            >
              {aiLoading === "kriteria" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              AI Cadang Kriteria
            </button>
          }
        />

        <ListFieldEditor
          label="Tema Antara Disiplin - Literasi & Proses / EMK"
          helper="Tekan AI Assistant untuk mencadangkan Tema Antara Disiplin & EMK yang sepadan."
          items={record.temaAntaraDisiplin}
          placeholder="Contoh: Teknologi Maklumat dan Komunikasi (TMK)"
          onAdd={(val) => addItem("temaAntaraDisiplin", val)}
          onUpdate={(idx, val) => updateItem("temaAntaraDisiplin", idx, val)}
          onRemove={(idx) => removeItem("temaAntaraDisiplin", idx)}
          extraAction={
            <button
              type="button"
              disabled={aiLoading !== null}
              onClick={() => handleGenerateProfile("tema")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 disabled:opacity-60"
            >
              {aiLoading === "tema" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              AI Assistant
            </button>
          }
        />

        {/* Footer Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 px-5 py-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali ke Rekod Asas
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
          >
            Teruskan ke Editor RPH (ASIE)
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
