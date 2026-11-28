import React, { useEffect, useMemo, useState } from "react";
import { BookMarked, Check, ChevronDown, ChevronUp, ExternalLink, Plus, Search } from "lucide-react";
import { KSSR_DSKP_CATALOG, KssrDskpDocument } from "../data/kssrDskpCatalog";

interface DskpSelectionPayload {
  bidang: string;
  tajuk: string;
  standardKandungan: string;
  standardPembelajaran: string[];
  mode: "replace" | "append";
}

interface DskpMatematikPickerProps {
  selectedDskpId?: string;
  arasKelas: string;
  mataPelajaran: string;
  defaultExpanded?: boolean;
  onApplySelection: (payload: DskpSelectionPayload) => void;
}

interface FlatSearchItem {
  bidangId: string;
  bidangTitle: string;
  tajukCode: string;
  tajukTitle: string;
  skCode: string;
  skTitle: string;
  sp: string;
}

export const DskpMatematikPicker: React.FC<DskpMatematikPickerProps> = ({
  selectedDskpId,
  arasKelas,
  mataPelajaran,
  defaultExpanded = true,
  onApplySelection,
}) => {
  const activeDskp: KssrDskpDocument = useMemo(() => {
    if (selectedDskpId) {
      const byId = KSSR_DSKP_CATALOG.find((d) => d.id === selectedDskpId);
      if (byId) return byId;
    }
    const byMatch = KSSR_DSKP_CATALOG.find(
      (d) =>
        d.arasKelas.toLowerCase() === arasKelas.toLowerCase() &&
        d.mataPelajaran.toLowerCase() === mataPelajaran.toLowerCase()
    );
    return byMatch ?? KSSR_DSKP_CATALOG[0];
  }, [selectedDskpId, arasKelas, mataPelajaran]);

  const bidangTree = activeDskp.organisasiKandungan;

  const [expanded, setExpanded] = useState(defaultExpanded);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBidangId, setSelectedBidangId] = useState<string>(bidangTree[0].id);
  const [selectedTajukCode, setSelectedTajukCode] = useState<string>(
    bidangTree[0].tajuk[0].code
  );
  const [selectedSkCode, setSelectedSkCode] = useState<string>(
    bidangTree[0].tajuk[0].standardKandungan[0].code
  );
  const [checkedSps, setCheckedSps] = useState<string[]>(
    bidangTree[0].tajuk[0].standardKandungan[0].standardPembelajaran.slice(0, 1)
  );
  const [appliedBanner, setAppliedBanner] = useState<string | null>(null);

  useEffect(() => {
    const firstB = bidangTree[0];
    const firstT = firstB.tajuk[0];
    const firstSk = firstT.standardKandungan[0];
    setSelectedBidangId(firstB.id);
    setSelectedTajukCode(firstT.code);
    setSelectedSkCode(firstSk.code);
    setCheckedSps(firstSk.standardPembelajaran.slice(0, 1));
    setSearchQuery("");
  }, [activeDskp.id, bidangTree]);

  const activeBidang =
    bidangTree.find((b) => b.id === selectedBidangId) ?? bidangTree[0];

  const activeTajuk =
    activeBidang.tajuk.find((t) => t.code === selectedTajukCode) ?? activeBidang.tajuk[0];

  const activeSk =
    activeTajuk.standardKandungan.find((sk) => sk.code === selectedSkCode) ??
    activeTajuk.standardKandungan[0];

  const flatSearchItems = useMemo<FlatSearchItem[]>(() => {
    const out: FlatSearchItem[] = [];
    for (const b of bidangTree) {
      for (const t of b.tajuk) {
        for (const sk of t.standardKandungan) {
          for (const sp of sk.standardPembelajaran) {
            out.push({
              bidangId: b.id,
              bidangTitle: b.title,
              tajukCode: t.code,
              tajukTitle: t.title,
              skCode: sk.code,
              skTitle: sk.title,
              sp,
            });
          }
        }
      }
    }
    return out;
  }, [bidangTree]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return flatSearchItems
      .filter(
        (item) =>
          item.sp.toLowerCase().includes(q) ||
          item.skTitle.toLowerCase().includes(q) ||
          item.tajukTitle.toLowerCase().includes(q) ||
          item.bidangTitle.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [flatSearchItems, searchQuery]);

  const handleSelectBidang = (bidangId: string) => {
    const b = bidangTree.find((x) => x.id === bidangId);
    if (!b) return;
    const firstTajuk = b.tajuk[0];
    const firstSk = firstTajuk.standardKandungan[0];
    setSelectedBidangId(b.id);
    setSelectedTajukCode(firstTajuk.code);
    setSelectedSkCode(firstSk.code);
    setCheckedSps(firstSk.standardPembelajaran.slice(0, 1));
  };

  const handleSelectTajuk = (tajukCode: string) => {
    const t = activeBidang.tajuk.find((x) => x.code === tajukCode);
    if (!t) return;
    const firstSk = t.standardKandungan[0];
    setSelectedTajukCode(t.code);
    setSelectedSkCode(firstSk.code);
    setCheckedSps(firstSk.standardPembelajaran.slice(0, 1));
  };

  const handleSelectSk = (skCode: string) => {
    const sk = activeTajuk.standardKandungan.find((x) => x.code === skCode);
    if (!sk) return;
    setSelectedSkCode(sk.code);
    setCheckedSps(sk.standardPembelajaran.slice(0, 1));
  };

  const toggleSp = (sp: string) => {
    setCheckedSps((prev) =>
      prev.includes(sp) ? prev.filter((item) => item !== sp) : [...prev, sp]
    );
  };

  const handleApply = (mode: "replace" | "append") => {
    const chosenSps =
      checkedSps.length > 0 ? checkedSps : activeSk.standardPembelajaran.slice(0, 1);
    onApplySelection({
      bidang: activeBidang.title,
      tajuk: activeTajuk.title,
      standardKandungan: activeSk.title,
      standardPembelajaran: chosenSps,
      mode,
    });
    setAppliedBanner(
      `${activeSk.title} (${chosenSps.length} Standard Pembelajaran) berjaya dimasukkan ke profil Dimensi 1.`
    );
    setTimeout(() => setAppliedBanner(null), 4000);
  };

  const handlePickSearchItem = (item: FlatSearchItem) => {
    setSelectedBidangId(item.bidangId);
    setSelectedTajukCode(item.tajukCode);
    setSelectedSkCode(item.skCode);
    setCheckedSps([item.sp]);
    setSearchQuery("");
    onApplySelection({
      bidang: item.bidangTitle,
      tajuk: item.tajukTitle,
      standardKandungan: item.skTitle,
      standardPembelajaran: [item.sp],
      mode: "replace",
    });
    setAppliedBanner(`${item.skTitle} dimasukkan terus ke profil Dimensi 1.`);
    setTimeout(() => setAppliedBanner(null), 4000);
  };

  return (
    <section className="overflow-hidden rounded-xl border border-blue-200 bg-white">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 bg-blue-50/70 px-5 py-3.5 text-left transition-colors hover:bg-blue-50"
      >
        <div className="flex items-start gap-3">
          <BookMarked className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Pemilih DSKP Organisasi Kandungan — {activeDskp.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-600">
              Pilih Bidang Pembelajaran, Tajuk, Standard Kandungan dan Standard Pembelajaran daripada dokumen DSKP yang dipilih.
            </p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-slate-600" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-600" />
        )}
      </button>

      {expanded && (
        <div className="space-y-4 border-t border-blue-100 p-5">
          {/* Quick Search */}
          <div className="relative">
            <label htmlFor="dskpSearch" className="block text-xs font-semibold text-slate-700">
              Carian Pantas Standard DSKP (kod atau kata kunci)
            </label>
            <div className="relative mt-1.5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="dskpSearch"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kod atau tajuk standard pembelajaran..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>

            {searchResults.length > 0 && (
              <ul className="mt-2 divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                {searchResults.map((item, idx) => (
                  <li key={`${item.skCode}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => handlePickSearchItem(item)}
                      className="flex w-full flex-col gap-0.5 px-3.5 py-2.5 text-left transition-colors hover:bg-blue-50"
                    >
                      <span className="text-[11px] font-medium text-blue-700">
                        {item.bidangTitle} · {item.tajukTitle} · {item.skTitle}
                      </span>
                      <span className="text-xs text-slate-900">{item.sp}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* 3-Column Cascading Dropdowns */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div>
              <label htmlFor="dskpBidang" className="block text-xs font-semibold text-slate-700">
                1. Bidang Pembelajaran
              </label>
              <select
                id="dskpBidang"
                value={activeBidang.id}
                onChange={(e) => handleSelectBidang(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                {bidangTree.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dskpTajuk" className="block text-xs font-semibold text-slate-700">
                2. Tajuk Pembelajaran
              </label>
              <select
                id="dskpTajuk"
                value={activeTajuk.code}
                onChange={(e) => handleSelectTajuk(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                {activeBidang.tajuk.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dskpSk" className="block text-xs font-semibold text-slate-700">
                3. Standard Kandungan
              </label>
              <select
                id="dskpSk"
                value={activeSk.code}
                onChange={(e) => handleSelectSk(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                {activeTajuk.standardKandungan.map((sk) => (
                  <option key={sk.code} value={sk.code}>
                    {sk.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Standard Pembelajaran Checklist */}
          <div>
            <span className="block text-xs font-semibold text-slate-700">
              4. Pilih Standard Pembelajaran (boleh pilih satu atau lebih)
            </span>
            <div className="mt-2 space-y-1.5">
              {activeSk.standardPembelajaran.map((sp) => {
                const isChecked = checkedSps.includes(sp);
                return (
                  <label
                    key={sp}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
                      isChecked
                        ? "border-blue-500 bg-blue-50/70 text-slate-900"
                        : "border-slate-200 bg-slate-50/50 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleSp(sp)}
                      className="mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="leading-relaxed">{sp}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {appliedBanner && (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800">
              <Check className="h-4 w-4 shrink-0" />
              <span>{appliedBanner}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
            <a
              href={activeDskp.bpkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-700 hover:underline"
            >
              Sumber rasmi BPK KPM ({activeDskp.title})
              <ExternalLink className="h-3 w-3" />
            </a>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleApply("append")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                Tambah ke Profil
              </button>
              <button
                type="button"
                onClick={() => handleApply("replace")}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
              >
                <Check className="h-3.5 w-3.5" />
                Ganti &amp; Isi Profil Dimensi 1
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
