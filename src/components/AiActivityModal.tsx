import React, { useEffect, useState } from "react";
import { Check, Loader2, Sparkles, X } from "lucide-react";
import { AI_INSTRUCTION_PRESETS, ASIE_COMPETENCIES } from "../data/curriculumPresets";
import { OutputLanguage, RphRecord } from "../types/rph";

interface AiActivityModalProps {
  isOpen: boolean;
  record: RphRecord;
  rowTitle: string;
  rowMinutes: number;
  onClose: () => void;
  onCopyToSlot1: (text: string) => void;
  onCopyToSlot2: (text: string) => void;
}

export const AiActivityModal: React.FC<AiActivityModalProps> = ({
  isOpen,
  record,
  rowTitle,
  rowMinutes,
  onClose,
  onCopyToSlot1,
  onCopyToSlot2,
}) => {
  const [charLimit, setCharLimit] = useState<number>(600);
  const [instruction, setInstruction] = useState<string>("");
  const [language, setLanguage] = useState<OutputLanguage>(
    record.mataPelajaran.toLowerCase().includes("inggeris") || record.mataPelajaran.toLowerCase().includes("english")
      ? "English"
      : "Bahasa Melayu"
  );
  const [generatedText, setGeneratedText] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedTarget, setCopiedTarget] = useState<"ruang1" | "ruang2" | null>(null);

  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      setCopiedTarget(null);
    }
  }, [isOpen, rowTitle]);

  if (!isOpen) return null;

  const selectedCompetencyTexts = [...record.dimensi2Ids, ...record.dimensi3Ids, ...record.dimensi4Ids]
    .map((id) => ASIE_COMPETENCIES.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
    .map((c) => `${c.code}: ${c.description}`);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setErrorMsg(null);
    setCopiedTarget(null);
    try {
      const response = await fetch("/api/rph/generate-activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: record.mataPelajaran,
          gradeLevel: record.arasKelas,
          activityTitle: rowTitle,
          durationMinutes: rowMinutes || 20,
          charLimit,
          instruction,
          language,
          tajuk: record.tajukPembelajaran,
          standardPembelajaran: record.standardPembelajaran,
          objektif: record.objektifPembelajaran,
          competencies: selectedCompetencyTexts,
          studentAbility: record.arasKeupayaanMurid,
          targetSlot: "pemudahcaraan",
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Penjanaan AI gagal.");
      }
      setGeneratedText(data.content || "");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Ralat sambungan ke pelayan.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (slot: "ruang1" | "ruang2") => {
    if (!generatedText.trim()) return;
    if (slot === "ruang1") {
      onCopyToSlot1(generatedText.trim());
    } else {
      onCopyToSlot2(generatedText.trim());
    }
    setCopiedTarget(slot);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="ai-modal-title" className="text-lg font-semibold text-slate-900">
              Aktiviti Janaan AI
            </h2>
            <p className="text-xs italic text-slate-500">Membantu secara efektif</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Purple Accent Strip matching Screenshot 5 */}
        <div className="flex items-center justify-between bg-purple-800 px-6 py-2.5 text-white">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span>{rowTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{rowMinutes} Minit</span>
          </div>
          <span className="text-xs text-purple-100">Konteks ASIE disegerakkan automatik</span>
        </div>

        {/* Modal Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {/* Subject & Level Summary */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              <p>
                <span className="font-semibold">Mata Pelajaran:</span> {record.mataPelajaran}
              </p>
              <p>
                <span className="font-semibold">Tahap:</span> {record.arasKelas}
              </p>
            </div>
            {record.standardPembelajaran.length > 0 && (
              <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">
                <span className="font-semibold text-slate-700">Standard Pembelajaran:</span>{" "}
                {record.standardPembelajaran[0]}
              </p>
            )}
          </div>

          {/* Character Limit & Output Language */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="charLimitInput" className="block text-xs font-semibold text-slate-700">
                Limit Output to (characters)
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  id="charLimitInput"
                  type="number"
                  min={150}
                  max={3000}
                  step={50}
                  value={charLimit}
                  onChange={(e) => setCharLimit(Number(e.target.value) || 600)}
                  className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                <div className="flex items-center gap-1">
                  {[400, 600, 1000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setCharLimit(val)}
                      className={`rounded-md border px-2 py-1 text-xs tabular-nums transition-colors ${
                        charLimit === val
                          ? "border-blue-600 bg-blue-50 font-medium text-blue-700"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="aiLangSelect" className="block text-xs font-semibold text-slate-700">
                Bahasa Output
              </label>
              <select
                id="aiLangSelect"
                value={language}
                onChange={(e) => setLanguage(e.target.value as OutputLanguage)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                <option value="Bahasa Melayu">Bahasa Melayu</option>
                <option value="English">English</option>
              </select>
            </div>
          </div>

          {/* Arahan Tambahan */}
          <div>
            <label htmlFor="aiInstructionInput" className="block text-xs font-semibold text-slate-700">
              Arahan Tambahan (Opsyenal): Pilih cadangan atau tulis arahan sendiri
            </label>
            <input
              id="aiInstructionInput"
              type="text"
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleGenerate();
                }
              }}
              placeholder="Contoh: Gunakan aktiviti PAK-21 Round Table dan soalan KBAT"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {AI_INSTRUCTION_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInstruction(preset)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-left text-xs text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
              {errorMsg}
            </div>
          )}

          {/* Generated Output Preview */}
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="aiGeneratedOutput" className="text-xs font-semibold text-slate-700">
                Hasil Janaan AI (Boleh Disunting)
              </label>
              <span className="text-xs tabular-nums text-slate-500">
                {generatedText.length} / {charLimit} aksara
              </span>
            </div>
            <textarea
              id="aiGeneratedOutput"
              rows={7}
              value={generatedText}
              onChange={(e) => setGeneratedText(e.target.value)}
              placeholder="Tekan butang 'Jana' untuk menghasilkan cadangan aktiviti PdPc mengikut standard pembelajaran dan kompetensi ASIE anda..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
        </div>

        {/* Footer Buttons matching Screenshot 5 */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleGenerate}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap"
            >
              {isGenerating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              {isGenerating ? "Sedang Menjana..." : "Jana"}
            </button>

            <button
              type="button"
              disabled={!generatedText.trim()}
              onClick={() => handleCopy("ruang1")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 whitespace-nowrap"
            >
              {copiedTarget === "ruang1" && <Check className="h-3.5 w-3.5" />}
              Salin Output ke Ruang 1
            </button>

            <button
              type="button"
              disabled={!generatedText.trim()}
              onClick={() => handleCopy("ruang2")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 whitespace-nowrap"
            >
              {copiedTarget === "ruang2" && <Check className="h-3.5 w-3.5" />}
              Salin Output ke Ruang 2
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-700 whitespace-nowrap"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
