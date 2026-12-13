import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Database,
  Download,
  ImagePlus,
  Pill,
  Plus,
  Search,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import { exportAllData, importAllData } from '../db/database.js';
import { DIAGNOSTIC_SYSTEMS } from '../data/diagnosticCatalog.js';
import { ConfirmDialog } from './ConfirmDialog.jsx';
import { ChangelogCard } from './ChangelogCard.jsx';

function parseSingleTime24(raw, fallback) {
  if (!raw) return fallback;
  const match = raw.trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?$/i);
  if (!match) return fallback;
  let hours = Number(match[1]);
  const mins = Number(match[2] ?? '0');
  const meridiem = match[3]?.toUpperCase();
  if (Number.isNaN(hours) || Number.isNaN(mins) || mins > 59) return fallback;
  if (meridiem === 'PM' && hours < 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  if (hours > 23) return fallback;
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

function parseTimingsRange(timingsStr) {
  const parts = String(timingsStr ?? '')
    .split(/\s*(?:–|-|to)\s*/i)
    .filter(Boolean);
  return {
    open: parseSingleTime24(parts[0], '18:00'),
    close: parseSingleTime24(parts[1], '22:00'),
  };
}

function formatTime12h(hhmm) {
  const [hStr, mStr] = String(hhmm || '00:00').split(':');
  const h24 = Number(hStr);
  const mins = Number(mStr);
  if (Number.isNaN(h24) || Number.isNaN(mins)) return '';
  const meridiem = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 || 12;
  return mins === 0 ? `${h12} ${meridiem}` : `${h12}:${String(mins).padStart(2, '0')} ${meridiem}`;
}

function buildTimingsString(open24, close24) {
  return `${formatTime12h(open24)}–${formatTime12h(close24)}`;
}

const ROUTE_PRESETS = ['Tab. (Oral)', 'Cap. (Oral)', 'Syrup (Oral)', 'Inj. (IM)', 'Drops (Oral)'];
const STRENGTH_STEPS_MG = [
  0.25, 0.5, 1, 2, 2.5, 5, 10, 15, 20, 25, 40, 50, 75, 100, 150, 200, 300, 400, 500, 600, 800, 1000,
];

export function SettingsPage({
  clinic,
  drugs,
  onSaveClinic,
  onAddCustomDrug,
  onDeleteCustomDrug,
  onDataImported,
}) {
  const [draft, setDraft] = useState(null);
  const form = draft ?? clinic;
  const setForm = (updater) => {
    setDraft((prev) => (typeof updater === 'function' ? updater(prev ?? clinic) : updater));
  };
  const [savedMsg, setSavedMsg] = useState('');
  const [backupMsg, setBackupMsg] = useState('');
  const [deleteDrugTarget, setDeleteDrugTarget] = useState(null);
  const [pendingBackup, setPendingBackup] = useState(null);
  const savedTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    };
  }, []);

  // Drug Formulary state moved into Settings
  const [drugQuery, setDrugQuery] = useState('');
  const [showAddDrug, setShowAddDrug] = useState(false);
  const [generic, setGeneric] = useState('');
  const [brands, setBrands] = useState('');
  const [route, setRoute] = useState('Tab. (Oral)');
  const [customRouteMode, setCustomRouteMode] = useState(false);
  const [strengthIdx, setStrengthIdx] = useState(0);
  const [selectedStrengths, setSelectedStrengths] = useState([]);

  const filteredDrugs = useMemo(() => {
    const q = drugQuery.trim().toLowerCase();
    if (!q) return drugs;
    return drugs.filter(
      (d) =>
        d.generic.toLowerCase().includes(q) ||
        d.brands.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
    );
  }, [drugs, drugQuery]);

  const handleSignatureUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, signatureDataUrl: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    await onSaveClinic(form);
    setDraft(null);
    setSavedMsg('Clinic settings saved.');
    if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    savedTimerRef.current = setTimeout(() => setSavedMsg(''), 2500);
  };

  const handleAddStrengthFromSlider = () => {
    const label = `${STRENGTH_STEPS_MG[strengthIdx]} mg`;
    setSelectedStrengths((prev) => (prev.includes(label) ? prev : [...prev, label]));
  };

  const handleAddDrugSubmit = async (e) => {
    e.preventDefault();
    if (!generic.trim()) return;
    const finalStrengths =
      selectedStrengths.length > 0 ? selectedStrengths : [`${STRENGTH_STEPS_MG[strengthIdx]} mg`];
    await onAddCustomDrug({
      generic: generic.trim(),
      brands: brands.trim() || 'Generic',
      route: route.trim() || 'Tab. (Oral)',
      category: 'Custom',
      commonStrengths: finalStrengths,
    });
    setGeneric('');
    setBrands('');
    setRoute('Tab. (Oral)');
    setCustomRouteMode(false);
    setStrengthIdx(0);
    setSelectedStrengths([]);
    setShowAddDrug(false);
  };

  const handleExport = async () => {
    const payload = await exportAllData();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prescribe-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg('Full JSON backup exported.');
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || parsed.version !== 1) {
        throw new Error('Invalid backup file format.');
      }
      setPendingBackup(parsed);
    } catch (err) {
      setBackupMsg(err instanceof Error ? err.message : 'Failed to read backup file.');
    }
  };

  const executeRestore = async (mode) => {
    if (!pendingBackup) return;
    try {
      await importAllData(pendingBackup, { mode });
      await onDataImported();
      setBackupMsg(
        mode === 'replace'
          ? 'Database replaced with backup successfully.'
          : 'Backup merged into database successfully.'
      );
    } catch (err) {
      setBackupMsg(err instanceof Error ? err.message : 'Failed to import backup.');
    } finally {
      setPendingBackup(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-2xl p-5">
        <h1 className="text-xl font-extrabold text-slate-900">Clinic Settings</h1>
        <p className="text-xs text-slate-500">
          Manage letterhead details, digital signature, drug formulary, and offline database backups
        </p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="glass-panel space-y-4 rounded-2xl p-5 lg:col-span-7">
          <div className="flex items-center gap-2 border-b border-slate-200/70 pb-3">
            <UserCheck className="zen-accent-text h-4 w-4" />
            <h2 className="text-sm font-bold text-slate-900">
              Doctor &amp; Clinic Letterhead
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Doctor Name
              </label>
              <input
                type="text"
                value={form.doctorName}
                onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
                className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Qualifications
              </label>
              <input
                type="text"
                value={form.qualifications}
                onChange={(e) => setForm({ ...form, qualifications: e.target.value })}
                className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Designation
              </label>
              <input
                type="text"
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Reg. No.
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={form.regNo}
                onChange={(e) => setForm({ ...form, regNo: e.target.value })}
                className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Clinic Name
              </label>
              <input
                type="text"
                value={form.clinicName}
                onChange={(e) => setForm({ ...form, clinicName: e.target.value })}
                className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Phone
              </label>
              <input
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">Clinic Timings</span>
                {form.timings && (
                  <span className="text-[11px] font-medium text-slate-500">{form.timings}</span>
                )}
              </div>
              {(() => {
                const { open, close } = parseTimingsRange(form.timings);
                return (
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="mb-0.5 block text-[11px] font-medium text-slate-500">
                        Opening Time
                      </label>
                      <input
                        type="time"
                        value={open}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            timings: buildTimingsString(e.target.value, close),
                          })
                        }
                        className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-0.5 block text-[11px] font-medium text-slate-500">
                        Closing Time
                      </label>
                      <input
                        type="time"
                        value={close}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            timings: buildTimingsString(open, e.target.value),
                          })
                        }
                        className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                );
              })()}
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-600">
                Clinic Address
              </label>
              <textarea
                rows={3}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 rounded-xl border border-slate-200/80 bg-white/55 p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-slate-800">
                    Diagnostic Classification System
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Select which psychiatric diagnostic manual to search and pick from.
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {DIAGNOSTIC_SYSTEMS.map((sys) => {
                  const active = (form.diagnosticSystem ?? 'dsm5tr') === sys.id;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => {
                        const next = { ...form, diagnosticSystem: sys.id };
                        setForm(next);
                        onSaveClinic(next);
                      }}
                      className={`rounded-lg border px-3 py-2 text-left transition ${
                        active
                          ? 'zen-btn-primary border-transparent shadow-xs'
                          : 'border-slate-200/90 bg-white/80 text-slate-700 hover:bg-white'
                      }`}
                    >
                      <div className="text-xs font-bold">{sys.label}</div>
                      <div
                        className={`mt-0.5 text-[10px] leading-snug ${
                          active ? 'text-white/85' : 'text-slate-500'
                        }`}
                      >
                        {sys.description}
                      </div>
                    </button>
                  );
                })}
              </div>

              <label className="flex cursor-pointer items-center gap-2 pt-1 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={form.printDiagnosisCodes ?? true}
                  onChange={(e) => {
                    const next = { ...form, printDiagnosisCodes: e.target.checked };
                    setForm(next);
                    onSaveClinic(next);
                  }}
                  className="h-3.5 w-3.5 rounded border-slate-300"
                />
                Include diagnostic codes (e.g., F32.1 / 6A70.1) on printed A4 prescriptions
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            {savedMsg ? (
              <span className="zen-accent-text inline-flex items-center gap-1 text-xs font-semibold">
                <Check className="h-3.5 w-3.5" /> {savedMsg}
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              className="zen-btn-primary rounded-xl px-5 py-2 text-xs font-bold shadow-xs"
            >
              Save Clinic Profile
            </button>
          </div>
        </section>

        <div className="space-y-6 lg:col-span-5">
          <section className="glass-panel space-y-3 rounded-2xl p-5">
            <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
              <h2 className="text-sm font-bold text-slate-900">Digital Signature</h2>
              {form.signatureDataUrl && (
                <button
                  type="button"
                  onClick={() => setForm({ ...form, signatureDataUrl: '' })}
                  className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              )}
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300/80 bg-white/60 px-4 py-6 text-center transition hover:bg-white/90">
              {form.signatureDataUrl ? (
                <div className="flex flex-col items-center gap-1.5">
                  <img
                    src={form.signatureDataUrl}
                    alt="Doctor Signature"
                    className="max-h-16 max-w-[200px] object-contain"
                  />
                  <span className="zen-accent-text text-[11px] font-medium">
                    Click to replace signature image
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1.5 text-slate-500">
                  <ImagePlus className="zen-accent-text h-6 w-6" />
                  <span className="text-xs font-semibold text-slate-700">
                    Upload digital signature image
                  </span>
                  <span className="text-[11px] text-slate-400">
                    PNG or JPG (transparent background recommended)
                  </span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleSignatureUpload}
                className="hidden"
              />
            </label>
            <p className="text-[11px] text-slate-400">
              Click &ldquo;Save Clinic Profile&rdquo; after uploading to persist your signature.
            </p>
          </section>

          <section className="glass-panel space-y-3 rounded-2xl p-5">
            <div className="flex items-center gap-2 border-b border-slate-200/70 pb-3">
              <Database className="zen-accent-text h-4 w-4" />
              <h2 className="text-sm font-bold text-slate-900">
                Offline Backup &amp; Restore
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Export all patients, prescriptions, and custom drugs to a local JSON file or restore
              from a previous backup.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="zen-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" /> Export JSON
              </button>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-white">
                <Upload className="h-3.5 w-3.5" /> Restore JSON
                <input
                  type="file"
                  accept=".json,application/json"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
            </div>
            {backupMsg && (
              <p className="zen-accent-text text-xs font-semibold">{backupMsg}</p>
            )}
          </section>
        </div>
      </form>

      {/* Drug Formulary Management (moved to Settings) */}
      <section className="glass-panel space-y-3 rounded-2xl p-4">
        <div className="flex flex-col justify-between gap-2.5 border-b border-slate-200/70 pb-2.5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Pill className="zen-accent-text h-4 w-4" />
            <h2 className="text-sm font-bold text-slate-900">
              Drug Formulary ({drugs.length})
            </h2>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              value={drugQuery}
              onChange={(e) => setDrugQuery(e.target.value)}
              placeholder="Filter drugs by generic, brand, or class..."
              className="w-full rounded-lg border border-slate-200/90 bg-white/80 py-1.5 pl-8 pr-3 text-xs focus:outline-none"
            />
          </div>
        </div>

        <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-200/60">
          {/* Mobile Card List */}
          <div className="divide-y divide-slate-200/50 md:hidden">
            {filteredDrugs.map((d) => (
              <div key={d.id} className="space-y-1 px-3 py-2.5 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900">{d.generic}</div>
                    <div className="text-[11px] text-slate-600">{d.brands}</div>
                  </div>
                  <span className="shrink-0 rounded bg-white/75 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                    {d.category}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>
                    {d.route || '—'}
                    {d.commonStrengths.length > 0 ? ` • ${d.commonStrengths.join(', ')}` : ''}
                  </span>
                  {d.isCustom && (
                    <button
                      type="button"
                      onClick={() => setDeleteDrugTarget(d)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Delete custom drug"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <table className="hidden w-full border-collapse text-left text-xs md:table">
            <thead className="sticky top-0 bg-white/85 text-[11px] font-bold uppercase tracking-wider text-slate-500 backdrop-blur-md">
              <tr>
                <th className="px-4 py-2.5">Generic</th>
                <th className="px-4 py-2.5">Brands</th>
                <th className="px-4 py-2.5">Route</th>
                <th className="px-4 py-2.5">Category</th>
                <th className="px-4 py-2.5">Common Strengths</th>
                <th className="px-4 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/50">
              {filteredDrugs.map((d) => (
                <tr key={d.id} className="hover:bg-white/40">
                  <td className="px-4 py-2 font-bold text-slate-900">{d.generic}</td>
                  <td className="px-4 py-2 text-slate-600">{d.brands}</td>
                  <td className="px-4 py-2 text-slate-600">{d.route || '—'}</td>
                  <td className="px-4 py-2">
                    <span className="rounded bg-white/75 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                      {d.category}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-slate-600">
                    {d.commonStrengths.join(', ') || '—'}
                  </td>
                  <td className="px-4 py-2 text-right">
                    {d.isCustom && (
                      <button
                        type="button"
                        onClick={() => setDeleteDrugTarget(d)}
                        className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        title="Delete custom drug"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Collapsible Add Custom Drug Section (Bottom of Card) */}
        <div className="rounded-xl border border-slate-200/60 bg-white/40">
          <button
            type="button"
            onClick={() => setShowAddDrug((prev) => !prev)}
            aria-expanded={showAddDrug}
            className="flex w-full items-center justify-between px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-white/50"
          >
            <span className="inline-flex items-center gap-1.5">
              <Plus className="zen-accent-text h-3.5 w-3.5" />
              Add Custom Drug
            </span>
            {showAddDrug ? (
              <ChevronUp className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {showAddDrug && (
            <form
              onSubmit={handleAddDrugSubmit}
              className="space-y-3 border-t border-slate-200/60 p-3.5"
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                    Generic Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={generic}
                    onChange={(e) => setGeneric(e.target.value)}
                    placeholder="e.g. Vortioxetine"
                    className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-xs focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                    Brand(s)
                  </label>
                  <input
                    type="text"
                    value={brands}
                    onChange={(e) => setBrands(e.target.value)}
                    placeholder="e.g. Brintellix"
                    className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-xs focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* 1-Tap Formulation Chips */}
              <div>
                <span className="mb-1 block text-[11px] font-semibold text-slate-600">
                  Formulation
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ROUTE_PRESETS.map((preset) => {
                    const active = !customRouteMode && route === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setCustomRouteMode(false);
                          setRoute(preset);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                          active
                            ? 'zen-btn-primary shadow-xs'
                            : 'bg-white/80 text-slate-600 hover:bg-white'
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setCustomRouteMode(true);
                      if (ROUTE_PRESETS.includes(route)) setRoute('');
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      customRouteMode
                        ? 'zen-btn-primary shadow-xs'
                        : 'bg-white/80 text-slate-600 hover:bg-white'
                    }`}
                  >
                    Other
                  </button>
                </div>
                {customRouteMode && (
                  <input
                    type="text"
                    value={route}
                    onChange={(e) => setRoute(e.target.value)}
                    placeholder="Custom formulation (e.g. Patch, Gel)"
                    className="mt-2 w-full rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-xs focus:bg-white focus:outline-none"
                  />
                )}
              </div>

              {/* Clinical Stepped Strength Slider (0.25 mg – 1000 mg) */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-600">
                    Strength (0.25 mg – 1000 mg)
                  </span>
                  <span className="zen-pill rounded-full px-2 py-0.5 text-[11px] font-bold">
                    {STRENGTH_STEPS_MG[strengthIdx]} mg
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <input
                    type="range"
                    min={0}
                    max={STRENGTH_STEPS_MG.length - 1}
                    step={1}
                    value={strengthIdx}
                    onChange={(e) => setStrengthIdx(Number(e.target.value))}
                    aria-label="Drug strength in mg"
                    className="h-2 flex-1 cursor-pointer accent-teal-800"
                  />
                  <button
                    type="button"
                    onClick={handleAddStrengthFromSlider}
                    className="zen-pill inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold hover:opacity-90"
                  >
                    <Plus className="h-3 w-3" /> Add
                  </button>
                </div>
                {selectedStrengths.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedStrengths.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() =>
                          setSelectedStrengths((prev) => prev.filter((item) => item !== st))
                        }
                        title="Tap to remove"
                        className="inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 shadow-2xs hover:bg-red-50 hover:text-red-700"
                      >
                        {st} <span aria-hidden="true">×</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="zen-btn-primary inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-xs"
              >
                <Plus className="h-3.5 w-3.5" /> Save to Formulary
              </button>
            </form>
          )}
        </div>
      </section>

      <ChangelogCard />

      <ConfirmDialog
        open={Boolean(deleteDrugTarget)}
        title="Delete Custom Drug"
        message={`Remove "${deleteDrugTarget?.generic}" from your custom drug formulary?`}
        confirmLabel="Delete"
        danger
        onConfirm={async () => {
          if (deleteDrugTarget) {
            await onDeleteCustomDrug(deleteDrugTarget.id);
          }
          setDeleteDrugTarget(null);
        }}
        onCancel={() => setDeleteDrugTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingBackup)}
        title="Restore Database Backup"
        message={`This backup contains ${pendingBackup?.patients?.length ?? 0} patient(s), ${pendingBackup?.prescriptions?.length ?? 0} prescription(s), and ${pendingBackup?.customDrugs?.length ?? 0} custom drug(s). Choose whether to merge with existing records or replace all data.`}
        confirmLabel="Merge with Existing"
        secondaryLabel="Replace All Data"
        onConfirm={() => void executeRestore('merge')}
        onSecondary={() => void executeRestore('replace')}
        onCancel={() => setPendingBackup(null)}
      />
    </div>
  );
}
