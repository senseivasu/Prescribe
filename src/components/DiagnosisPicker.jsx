import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, HelpCircle, Plus, SlidersHorizontal, X } from 'lucide-react';
import {
  DIAGNOSTIC_SYSTEMS,
  getCatalogForSystem,
  getChaptersForSystem,
  resolveDiagnosisCode,
  searchDiagnoses,
} from '../data/diagnosticCatalog.js';
import { formatDiagnosesString, getEffectiveDiagnoses } from '../utils/rxUtils.js';

export function DiagnosisPicker({
  rx,
  onChange,
  diagnosticSystem = 'dsm5tr',
  printDiagnosisCodes = true,
}) {
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [editingUid, setEditingUid] = useState(null);
  const blurRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (blurRef.current) clearTimeout(blurRef.current);
    };
  }, []);

  const diagnoses = useMemo(() => getEffectiveDiagnoses(rx), [rx]);
  const systemMeta = useMemo(
    () => DIAGNOSTIC_SYSTEMS.find((s) => s.id === diagnosticSystem) ?? DIAGNOSTIC_SYSTEMS[0],
    [diagnosticSystem]
  );
  const chapters = useMemo(() => getChaptersForSystem(diagnosticSystem), [diagnosticSystem]);
  const catalogById = useMemo(() => {
    const map = new Map();
    for (const item of getCatalogForSystem(diagnosticSystem)) {
      map.set(item.id, item);
    }
    return map;
  }, [diagnosticSystem]);

  const { queryMode, cleanQuery, items: matches } = useMemo(
    () => searchDiagnoses(diagnosticSystem, query, chapterFilter),
    [diagnosticSystem, query, chapterFilter]
  );

  const commitDiagnoses = (nextList) => {
    onChange({
      ...rx,
      diagnoses: nextList,
      diagnosis: formatDiagnosesString(nextList, { includeCodes: printDiagnosisCodes }),
    });
  };

  const addCatalogDiagnosis = (item, forceQuery = false) => {
    const isProvisional = forceQuery || queryMode;
    const alreadyExists = diagnoses.some(
      (d) => d.catalogId === item.id && Boolean(d.provisional) === isProvisional
    );
    if (!alreadyExists) {
      const nextItem = {
        uid: crypto.randomUUID(),
        catalogId: item.id,
        system: item.system,
        code: item.code,
        name: item.name,
        specifiers: [],
        provisional: isProvisional,
        custom: false,
      };
      const nextList = [...diagnoses, nextItem];
      commitDiagnoses(nextList);
      if (item.specifierGroups?.length) {
        setEditingUid(nextItem.uid);
      }
    }
    setQuery('');
    setOpen(false);
    setActiveIndex(0);
  };

  const addCustomDiagnosis = (rawName, forceQuery = false) => {
    const trimmed = String(rawName ?? '').trim();
    const startsWithQ = trimmed.startsWith('?');
    const cleanName = (startsWithQ ? trimmed.slice(1) : trimmed).trim();
    if (!cleanName) return;

    const nextItem = {
      uid: crypto.randomUUID(),
      catalogId: null,
      system: 'custom',
      code: '',
      name: cleanName,
      specifiers: [],
      provisional: forceQuery || queryMode || startsWithQ,
      custom: true,
    };
    commitDiagnoses([...diagnoses, nextItem]);
    setQuery('');
    setOpen(false);
    setActiveIndex(0);
  };

  const removeDiagnosis = (uid) => {
    const nextList = diagnoses.filter((d) => d.uid !== uid);
    commitDiagnoses(nextList);
    if (editingUid === uid) setEditingUid(null);
  };

  const toggleProvisional = (uid) => {
    const nextList = diagnoses.map((d) =>
      d.uid === uid ? { ...d, provisional: !d.provisional } : d
    );
    commitDiagnoses(nextList);
  };

  const allProvisional = diagnoses.length > 0 && diagnoses.every((d) => d.provisional);

  const toggleAllProvisional = () => {
    const target = !allProvisional;
    const nextList = diagnoses.map((d) => ({ ...d, provisional: target }));
    commitDiagnoses(nextList);
  };

  const toggleSpecifier = (uid, group, optionLabel) => {
    const nextList = diagnoses.map((d) => {
      if (d.uid !== uid) return d;
      const current = Array.isArray(d.specifiers) ? d.specifiers : [];
      let nextSpecs;
      if (group.multi) {
        nextSpecs = current.includes(optionLabel)
          ? current.filter((s) => s !== optionLabel)
          : [...current, optionLabel];
      } else {
        const groupLabels = new Set(group.options.map((o) => o.label));
        const withoutGroup = current.filter((s) => !groupLabels.has(s));
        nextSpecs = current.includes(optionLabel)
          ? withoutGroup
          : [...withoutGroup, optionLabel];
      }
      const catalogItem = d.catalogId ? catalogById.get(d.catalogId) : null;
      const nextCode = catalogItem ? resolveDiagnosisCode(catalogItem, nextSpecs) : d.code;
      return {
        ...d,
        specifiers: nextSpecs,
        code: nextCode,
      };
    });
    commitDiagnoses(nextList);
  };

  const editingItem = diagnoses.find((d) => d.uid === editingUid) ?? null;
  const editingCatalogItem =
    editingItem?.catalogId ? catalogById.get(editingItem.catalogId) ?? null : null;

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setOpen(true);
      return;
    }
    if (!open) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, Math.max(0, matches.length - 1)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (matches[activeIndex]) {
        addCatalogDiagnosis(matches[activeIndex]);
      } else if (cleanQuery) {
        addCustomDiagnosis(cleanQuery);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <label className="zen-pill inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wide">
            Diagnosis
          </label>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
            {systemMeta.shortLabel}
          </span>
        </div>
        {diagnoses.length >= 2 && (
          <button
            type="button"
            onClick={toggleAllProvisional}
            title={
              allProvisional
                ? 'Clear ? from all comorbid diagnoses'
                : 'Mark all comorbid diagnoses as uncertain (?)'
            }
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold transition ${
              allProvisional
                ? 'border-amber-400 bg-amber-100 text-amber-950 hover:bg-amber-200/80'
                : 'border-amber-200 bg-amber-50/80 text-amber-800 hover:bg-amber-100'
            }`}
          >
            <HelpCircle className="h-3 w-3" />
            {allProvisional ? 'Clear all ?' : 'Mark all ?'}
          </button>
        )}
      </div>

      {/* Selected Diagnosis Chips */}
      {diagnoses.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {diagnoses.map((d) => {
            const isEditing = editingUid === d.uid;
            return (
              <div
                key={d.uid}
                className={`inline-flex max-w-full items-center gap-1 rounded-lg border px-2 py-1 text-xs transition ${
                  isEditing
                    ? 'border-sky-400 bg-sky-50/90 text-slate-900 shadow-xs'
                    : d.provisional
                      ? 'border-amber-300/90 bg-amber-50/80 text-amber-950'
                      : 'border-slate-200/90 bg-white/90 text-slate-800'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setEditingUid(isEditing ? null : d.uid)}
                  title="Click to edit Specifiers"
                  className="flex min-w-0 items-center gap-1 text-left"
                >
                  {printDiagnosisCodes && d.code && (
                    <span className="shrink-0 font-mono text-[10px] font-bold text-slate-500">
                      {d.code}
                    </span>
                  )}
                  <span className="truncate font-semibold">{d.name}</span>
                  {d.specifiers?.length > 0 && (
                    <span className="truncate text-[10px] text-slate-500">
                      ({d.specifiers.join(', ')})
                    </span>
                  )}
                  <SlidersHorizontal className="ml-0.5 h-3 w-3 shrink-0 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleProvisional(d.uid)}
                  aria-label={
                    d.provisional
                      ? `Clear uncertain (?) on ${d.name}`
                      : `Mark ${d.name} as uncertain (?)`
                  }
                  title={
                    d.provisional
                      ? 'Uncertain / query (?) — click to clear'
                      : 'Mark as uncertain / query (?)'
                  }
                  className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold transition ${
                    d.provisional
                      ? 'bg-amber-300/90 text-amber-950 hover:bg-amber-300'
                      : 'bg-slate-100 text-slate-500 hover:bg-amber-100 hover:text-amber-900'
                  }`}
                >
                  ?
                </button>
                <button
                  type="button"
                  onClick={() => removeDiagnosis(d.uid)}
                  aria-label={`Remove ${d.name}`}
                  className="ml-0.5 rounded p-0.5 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Inline Specifier & Query (?) Editor */}
      {editingItem && (
        <div className="mb-2 rounded-xl border border-sky-200/90 bg-sky-50/60 p-2.5 text-xs">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-bold text-slate-800 truncate">
              Refine: {editingItem.code ? `${editingItem.code} ` : ''}
              {editingItem.name}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleProvisional(editingItem.uid)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-semibold transition ${
                  editingItem.provisional
                    ? 'border-amber-400 bg-amber-100 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <HelpCircle className="h-3 w-3" />
                {editingItem.provisional ? 'Query (?) Active' : 'Mark as Query (?)'}
              </button>
              <button
                type="button"
                onClick={() => setEditingUid(null)}
                className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-100"
              >
                Done
              </button>
            </div>
          </div>

          {editingCatalogItem?.specifierGroups?.length ? (
            <div className="space-y-2">
              {editingCatalogItem.specifierGroups.map((group) => (
                <div key={group.key}>
                  <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {group.label}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {group.options.map((opt) => {
                      const active = editingItem.specifiers?.includes(opt.label);
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => toggleSpecifier(editingItem.uid, group, opt.label)}
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition ${
                            active
                              ? 'zen-btn-primary border-transparent shadow-xs'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                          {opt.codeOverride ? ` (${opt.codeOverride})` : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-[11px] text-slate-500">
              No additional specifiers for this entry. You can still mark it as Query (?).
            </div>
          )}
        </div>
      )}

      {/* Search & Browse Input */}
      <div className="relative">
        <input
          type="text"
          value={query}
          aria-expanded={open}
          onFocus={() => {
            if (blurRef.current) clearTimeout(blurRef.current);
            setOpen(true);
          }}
          onBlur={() => {
            if (blurRef.current) clearTimeout(blurRef.current);
            blurRef.current = setTimeout(() => setOpen(false), 200);
          }}
          onKeyDown={handleKeyDown}
          onChange={(e) => {
            if (blurRef.current) clearTimeout(blurRef.current);
            setQuery(e.target.value);
            setActiveIndex(0);
            setOpen(true);
          }}
          placeholder={`Search ${systemMeta.label} by name, code, acronym (MDD), or ? for query...`}
          className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 pr-8 text-sm focus:bg-white focus:outline-none"
        />
        <button
          type="button"
          tabIndex={-1}
          onMouseDown={(e) => {
            e.preventDefault();
            setOpen((prev) => !prev);
          }}
          aria-label="Toggle diagnosis catalog"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
        >
          <ChevronDown className="h-4 w-4" />
        </button>

        {open && (
          <div
            role="listbox"
            aria-label={`${systemMeta.label} diagnoses`}
            onMouseDown={(e) => {
              // Keep input focus when interacting with chapter filter pills
              if (e.target.closest('[data-chapter-bar]')) {
                e.preventDefault();
              }
            }}
            className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur-md"
          >
            {queryMode && (
              <div className="flex items-center gap-1.5 border-b border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-800">
                <HelpCircle className="h-3.5 w-3.5 shrink-0" />
                Query Mode (?): Selected diagnosis will be marked as provisional / unclear.
              </div>
            )}

            {/* Chapter Filter Bar */}
            <div
              data-chapter-bar
              className="flex gap-1 overflow-x-auto border-b border-slate-100 bg-slate-50/80 px-2 py-1.5"
            >
              <button
                type="button"
                onClick={() => {
                  setChapterFilter('');
                  setActiveIndex(0);
                }}
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold transition ${
                  chapterFilter === ''
                    ? 'zen-btn-primary'
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                All ({getCatalogForSystem(diagnosticSystem).length})
              </button>
              {chapters.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => {
                    setChapterFilter(ch === chapterFilter ? '' : ch);
                    setActiveIndex(0);
                  }}
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold transition ${
                    chapterFilter === ch
                      ? 'zen-btn-primary'
                      : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>

            {/* Matching Diagnoses */}
            <div className="max-h-56 overflow-y-auto">
              {matches.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    addCatalogDiagnosis(item);
                  }}
                  className={`flex w-full items-start justify-between gap-2 border-b border-slate-100 px-3 py-1.5 text-left text-xs transition ${
                    idx === activeIndex ? 'bg-sky-50 text-slate-900' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-800">
                      {item.name}
                      {queryMode ? ' ?' : ''}
                    </div>
                    <div className="text-[10px] text-slate-400">{item.chapter}</div>
                  </div>
                  <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                    {item.code}
                  </span>
                </button>
              ))}

              {matches.length === 0 && (
                <div className="px-3 py-2 text-xs text-slate-500">
                  No matching {systemMeta.label} diagnoses found.
                </div>
              )}

              {cleanQuery && (
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    addCustomDiagnosis(cleanQuery);
                  }}
                  className="flex w-full items-center gap-1.5 bg-slate-50/90 px-3 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <Plus className="h-3.5 w-3.5 shrink-0" />
                  Add custom diagnosis: &ldquo;{cleanQuery}
                  {queryMode ? ' ?' : ''}&rdquo;
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <p className="mt-1 text-[11px] text-slate-500">
        Tip: Click <span className="font-bold text-amber-800">?</span> on any diagnosis chip (or{' '}
        <span className="font-semibold text-amber-800">Mark all ?</span> for comorbidities) to
        indicate an uncertain/provisional diagnosis, or type <span className="font-mono">?</span>{' '}
        before a search term.
      </p>
    </div>
  );
}
