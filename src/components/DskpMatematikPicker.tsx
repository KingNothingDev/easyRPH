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

const ALL_KEY = "__ALL__";

interface FlattenedSkEntry {
  bidangId: string;
  bidangTitle: string;
  tajukKey: string;
  tajukCode: string;
  tajukTitle: string;
  skKey: string;
  skCode: string;
  skTitle: string;
  standardPembelajaran: string[];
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

  const allSkEntries = useMemo<FlattenedSkEntry[]>(() => {
    const list: FlattenedSkEntry[] = [];
    for (const b of bidangTree) {
      for (const t of b.tajuk) {
        const tajukKey = `${b.id}::${t.code}`;
        for (const sk of t.standardKandungan) {
          list.push({
            bidangId: b.id,
            bidangTitle: b.title,
            tajukKey,
            tajukCode: t.code,
            tajukTitle: t.title,
            skKey: `${tajukKey}::${sk.code}`,
            skCode: sk.code,
            skTitle: sk.title,
            standardPembelajaran: sk.standardPembelajaran,
          });
        }
      }
    }
    return list;
  }, [bidangTree]);

  const firstEntry = allSkEntries[0];

  const [expanded, setExpanded] = useState(defaultExpanded);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBidangId, setSelectedBidangId] = useState<string>(ALL_KEY);
  const [selectedTajukKey, setSelectedTajukKey] = useState<string>(ALL_KEY);
  const [selectedSkKey, setSelectedSkKey] = useState<string>(firstEntry?.skKey ?? "");
  const [checkedSps, setCheckedSps] = useState<string[]>(
    firstEntry ? firstEntry.standardPembelajaran.slice(0, 1) : []
  );
  const [appliedBanner, setAppliedBanner] = useState<string | null>(null);

  useEffect(() => {
    const initial = allSkEntries[0];
    setSelectedBidangId(ALL_KEY);
    setSelectedTajukKey(ALL_KEY);
    setSelectedSkKey(initial?.skKey ?? "");
    setCheckedSps(initial ? initial.standardPembelajaran.slice(0, 1) : []);
    setSearchQuery("");
  }, [activeDskp.id, allSkEntries]);

  const visibleBidangList = useMemo(
    () =>
      selectedBidangId === ALL_KEY
        ? bidangTree
        : bidangTree.filter((b) => b.id === selectedBidangId),
    [bidangTree, selectedBidangId]
  );

  const visibleTajukCount = useMemo(
    () => visibleBidangList.reduce((acc, b) => acc + b.tajuk.length, 0),
    [visibleBidangList]
  );

  const visibleSkGroups = useMemo(() => {
    const groups: Array<{
      groupKey: string;
      groupLabel: string;
      bidangId: string;
      tajukKey: string;
      items: FlattenedSkEntry[];
    }> = [];

    for (const b of visibleBidangList) {
      for (const t of b.tajuk) {
        const tKey = `${b.id}::${t.code}`;
        if (selectedTajukKey !== ALL_KEY && tKey !== selectedTajukKey) {
          continue;
        }
        const items = allSkEntries.filter((e) => e.tajukKey === tKey);
        if (items.length > 0) {
          groups.push({
            groupKey: tKey,
            groupLabel: `${b.title} › ${t.title}`,
            bidangId: b.id,
            tajukKey: tKey,
            items,
          });
        }
      }
    }
    return groups;
  }, [visibleBidangList, selectedTajukKey, allSkEntries]);

  const visibleSkItems = useMemo(
    () => visibleSkGroups.flatMap((g) => g.items),
    [visibleSkGroups]
  );

  const resolvedSk = useMemo(() => {
    return (
      visibleSkItems.find((e) => e.skKey === selectedSkKey) ??
      visibleSkItems[0] ??
      firstEntry
    );
  }, [visibleSkItems, selectedSkKey, firstEntry]);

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
    setSelectedBidangId(bidangId);
    setSelectedTajukKey(ALL_KEY);
    const nextSk =
      bidangId === ALL_KEY
        ? allSkEntries[0]
        : allSkEntries.find((e) => e.bidangId === bidangId);
    if (nextSk) {
      setSelectedSkKey(nextSk.skKey);
      setCheckedSps(nextSk.standardPembelajaran.slice(0, 1));
    }
  };

  const handleSelectTajuk = (tajukKey: string) => {
    setSelectedTajukKey(tajukKey);
    const nextSk =
      tajukKey === ALL_KEY
        ? (selectedBidangId === ALL_KEY
            ? allSkEntries[0]
            : allSkEntries.find((e) => e.bidangId === selectedBidangId)) ?? allSkEntries[0]
        : allSkEntries.find((e) => e.tajukKey === tajukKey);
    if (nextSk) {
      setSelectedSkKey(nextSk.skKey);
      setCheckedSps(nextSk.standardPembelajaran.slice(0, 1));
    }
  };

  const handleSelectSk = (skKey: string) => {
    const entry = allSkEntries.find((e) => e.skKey === skKey);
    if (!entry) return;
    setSelectedSkKey(entry.skKey);
    setCheckedSps(entry.standardPembelajaran.slice(0, 1));
  };

  const toggleSp = (sp: string) => {
    setCheckedSps((prev) =>
      prev.includes(sp) ? prev.filter((item) => item !== sp) : [...prev, sp]
    );
  };

  const handleApply = (mode: "replace" | "append") => {
    if (!resolvedSk) return;
    const chosenSps =
      checkedSps.length > 0 ? checkedSps : resolvedSk.standardPembelajaran.slice(0, 1);
    onApplySelection({
      bidang: resolvedSk.bidangTitle,
      tajuk: resolvedSk.tajukTitle,
      standardKandungan: resolvedSk.skTitle,
      standardPembelajaran: chosenSps,
      mode,
    });
    setAppliedBanner(
      `${resolvedSk.skTitle} (${chosenSps.length} Standard Pembelajaran) berjaya dimasukkan ke profil Dimensi 1.`
    );
    setTimeout(() => setAppliedBanner(null), 4000);
  };

  const handlePickSearchItem = (item: FlatSearchItem) => {
    const tKey = `${item.bidangId}::${item.tajukCode}`;
    const skKey = `${tKey}::${item.skCode}`;
    setSelectedBidangId(item.bidangId);
    setSelectedTajukKey(tKey);
    setSelectedSkKey(skKey);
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
              Senarai penuh Bidang Pembelajaran, Tajuk, Standard Kandungan dan Standard Pembelajaran daripada dokumen DSKP yang dipilih.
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

          {/* 3-Column Full-List & Cascading Dropdowns */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <div>
              <label htmlFor="dskpBidang" className="block text-xs font-semibold text-slate-700">
                1. Bidang Pembelajaran ({bidangTree.length})
              </label>
              <select
                id="dskpBidang"
                value={selectedBidangId}
                onChange={(e) => handleSelectBidang(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                <option value={ALL_KEY}>
                  Semua Bidang Pembelajaran ({bidangTree.length} bidang)
                </option>
                {bidangTree.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title} ({b.tajuk.length} tajuk)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dskpTajuk" className="block text-xs font-semibold text-slate-700">
                2. Tajuk Pembelajaran ({visibleTajukCount})
              </label>
              <select
                id="dskpTajuk"
                value={selectedTajukKey}
                onChange={(e) => handleSelectTajuk(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                <option value={ALL_KEY}>
                  Semua Tajuk Pembelajaran ({visibleTajukCount} tajuk)
                </option>
                {selectedBidangId === ALL_KEY
                  ? visibleBidangList.map((b) => (
                      <optgroup key={b.id} label={b.title}>
                        {b.tajuk.map((t) => (
                          <option key={`${b.id}::${t.code}`} value={`${b.id}::${t.code}`}>
                            {t.title} ({t.standardKandungan.length} SK)
                          </option>
                        ))}
                      </optgroup>
                    ))
                  : visibleBidangList.flatMap((b) =>
                      b.tajuk.map((t) => (
                        <option key={`${b.id}::${t.code}`} value={`${b.id}::${t.code}`}>
                          {t.title} ({t.standardKandungan.length} SK)
                        </option>
                      ))
                    )}
              </select>
            </div>

            <div>
              <label htmlFor="dskpSk" className="block text-xs font-semibold text-slate-700">
                3. Standard Kandungan ({visibleSkItems.length})
              </label>
              <select
                id="dskpSk"
                value={resolvedSk?.skKey ?? ""}
                onChange={(e) => handleSelectSk(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                {visibleSkGroups.length > 1
                  ? visibleSkGroups.map((group) => (
                      <optgroup key={group.groupKey} label={group.groupLabel}>
                        {group.items.map((sk) => (
                          <option key={sk.skKey} value={sk.skKey}>
                            {sk.skTitle}
                          </option>
                        ))}
                      </optgroup>
                    ))
                  : visibleSkItems.map((sk) => (
                      <option key={sk.skKey} value={sk.skKey}>
                        {sk.skTitle}
                      </option>
                    ))}
              </select>
            </div>
          </div>

          {resolvedSk && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
              <span className="font-semibold text-slate-900">Item Dipilih:</span>{" "}
              <span className="font-medium text-blue-800">{resolvedSk.bidangTitle}</span>
              {" › "}
              <span className="font-medium text-slate-900">{resolvedSk.tajukTitle}</span>
              {" › "}
              <span>{resolvedSk.skTitle}</span>
            </div>
          )}

          {/* Standard Pembelajaran Checklist */}
          <div>
            <span className="block text-xs font-semibold text-slate-700">
              4. Pilih Standard Pembelajaran ({resolvedSk?.standardPembelajaran.length ?? 0} item — boleh pilih satu atau lebih)
            </span>
            <div className="mt-2 space-y-1.5">
              {(resolvedSk?.standardPembelajaran ?? []).map((sp) => {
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
