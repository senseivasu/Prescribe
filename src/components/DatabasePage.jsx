import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Copy,
  FileText,
  History,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { formatDisplayDate, getPatientPrescriptions } from '../utils/rxUtils.js';
import { ConfirmDialog } from './ConfirmDialog.jsx';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function getMonthLabel(ym) {
  const [year, month] = ym.split('-');
  const idx = Number(month) - 1;
  return `${MONTH_NAMES[idx] ?? month} ${year}`;
}

export function DatabasePage({
  patients,
  prescriptions,
  onStartRxForPatient,
  onViewPatientHistory,
  onDeletePatient,
  onLoadPrescription,
  onDeletePrescription,
}) {
  const [tab, setTab] = useState('consultations');
  const [query, setQuery] = useState('');
  const [collapsedYears, setCollapsedYears] = useState({});
  const [collapsedMonths, setCollapsedMonths] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);

  const q = query.trim().toLowerCase();

  const filteredConsultations = useMemo(() => {
    const sorted = [...prescriptions].sort((a, b) => b.createdAt - a.createdAt);
    if (!q) return sorted;
    return sorted.filter(
      (rx) =>
        rx.patient.name.toLowerCase().includes(q) ||
        rx.patient.patientId.toLowerCase().includes(q) ||
        (rx.patient.phone ?? '').toLowerCase().includes(q) ||
        rx.diagnosis.toLowerCase().includes(q)
    );
  }, [prescriptions, q]);

  const groupedByYearMonth = useMemo(() => {
    const yearMap = new Map();
    for (const rx of filteredConsultations) {
      const dateStr = rx.patient.date || 'Unknown';
      const year = dateStr.length >= 4 ? dateStr.slice(0, 4) : 'Unknown';
      const ym = dateStr.length >= 7 ? dateStr.slice(0, 7) : 'Unknown';

      if (!yearMap.has(year)) yearMap.set(year, new Map());
      const monthMap = yearMap.get(year);
      if (!monthMap.has(ym)) monthMap.set(ym, []);
      monthMap.get(ym).push(rx);
    }

    return [...yearMap.entries()]
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([year, monthMap]) => {
        const months = [...monthMap.entries()]
          .sort((a, b) => b[0].localeCompare(a[0]))
          .map(([ym, items]) => ({ ym, label: getMonthLabel(ym), items }));
        const total = months.reduce((acc, m) => acc + m.items.length, 0);
        return { year, total, months };
      });
  }, [filteredConsultations]);

  const filteredPatients = useMemo(() => {
    if (!q) return patients;
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.patientId.toLowerCase().includes(q) ||
        (p.phone ?? '').toLowerCase().includes(q) ||
        (p.lastDiagnosis ?? '').toLowerCase().includes(q)
    );
  }, [patients, q]);

  const patientVisitCounts = useMemo(() => {
    const counts = new Map();
    for (const p of patients) {
      counts.set(
        p.id,
        getPatientPrescriptions(prescriptions, {
          patientRecordId: p.id,
          patientId: p.patientId,
        }).length
      );
    }
    return counts;
  }, [patients, prescriptions]);

  const toggleYear = (year) => {
    setCollapsedYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const toggleMonth = (ym) => {
    setCollapsedMonths((prev) => ({ ...prev, [ym]: !prev[ym] }));
  };

  return (
    <div className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Clinic Database</h1>
          <p className="text-xs text-slate-500">
            Browse consultations by year &amp; month or search your patient registry
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl bg-white/60 p-1 text-xs font-semibold">
          {[
            {
              id: 'consultations',
              label: `Consultations (${prescriptions.length})`,
              icon: FileText,
            },
            { id: 'patients', label: `Patients (${patients.length})`, icon: Users },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setQuery('');
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 transition ${
                  tab === item.id
                    ? 'zen-btn-primary shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            tab === 'consultations'
              ? 'Search by patient, ID, phone, or diagnosis'
              : 'Search patients by name, ID, or phone'
          }
          className="glass-panel w-full rounded-xl py-2 pl-9 pr-3 text-sm focus:outline-none"
        />
      </div>

      {/* TAB 1: Consultations grouped by collapsible Year & Month */}
      {tab === 'consultations' && (
        <div className="space-y-4">
          {groupedByYearMonth.length === 0 ? (
            <div className="glass-panel rounded-2xl py-12 text-center text-sm text-slate-500">
              No consultations found.
            </div>
          ) : (
            groupedByYearMonth.map(({ year, total, months }) => {
              const isYearCollapsed = !!collapsedYears[year];
              return (
                <section key={year} className="glass-panel overflow-hidden rounded-2xl">
                  {/* Collapsible Year Header */}
                  <button
                    type="button"
                    onClick={() => toggleYear(year)}
                    className="flex w-full items-center justify-between border-b border-slate-200/50 bg-white/40 px-5 py-3.5 text-left transition hover:bg-white/65"
                  >
                    <div className="flex items-center gap-2.5">
                      {isYearCollapsed ? (
                        <ChevronRight className="zen-accent-text h-4 w-4" />
                      ) : (
                        <ChevronDown className="zen-accent-text h-4 w-4" />
                      )}
                      <span className="text-base font-extrabold text-slate-900">
                        {year}
                      </span>
                    </div>
                    <span className="zen-pill rounded-full px-3 py-0.5 text-xs font-bold">
                      {total} Consultation{total === 1 ? '' : 's'}
                    </span>
                  </button>

                  {!isYearCollapsed && (
                    <div className="divide-y divide-slate-200/50">
                      {months.map(({ ym, label, items }) => {
                        const isMonthCollapsed = !!collapsedMonths[ym];
                        return (
                          <div key={ym}>
                            {/* Collapsible Month Header */}
                            <button
                              type="button"
                              onClick={() => toggleMonth(ym)}
                              className="flex w-full items-center justify-between px-6 py-2.5 text-left transition hover:bg-white/45"
                            >
                              <div className="flex items-center gap-2">
                                {isMonthCollapsed ? (
                                  <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
                                ) : (
                                  <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                                )}
                                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                                  {label}
                                </span>
                              </div>
                              <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                                {items.length} Rx
                              </span>
                            </button>

                            {!isMonthCollapsed && (
                              <>
                                {/* Mobile Card List */}
                                <div className="divide-y divide-slate-200/40 border-t border-slate-200/40 md:hidden">
                                  {items.map((rx) => {
                                    const medsText =
                                      rx.medications
                                        .filter((m) => m.medicineFormulation.trim())
                                        .map((m) => m.medicineFormulation)
                                        .join(', ') || '—';
                                    return (
                                      <div key={rx.id} className="space-y-2 px-4 py-3.5">
                                        <div className="flex items-start justify-between gap-2">
                                          <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-1.5">
                                              <span className="text-sm font-bold text-slate-900">
                                                {rx.patient.name || 'Unnamed'}
                                              </span>
                                              <span className="rounded bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                                                {rx.visitType || 'New'}
                                              </span>
                                            </div>
                                            <div className="mt-0.5 text-[11px] text-slate-500">
                                              {rx.patient.patientId}
                                              {rx.patient.phone ? ` • ${rx.patient.phone}` : ''}
                                            </div>
                                          </div>
                                          <span className="shrink-0 text-xs font-medium text-slate-500">
                                            {formatDisplayDate(rx.patient.date)}
                                          </span>
                                        </div>

                                        <div className="text-xs text-slate-700">
                                          <span className="font-semibold text-slate-800">
                                            {rx.diagnosis || 'No diagnosis'}
                                          </span>
                                        </div>
                                        <div className="line-clamp-2 text-[11px] text-slate-500">
                                          {medsText}
                                        </div>

                                        <div className="flex items-center justify-between gap-2 pt-1">
                                          <div className="flex items-center gap-2">
                                            <button
                                              type="button"
                                              onClick={() => onLoadPrescription(rx, false)}
                                              className="rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white"
                                            >
                                              Open
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => onLoadPrescription(rx, true)}
                                              className="zen-btn-primary inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold"
                                            >
                                              <Copy className="h-3.5 w-3.5" /> Repeat
                                            </button>
                                          </div>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setDeleteTarget({
                                                type: 'rx',
                                                id: rx.id,
                                                label: `${rx.patient.name || 'Unnamed'} (${formatDisplayDate(rx.patient.date)})`,
                                              })
                                            }
                                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                                            title="Delete consultation"
                                          >
                                            <Trash2 className="h-4 w-4" />
                                          </button>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>

                                {/* Desktop Table */}
                                <div className="hidden overflow-x-auto border-t border-slate-200/40 md:block">
                                <table className="w-full border-collapse text-left text-xs">
                                  <thead className="bg-white/35 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                    <tr>
                                      <th className="px-6 py-2.5">Date</th>
                                      <th className="px-4 py-2.5">Patient</th>
                                      <th className="px-4 py-2.5">Visit</th>
                                      <th className="px-4 py-2.5">Diagnosis</th>
                                      <th className="px-4 py-2.5">Medications</th>
                                      <th className="px-6 py-2.5 text-right">Actions</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-200/40">
                                    {items.map((rx) => (
                                      <tr key={rx.id} className="hover:bg-white/45">
                                        <td className="px-6 py-3 font-medium text-slate-600">
                                          {formatDisplayDate(rx.patient.date)}
                                        </td>
                                        <td className="px-4 py-3">
                                          <div className="font-bold text-slate-900">
                                            {rx.patient.name || 'Unnamed'}
                                          </div>
                                          <div className="text-[11px] text-slate-500">
                                            {rx.patient.patientId}
                                            {rx.patient.phone ? ` • ${rx.patient.phone}` : ''}
                                          </div>
                                        </td>
                                        <td className="px-4 py-3">
                                          <span className="rounded bg-white/75 px-2 py-0.5 text-[10px] font-semibold text-slate-700">
                                            {rx.visitType || 'New'}
                                          </span>
                                        </td>
                                        <td className="px-4 py-3 font-medium text-slate-800">
                                          {rx.diagnosis || '—'}
                                        </td>
                                        <td className="max-w-xs truncate px-4 py-3 text-slate-600">
                                          {rx.medications
                                            .filter((m) => m.medicineFormulation.trim())
                                            .map((m) => m.medicineFormulation)
                                            .join(', ') || '—'}
                                        </td>
                                        <td className="px-6 py-3 text-right">
                                          <div className="inline-flex items-center gap-1.5">
                                            <button
                                              type="button"
                                              onClick={() => onLoadPrescription(rx, false)}
                                              className="rounded-md border border-slate-200/90 bg-white/80 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-white"
                                            >
                                              Open
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => onLoadPrescription(rx, true)}
                                              className="zen-btn-primary inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold"
                                            >
                                              <Copy className="h-3 w-3" /> Repeat
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() =>
                                                setDeleteTarget({
                                                  type: 'rx',
                                                  id: rx.id,
                                                  label: `${rx.patient.name || 'Unnamed'} (${formatDisplayDate(rx.patient.date)})`,
                                                })
                                              }
                                              className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                                              title="Delete consultation"
                                            >
                                              <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                          </div>
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: Patients Registry */}
      {tab === 'patients' && (
        <div className="glass-panel overflow-hidden rounded-2xl">
          {/* Mobile Card List */}
          <div className="divide-y divide-slate-200/50 md:hidden">
            {filteredPatients.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                No patients found in registry.
              </div>
            ) : (
              filteredPatients.map((p) => {
                const visitCount = patientVisitCounts.get(p.id) ?? 0;
                return (
                  <div key={p.id} className="space-y-2.5 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-slate-900">
                            {p.name || 'Unnamed'}
                          </span>
                          <span className="text-xs text-slate-500">
                            {p.age || '?'} / {p.sex || '?'}
                          </span>
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] font-semibold text-slate-500">
                          {p.patientId || '—'}
                          {p.phone ? ` • ${p.phone}` : ''}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          p.allergiesStatus === 'Known'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-white/80 text-slate-600'
                        }`}
                      >
                        {p.allergiesStatus === 'Known' && p.allergiesDetail
                          ? p.allergiesDetail
                          : p.allergiesStatus || 'NKDA'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      <span className="font-medium text-slate-700">
                        {p.lastDiagnosis || 'No diagnosis'}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Last: {formatDisplayDate(p.lastVisitDate || '') || '—'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        {onViewPatientHistory && (
                          <button
                            type="button"
                            onClick={() => onViewPatientHistory(p)}
                            className="zen-pill inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:opacity-90"
                          >
                            <History className="h-3.5 w-3.5" />
                            History ({visitCount})
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onStartRxForPatient(p)}
                          className="zen-btn-primary rounded-lg px-3 py-1.5 text-xs font-semibold"
                        >
                          Prescribe
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDeleteTarget({
                            type: 'patient',
                            id: p.id,
                            label: `${p.name || 'Unnamed'} (${p.patientId || 'No ID'})`,
                          })
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
                        title="Delete patient"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-white/50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-4 py-3">Patient ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Age / Sex</th>
                  <th className="px-4 py-3">Allergies</th>
                  <th className="px-4 py-3">Last Diagnosis</th>
                  <th className="px-4 py-3">Last Visit</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60">
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-slate-500">
                      No patients found in registry.
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((p) => {
                    const visitCount = patientVisitCounts.get(p.id) ?? 0;
                    return (
                    <tr key={p.id} className="hover:bg-white/50">
                      <td className="px-4 py-3 font-mono font-semibold text-slate-700">
                        {p.patientId || '—'}
                      </td>
                      <td className="px-4 py-3 font-bold text-slate-900">
                        {onViewPatientHistory ? (
                          <button
                            type="button"
                            onClick={() => onViewPatientHistory(p)}
                            className="text-left hover:underline"
                            title="View prescription history"
                          >
                            {p.name || 'Unnamed'}
                          </button>
                        ) : (
                          p.name || 'Unnamed'
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {p.phone || '—'}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {p.age || '?'} / {p.sex || '?'}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            p.allergiesStatus === 'Known'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-white/80 text-slate-600'
                          }`}
                        >
                          {p.allergiesStatus === 'Known' && p.allergiesDetail
                            ? p.allergiesDetail
                            : p.allergiesStatus || 'NKDA'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {p.lastDiagnosis || '—'}
                      </td>
                      <td className="px-4 py-3 text-slate-500">
                        {formatDisplayDate(p.lastVisitDate || '') || '—'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {onViewPatientHistory && (
                            <button
                              type="button"
                              onClick={() => onViewPatientHistory(p)}
                              className="zen-pill inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition hover:opacity-90"
                              title="View prescription history"
                            >
                              <History className="h-3 w-3" />
                              History ({visitCount})
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => onStartRxForPatient(p)}
                            className="zen-btn-primary rounded-md px-2.5 py-1 text-[11px] font-semibold"
                          >
                            Prescribe
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteTarget({
                                type: 'patient',
                                id: p.id,
                                label: `${p.name || 'Unnamed'} (${p.patientId || 'No ID'})`,
                              })
                            }
                            className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                            title="Delete patient"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={deleteTarget?.type === 'patient' ? 'Delete Patient Record' : 'Delete Consultation'}
        message={
          deleteTarget?.type === 'patient'
            ? `Are you sure you want to remove ${deleteTarget.label} from the patient registry? Existing prescriptions will remain in Consultations.`
            : `Are you sure you want to permanently delete the consultation for ${deleteTarget?.label}?`
        }
        confirmLabel="Delete"
        danger
        onConfirm={async () => {
          if (!deleteTarget) return;
          if (deleteTarget.type === 'patient') {
            await onDeletePatient(deleteTarget.id);
          } else {
            await onDeletePrescription(deleteTarget.id);
          }
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
