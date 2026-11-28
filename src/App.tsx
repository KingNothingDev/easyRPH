import { useEffect, useState } from "react";
import { FilePlus2, FolderOpen, Printer, Trash2 } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";
import { Step1BasicRecord } from "./components/Step1BasicRecord";
import { Step2LearningProfile } from "./components/Step2LearningProfile";
import { Step3RphEditor } from "./components/Step3RphEditor";
import { Step4PrintPreview } from "./components/Step4PrintPreview";
import { createStarterRecord, CurriculumPreset } from "./data/curriculumPresets";
import { RphRecord } from "./types/rph";

type WizardStep = 1 | 2 | 3 | 4;

const STORAGE_KEY = "asie_rph_records_v1";

function loadInitialRecords(): RphRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to starter record
  }
  return [createStarterRecord()];
}

export default function App() {
  const [records, setRecords] = useState<RphRecord[]>(loadInitialRecords);
  const [activeId, setActiveId] = useState<string>(() => loadInitialRecords()[0].id);
  const [step, setStep] = useState<WizardStep>(3);
  const [showRecordsPanel, setShowRecordsPanel] = useState(false);

  const activeRecord = records.find((r) => r.id === activeId) ?? records[0];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore quota errors
    }
  }, [records]);

  const updateActiveRecord = (updater: (prev: RphRecord) => RphRecord) => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === activeRecord.id
          ? { ...updater(rec), updatedAt: new Date().toISOString() }
          : rec
      )
    );
  };

  const handleApplyPreset = (preset: CurriculumPreset) => {
    updateActiveRecord((prev) => ({
      ...prev,
      namaRekod: `Minggu ${prev.mingguDari} — ${preset.mataPelajaran} (${preset.arasKelas})`,
      kategoriInstitusi: preset.kategoriInstitusi,
      arasKelas: preset.arasKelas,
      mataPelajaran: preset.mataPelajaran,
      kategoriBidang: preset.kategoriBidang,
      bidangPembelajaran: [...preset.bidangPembelajaran],
      tajukPembelajaran: [...preset.tajukPembelajaran],
      standardKandungan: [...preset.standardKandungan],
      standardPembelajaran: [...preset.standardPembelajaran],
      objektifPembelajaran: [...preset.objektifPembelajaran],
      kriteriaKejayaan: [...preset.kriteriaKejayaan],
      temaAntaraDisiplin: [...preset.temaAntaraDisiplin],
    }));
  };

  const handleCreateNewRecord = () => {
    const starter = createStarterRecord();
    const blank: RphRecord = {
      ...starter,
      id: `rph-${Date.now()}`,
      updatedAt: new Date().toISOString(),
      namaRekod: "Rekod RPH Baharu",
      bidangPembelajaran: [],
      tajukPembelajaran: [],
      standardKandungan: [],
      standardPembelajaran: [],
      objektifPembelajaran: [],
      kriteriaKejayaan: [],
      temaAntaraDisiplin: [],
      aktivitiRows: [
        {
          id: `act-${Date.now()}-1`,
          title: "Set Induksi",
          active: true,
          minutes: 5,
          pemudahcaraan: "",
          catatan: "",
        },
        {
          id: `act-${Date.now()}-2`,
          title: "Aktiviti Utama (Perkembangan PdPc)",
          active: true,
          minutes: 40,
          pemudahcaraan: "",
          catatan: "",
        },
        {
          id: `act-${Date.now()}-3`,
          title: "Penutup & Rumusan",
          active: true,
          minutes: 15,
          pemudahcaraan: "",
          catatan: "",
        },
      ],
      bahanPenilaian: "",
      refleksi: "",
    };
    setRecords((prev) => [blank, ...prev]);
    setActiveId(blank.id);
    setStep(1);
    setShowRecordsPanel(false);
  };

  const handleDeleteRecord = (id: string) => {
    if (records.length <= 1) return;
    const filtered = records.filter((r) => r.id !== id);
    setRecords(filtered);
    if (activeId === id) {
      setActiveId(filtered[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setStep(1)}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Perancang RPH ASIE
          </button>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Langkah Perancangan RPH"
            className="hidden items-center gap-6 text-sm font-medium md:flex"
          >
            <button
              type="button"
              onClick={() => setStep(1)}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                step === 1
                  ? "border-b-2 border-blue-600 text-blue-700"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              1. Rekod Asas
            </button>
            <button
              type="button"
              onClick={() => setStep(2)}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                step === 2
                  ? "border-b-2 border-blue-600 text-blue-700"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              2. Dimensi 1
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                step === 3
                  ? "border-b-2 border-blue-600 text-blue-700"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              3. Editor RPH
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                step === 4
                  ? "border-b-2 border-blue-600 text-blue-700"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              4. Pratonton
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setStep(4)}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" />
              Cetak RPH
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Utility Bar (Mobile steps + Saved Records toggle) */}
      <div className="no-print border-b border-slate-200 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span className="font-semibold text-slate-900">
              {activeRecord.namaRekod || "Rekod Tanpa Tajuk"}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {activeRecord.arasKelas} {activeRecord.mataPelajaran}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Minggu {activeRecord.mingguDari}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile step switcher */}
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 md:hidden">
              {([1, 2, 3, 4] as WizardStep[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStep(s)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium tabular-nums ${
                    step === s ? "bg-white text-slate-900 shadow-xs" : "text-slate-600"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowRecordsPanel((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              <FolderOpen className="h-3.5 w-3.5" />
              Rekod Tersimpan ({records.length})
            </button>

            <button
              type="button"
              onClick={handleCreateNewRecord}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-800 transition-colors hover:bg-blue-100 whitespace-nowrap"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              Rekod Baharu
            </button>
          </div>
        </div>

        {/* Collapsible Saved Records Drawer */}
        {showRecordsPanel && (
          <div className="border-t border-slate-200 bg-slate-50 px-4 py-4 sm:px-6">
            <div className="mx-auto max-w-7xl">
              <p className="mb-2.5 text-xs font-semibold text-slate-700">
                Pilih atau urus rekod RPH anda:
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {records.map((rec) => {
                  const isCurrent = rec.id === activeRecord.id;
                  return (
                    <div
                      key={rec.id}
                      className={`flex items-center justify-between gap-3 rounded-lg border p-3 ${
                        isCurrent
                          ? "border-blue-600 bg-white"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveId(rec.id);
                          setShowRecordsPanel(false);
                        }}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate text-sm font-semibold text-slate-900">
                          {rec.namaRekod || "Rekod Tanpa Tajuk"}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-slate-500 tabular-nums">
                          {rec.arasKelas} · {rec.mataPelajaran} · Minggu {rec.mingguDari}
                        </p>
                      </button>
                      {records.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteRecord(rec.id)}
                          aria-label="Padam rekod"
                          className="shrink-0 rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {step === 1 && (
          <Step1BasicRecord
            record={activeRecord}
            onChange={updateActiveRecord}
            onApplyPreset={handleApplyPreset}
            onNext={() => setStep(2)}
            onCreateBlank={handleCreateNewRecord}
          />
        )}

        {step === 2 && (
          <Step2LearningProfile
            record={activeRecord}
            onChange={updateActiveRecord}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <Step3RphEditor
            record={activeRecord}
            onChange={updateActiveRecord}
            onEditDimensi1={() => setStep(2)}
            onBack={() => setStep(2)}
            onNext={() => setStep(4)}
          />
        )}

        {step === 4 && (
          <Step4PrintPreview record={activeRecord} onBack={() => setStep(3)} />
        )}
      </main>
      <Analytics />
    </div>
  );
}
