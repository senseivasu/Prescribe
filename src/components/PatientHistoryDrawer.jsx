import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileText,
  History,
  Pill,
  Plus,
  Search,
  X,
} from 'lucide-react';
import {
  formatDisplayDate,
  formatDisplayTime,
  formatMedicationRegimen,
} from '../utils/rxUtils.js';

export function PatientHistoryDrawer({
  open,
  patient,
  visits,
  currentRxId,
  onRepeatRx,
  onCopyMedication,
  onClose,
}) {
  const [filterQuery, setFilterQuery] = useState('');
  const [expandedVisits, setExpandedVisits] = useState({});
  const [copiedMedId, setCopiedMedId] = useState(null);
  const copiedTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const filteredVisits = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return visits;
    return visits.filter((v) => {
      if ((v.diagnosis ?? '').toLowerCase().includes(q)) return true;
      if ((v.clinicalNotes ?? '').toLowerCase().includes(q)) return true;
      if ((v.treatmentPlan ?? '').toLowerCase().includes(q)) return true;
      if ((v.investigationsReferrals ?? '').toLowerCase().includes(q)) return true;
      return (v.medications ?? []).some(
        (m) =>
          (m.medicineFormulation ?? '').toLowerCase().includes(q) ||
          (m.strengthDosage ?? '').toLowerCase().includes(q)
      );
    });
  }, [visits, filterQuery]);

  if (!open || !patient) return null;

  const toggleExpand = (visitId) => {
    setExpandedVisits((prev) => ({ ...prev, [visitId]: !prev[visitId] }));
  };

  const handleCopyMed = (med, key) => {
    if (!onCopyMedication) return;
    onCopyMedication(med);
    setCopiedMedId(key);
    if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
    copiedTimerRef.current = setTimeout(() => setCopiedMedId(null), 1500);
  };

  const hasAllergies = patient.allergiesStatus === 'Known';

  return (
    <div
      className="zen-ui-scope fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="patient-history-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="glass-panel flex h-full w-full max-w-xl flex-col rounded-none border-y-0 border-r-0 shadow-2xl sm:rounded-l-2xl"
        style={{ background: 'var(--zen-header-surface)' }}
      >
        {/* Drawer Header */}
        <div className="border-b border-slate-200/70 px-5 pb-4 pt-[calc(0.75rem+env(safe-area-inset-top,24px))]">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="zen-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                <History className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h2
                  id="patient-history-title"
                  className="truncate text-base font-extrabold text-slate-900"
                >
                  {patient.name || 'Unnamed Patient'}
                </h2>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500">
                  <span className="font-mono font-semibold text-slate-700">
                    {patient.patientId || 'No ID'}
                  </span>
                  <span>•</span>
                  <span>
                    {patient.age || '?'} / {patient.sex || '?'}
                  </span>
                  {patient.phone && (
                    <>
                      <span>•</span>
                      <span>{patient.phone}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close patient history"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/60 text-slate-600 transition hover:bg-white/90 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="zen-pill rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                {visits.length} {visits.length === 1 ? 'Visit' : 'Visits'}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  hasAllergies
                    ? 'bg-red-100 text-red-700'
                    : 'bg-white/80 text-slate-600'
                }`}
              >
                Allergies:{' '}
                {hasAllergies && patient.allergiesDetail
                  ? patient.allergiesDetail
                  : patient.allergiesStatus || 'NKDA'}
              </span>
            </div>
          </div>

          {visits.length > 1 && (
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter visits by diagnosis, medication, or notes..."
                className="w-full rounded-xl border border-slate-200/90 bg-white/80 py-1.5 pl-8 pr-3 text-xs focus:bg-white focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Timeline Content */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:p-5">
          {filteredVisits.length === 0 ? (
            <div className="glass-subtle rounded-2xl py-12 text-center text-xs text-slate-500">
              {visits.length === 0
                ? 'No saved prescriptions found for this patient yet.'
                : 'No visits match your filter.'}
            </div>
          ) : (
            filteredVisits.map((visit) => {
              const validMeds = (visit.medications ?? []).filter((m) =>
                (m.medicineFormulation ?? '').trim()
              );
              const hasClinicalDetails = Boolean(
                (visit.clinicalNotes ?? '').trim() ||
                  (visit.treatmentPlan ?? '').trim() ||
                  (visit.investigationsReferrals ?? '').trim() ||
                  (visit.nextAppointmentDate ?? '').trim() ||
                  (visit.instructions?.customInstruction ?? '').trim()
              );
              const isExpanded = Boolean(expandedVisits[visit.id]);
              const isCurrent = Boolean(currentRxId && visit.id === currentRxId);

              return (
                <article
                  key={visit.id}
                  className="glass-subtle rounded-2xl p-3.5 transition"
                >
                  {/* Visit Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          {formatDisplayDate(visit.patient?.date) || 'Unknown date'}
                        </span>
                        {visit.patient?.time && (
                          <span className="text-[11px] text-slate-500">
                            {formatDisplayTime(visit.patient.time)}
                          </span>
                        )}
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                            visit.visitType === 'Review'
                              ? 'bg-sky-100 text-sky-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {visit.visitType === 'New' ? 'First Visit' : visit.visitType || 'Visit'}
                        </span>
                        {isCurrent && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                            Editing Now
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-slate-800">
                        {visit.diagnosis || (
                          <span className="italic text-slate-400">No diagnosis recorded</span>
                        )}
                      </div>
                    </div>

                    {onRepeatRx && (
                      <button
                        type="button"
                        onClick={() => onRepeatRx(visit)}
                        className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs transition hover:bg-amber-700"
                        title="Load this prescription as a new Review Rx"
                      >
                        <Copy className="h-3 w-3" />
                        Repeat This Rx
                      </button>
                    )}
                  </div>

                  {/* Medications List */}
                  <div className="mt-3 space-y-1.5">
                    {validMeds.length === 0 ? (
                      <div className="text-[11px] italic text-slate-400">
                        No medications recorded in this visit.
                      </div>
                    ) : (
                      validMeds.map((med, idx) => {
                        const regimen = formatMedicationRegimen(med);
                        const medKey = `${visit.id}-${med.id ?? idx}`;
                        const justCopied = copiedMedId === medKey;
                        return (
                          <div
                            key={medKey}
                            className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-white/70 px-2.5 py-1.5 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-mono text-[10px] font-bold text-slate-400">
                                  {idx + 1}.
                                </span>
                                <span className="line-clamp-2 font-semibold text-slate-900">
                                  {med.medicineFormulation}
                                </span>
                                {med.strengthDosage && (
                                  <span className="shrink-0 text-[11px] font-medium text-slate-600">
                                    {med.strengthDosage}
                                  </span>
                                )}
                              </div>
                              {regimen && (
                                <div className="mt-0.5 pl-4 text-[11px] text-slate-500">
                                  <Pill className="mr-1 inline h-3 w-3 text-slate-400" />
                                  {regimen}
                                </div>
                              )}
                            </div>

                            {onCopyMedication && (
                              <button
                                type="button"
                                onClick={() => handleCopyMed(med, medKey)}
                                className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                                  justCopied
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'zen-pill hover:opacity-90'
                                }`}
                                title="Add this medication to the current prescription"
                              >
                                {justCopied ? (
                                  <>
                                    <Check className="h-3 w-3" /> Added
                                  </>
                                ) : (
                                  <>
                                    <Plus className="h-3 w-3" /> Add
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Expandable Clinical Details */}
                  {hasClinicalDetails && (
                    <div className="mt-2.5 border-t border-slate-200/60 pt-2">
                      <button
                        type="button"
                        onClick={() => toggleExpand(visit.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900"
                      >
                        {isExpanded ? (
                          <ChevronDown className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5" />
                        )}
                        <FileText className="h-3 w-3" />
                        Notes, Plan &amp; Investigations
                      </button>

                      {isExpanded && (
                        <div className="mt-2 space-y-2 rounded-xl bg-white/60 p-2.5 text-[11px] text-slate-700">
                          {(visit.clinicalNotes ?? '').trim() && (
                            <div>
                              <span className="font-bold uppercase tracking-wide text-slate-500">
                                Clinical Notes:{' '}
                              </span>
                              <span className="whitespace-pre-line">{visit.clinicalNotes}</span>
                            </div>
                          )}
                          {(visit.treatmentPlan ?? '').trim() && (
                            <div>
                              <span className="font-bold uppercase tracking-wide text-slate-500">
                                Treatment Plan:{' '}
                              </span>
                              <span className="whitespace-pre-line">{visit.treatmentPlan}</span>
                            </div>
                          )}
                          {(visit.investigationsReferrals ?? '').trim() && (
                            <div>
                              <span className="font-bold uppercase tracking-wide text-slate-500">
                                Investigations / Referrals:{' '}
                              </span>
                              <span className="whitespace-pre-line">
                                {visit.investigationsReferrals}
                              </span>
                            </div>
                          )}
                          {(visit.instructions?.customInstruction ?? '').trim() && (
                            <div>
                              <span className="font-bold uppercase tracking-wide text-slate-500">
                                Custom Instruction:{' '}
                              </span>
                              <span className="whitespace-pre-line">
                                {visit.instructions.customInstruction}
                              </span>
                            </div>
                          )}
                          {(visit.nextAppointmentDate ?? '').trim() && (
                            <div>
                              <span className="font-bold uppercase tracking-wide text-slate-500">
                                Next Appointment:{' '}
                              </span>
                              <span>
                                {formatDisplayDate(visit.nextAppointmentDate)}
                                {visit.nextAppointmentTime
                                  ? ` at ${formatDisplayTime(visit.nextAppointmentTime)}`
                                  : ''}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
