import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  History,
  Pill,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Search,
  User,
  UserCheck,
} from 'lucide-react';
import {
  addDaysToIsoDate,
  calculateAgeFromDob,
  createEmptyMedicationRow,
  detectMedicationWarnings,
} from '../utils/rxUtils.js';
import { MedicationRow } from './MedicationRow.jsx';
import { DiagnosisPicker } from './DiagnosisPicker.jsx';

const COMMON_INVESTIGATIONS = [
  'CBC',
  'TSH',
  'LFT',
  'RFT',
  'FBS / PPBS',
  'HbA1c',
  'Lipid Profile',
  'Serum Lithium',
  'Serum Valproate',
  'ECG',
  'Vitamin B12',
  'Vitamin D3',
  'MRI / CT Brain',
  'IQ',
  'SLD',
  'Autism',
  'ADHD',
  'Psychotherapy',
];

const STEPS = [
  { id: 1, title: 'Intake & Notes', shortTitle: 'Intake', subtitle: 'Patient, Diagnosis, Notes', icon: User },
  { id: 2, title: 'Rx & Plan', subtitle: 'Medications & Treatment', icon: Pill },
  { id: 3, title: 'Wrap-up', subtitle: 'Investigations, Next Appt', icon: ClipboardList },
];

export function PrescriptionForm({
  rx,
  patients,
  drugs,
  onChange,
  onSelectPatient,
  onRepeatLastRx,
  hasLastRxForCurrentPatient,
  patientHistoryCount = 0,
  onOpenHistory,
  onSaveCustomDrug,
  onGenerateNewPatientId,
  onSave,
  onSaveAndPrint,
  diagnosticSystem = 'dsm5tr',
  printDiagnosisCodes = true,
}) {
  const [step, setStep] = useState(1);
  const [patientQuery, setPatientQuery] = useState('');
  const [showPatientResults, setShowPatientResults] = useState(false);
  const patientBlurRef = useRef(null);

  useEffect(() => {
    return () => {
      if (patientBlurRef.current) clearTimeout(patientBlurRef.current);
    };
  }, []);

  const medWarnings = useMemo(
    () => detectMedicationWarnings(rx.medications, drugs),
    [rx.medications, drugs]
  );

  const matchingPatients = useMemo(() => {
    const q = patientQuery.trim().toLowerCase();
    if (!q) return patients.slice(0, 6);
    return patients
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.patientId.toLowerCase().includes(q) ||
          (p.phone ?? '').toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [patients, patientQuery]);

  const updatePatient = (patch) => {
    const nextPatient = { ...rx.patient, ...patch };
    if (patch.dob !== undefined && patch.dob) {
      const computedAge = calculateAgeFromDob(patch.dob);
      if (computedAge) nextPatient.age = computedAge;
    }
    onChange({ ...rx, patient: nextPatient });
  };

  const addMedicationRow = () => {
    const nextRow = createEmptyMedicationRow(rx.medications.length + 1);
    onChange({ ...rx, medications: [...rx.medications, nextRow] });
  };

  const updateMedicationRow = (index, updated) => {
    const next = [...rx.medications];
    next[index] = { ...updated, no: index + 1 };
    onChange({ ...rx, medications: next });
  };

  const removeMedicationRow = (index) => {
    const filtered = rx.medications.filter((_, i) => i !== index);
    const renumbered =
      filtered.length > 0
        ? filtered.map((m, i) => ({ ...m, no: i + 1 }))
        : [createEmptyMedicationRow(1)];
    onChange({ ...rx, medications: renumbered });
  };

  const moveMedicationRow = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= rx.medications.length) return;
    const copy = [...rx.medications];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    onChange({
      ...rx,
      medications: copy.map((m, i) => ({ ...m, no: i + 1 })),
    });
  };

  return (
    <div className="space-y-4">
      {/* 3-Step Zen Glass Stepper */}
      <div className="glass-panel rounded-2xl p-1.5 sm:p-2">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {STEPS.map((s) => {
            const Icon = s.icon;
            const isActive = step === s.id;
            const isDone = step > s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-center transition sm:flex-row sm:gap-2.5 sm:px-3 sm:py-2.5 sm:text-left ${
                  isActive
                    ? 'zen-btn-primary shadow-sm'
                    : 'bg-white/40 text-slate-700 hover:bg-white/75'
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isDone
                        ? 'zen-pill'
                        : 'bg-slate-200/70 text-slate-600'
                  }`}
                >
                  {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </div>
                <div className="min-w-0 w-full">
                  <div className="truncate text-[11px] font-bold sm:text-xs">
                    <span className="sm:hidden">{s.id}. {s.shortTitle ?? s.title}</span>
                    <span className="hidden sm:inline">{s.id}. {s.title}</span>
                  </div>
                  <div
                    className={`hidden truncate text-[10px] sm:block ${
                      isActive ? 'text-white/80' : 'text-slate-500'
                    }`}
                  >
                    {s.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 1: Intake & Clinical Notes */}
      {step === 1 && (
        <div className="space-y-4">
          {/* Returning Patient Search + Repeat Last Rx */}
          <div className="glass-panel rounded-2xl p-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative min-w-[210px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={patientQuery}
                  aria-label="Search returning patient"
                  aria-expanded={showPatientResults && matchingPatients.length > 0}
                  onFocus={() => setShowPatientResults(true)}
                  onBlur={() => {
                    if (patientBlurRef.current) clearTimeout(patientBlurRef.current);
                    patientBlurRef.current = setTimeout(() => setShowPatientResults(false), 180);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setShowPatientResults(false);
                  }}
                  onChange={(e) => {
                    setPatientQuery(e.target.value);
                    setShowPatientResults(true);
                  }}
                  placeholder="Search patient (Name / ID / Phone)"
                  className="w-full rounded-xl border border-slate-200/90 bg-white/80 py-1.5 pl-9 pr-3 text-sm focus:border-slate-400 focus:bg-white focus:outline-none"
                />
                {showPatientResults && matchingPatients.length > 0 && (
                  <div
                    role="listbox"
                    aria-label="Matching patients"
                    className="absolute left-0 right-0 top-full z-30 mt-1 max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur-md"
                  >
                    {matchingPatients.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          onSelectPatient(p);
                          setPatientQuery('');
                          setShowPatientResults(false);
                        }}
                        className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-2 text-left text-xs hover:bg-slate-50"
                      >
                        <div>
                          <div className="font-semibold text-slate-900">
                            {p.name}{' '}
                            <span className="font-normal text-slate-500">
                              ({p.age || '?'} / {p.sex || '?'})
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-500">
                            ID: {p.patientId || '—'} • Last: {p.lastDiagnosis || 'No diagnosis'}
                          </div>
                        </div>
                        <UserCheck className="zen-accent-text h-4 w-4" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {patientHistoryCount > 0 && onOpenHistory && (
                <button
                  type="button"
                  onClick={onOpenHistory}
                  className="zen-pill inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold shadow-xs transition hover:opacity-90"
                >
                  <History className="h-3.5 w-3.5" />
                  History ({patientHistoryCount})
                </button>
              )}

              {rx.patientRecordId && hasLastRxForCurrentPatient && (
                <button
                  type="button"
                  onClick={() => onRepeatLastRx(rx.patientRecordId)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-amber-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Repeat Last Rx
                </button>
              )}
            </div>
          </div>

          {/* Patient Details */}
          <section className="glass-panel rounded-2xl p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="zen-pill rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wide">
                Patient Details
              </span>
              <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-2">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-1.5">
                  <label className="text-xs font-semibold text-slate-600">Date</label>
                  <input
                    type="date"
                    value={rx.patient.date}
                    onChange={(e) => updatePatient({ date: e.target.value })}
                    className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1.5 text-xs font-medium focus:outline-none sm:w-auto sm:py-1"
                  />
                </div>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-1.5">
                  <label className="text-xs font-semibold text-slate-600">Time</label>
                  <input
                    type="time"
                    value={rx.patient.time ?? ''}
                    onChange={(e) => updatePatient({ time: e.target.value })}
                    className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1.5 text-xs font-medium focus:outline-none sm:w-auto sm:py-1"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <label className="mb-1 block text-xs font-semibold text-slate-600">Name</label>
                <input
                  type="text"
                  value={rx.patient.name}
                  onChange={(e) => updatePatient({ name: e.target.value })}
                  placeholder="Patient full name"
                  className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-600">Age</label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={rx.patient.age}
                  onChange={(e) => updatePatient({ age: e.target.value })}
                  placeholder="e.g. 34"
                  className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="mb-1 block text-xs font-semibold text-slate-600">Sex</label>
                <div className="flex gap-1.5">
                  {['M', 'F', 'Other'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => updatePatient({ sex: s })}
                      className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold transition ${
                        rx.patient.sex === s
                          ? 'zen-btn-primary border-transparent'
                          : 'border-slate-200/90 bg-white/70 text-slate-700 hover:bg-white'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-4">
                <label className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>Patient ID</span>
                  <button
                    type="button"
                    onClick={onGenerateNewPatientId}
                    className="zen-accent-text text-[11px] font-medium hover:underline"
                  >
                    Auto ID
                  </button>
                </label>
                <input
                  type="text"
                  value={rx.patient.patientId}
                  onChange={(e) => updatePatient({ patientId: e.target.value })}
                  placeholder="MHC-261203-001"
                  className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="mb-1 block text-xs font-semibold text-slate-600">DOB</label>
                <input
                  type="date"
                  value={rx.patient.dob}
                  onChange={(e) => updatePatient({ dob: e.target.value })}
                  className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1.5 text-xs focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="mb-1 block text-xs font-semibold text-slate-600">Phone</label>
                <input
                  type="tel"
                  inputMode="tel"
                  value={rx.patient.phone ?? ''}
                  onChange={(e) => updatePatient({ phone: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-8">
                <label className="mb-1 block text-xs font-semibold text-slate-600">Allergies</label>
                <div className="flex gap-1.5">
                  {['NKDA', 'Known', 'Unknown'].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => updatePatient({ allergiesStatus: status })}
                      className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold transition ${
                        rx.patient.allergiesStatus === status
                          ? status === 'Known'
                            ? 'border-red-600 bg-red-600 text-white'
                            : 'zen-btn-primary border-transparent'
                          : 'border-slate-200/90 bg-white/70 text-slate-700 hover:bg-white'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                {rx.patient.allergiesStatus === 'Known' && (
                  <input
                    type="text"
                    value={rx.patient.allergiesDetail}
                    onChange={(e) => updatePatient({ allergiesDetail: e.target.value })}
                    placeholder="Specify known allergy (e.g. Sulfa, Carbamazepine)..."
                    className="mt-1.5 w-full rounded-lg border border-red-300 bg-red-50/70 px-2.5 py-1 text-xs focus:outline-none"
                  />
                )}
              </div>
            </div>
          </section>

          {/* Diagnosis, Visit & Clinical Notes */}
          <section className="glass-panel space-y-3 rounded-2xl p-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="relative sm:col-span-8">
                <DiagnosisPicker
                  rx={rx}
                  onChange={onChange}
                  diagnosticSystem={diagnosticSystem}
                  printDiagnosisCodes={printDiagnosisCodes}
                />
              </div>

              <div className="sm:col-span-4">
                <label className="zen-pill mb-1 inline-block rounded-full px-3 py-0.5 text-xs font-bold uppercase tracking-wide">
                  Visit
                </label>
                <div className="mt-1 flex gap-1.5">
                  {['New', 'Review', 'F/U'].map((vt) => (
                    <button
                      key={vt}
                      type="button"
                      onClick={() => onChange({ ...rx, visitType: vt })}
                      className={`flex-1 rounded-lg border py-1.5 text-xs font-semibold transition ${
                        rx.visitType === vt
                          ? 'zen-btn-primary border-transparent'
                          : 'border-slate-200/90 bg-white/70 text-slate-700 hover:bg-white'
                      }`}
                    >
                      {vt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="zen-pill mb-1 inline-block rounded-full px-3 py-0.5 text-xs font-bold">
                Clinical Notes
              </label>
              <textarea
                rows={3}
                value={rx.clinicalNotes}
                onChange={(e) => onChange({ ...rx, clinicalNotes: e.target.value })}
                placeholder="MSE findings, chief complaints, sleep/appetite..."
                className="mt-1 w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
          </section>
        </div>
      )}

      {/* STEP 2: Rx Medication & Treatment Plan */}
      {step === 2 && (
        <div className="space-y-4">
          {rx.patient.allergiesStatus === 'Known' && (
            <div
              role="alert"
              className="flex items-center gap-2.5 rounded-2xl border border-red-300 bg-red-50/90 px-4 py-2.5 text-xs font-semibold text-red-800"
            >
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" />
              <span>
                Known Drug Allergy:{' '}
                <strong className="font-bold">
                  {rx.patient.allergiesDetail || 'Unspecified (please add details in Step 1)'}
                </strong>
              </span>
            </div>
          )}

          {(medWarnings.duplicates.length > 0 || medWarnings.classOverlaps.length > 0) && (
            <div
              role="status"
              className="space-y-1 rounded-2xl border border-amber-300 bg-amber-50/90 px-4 py-2.5 text-xs text-amber-900"
            >
              {medWarnings.duplicates.length > 0 && (
                <div className="flex items-center gap-2 font-semibold">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>Duplicate medication: {medWarnings.duplicates.join(', ')}</span>
                </div>
              )}
              {medWarnings.classOverlaps.map((ov) => (
                <div key={ov.category} className="flex items-center gap-2 font-semibold">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    Same class ({ov.category}): {ov.drugs.join(' + ')}
                  </span>
                </div>
              ))}
            </div>
          )}

          <section className="glass-panel rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="zen-accent-bar inline-flex items-center gap-2 rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <FileText className="h-3.5 w-3.5" />
                Rx Medication ({rx.medications.length})
              </div>
              <button
                type="button"
                onClick={addMedicationRow}
                className="zen-btn-primary inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold shadow-xs"
              >
                <Plus className="h-3.5 w-3.5" /> Add Medicine
              </button>
            </div>

            <div className="space-y-2.5">
              {rx.medications.map((med, idx) => (
                <MedicationRow
                  key={med.id}
                  item={med}
                  index={idx}
                  totalRows={rx.medications.length}
                  drugs={drugs}
                  onChange={(updated) => updateMedicationRow(idx, updated)}
                  onRemove={() => removeMedicationRow(idx)}
                  onMove={(dir) => moveMedicationRow(idx, dir)}
                  onSaveCustomDrug={onSaveCustomDrug}
                />
              ))}
            </div>
          </section>

          <section className="glass-panel rounded-2xl p-4">
            <label className="zen-pill mb-1 inline-block rounded-full px-3 py-0.5 text-xs font-bold">
              Treatment Plan
            </label>
            <textarea
              rows={3}
              value={rx.treatmentPlan}
              onChange={(e) => onChange({ ...rx, treatmentPlan: e.target.value })}
              placeholder="Pharmacotherapy plan, psychotherapy, psychoeducation..."
              className="mt-1 w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
            />
          </section>
        </div>
      )}

      {/* STEP 3: Investigations, Next Appointment, Instructions & Sign-off */}
      {step === 3 && (
        <div className="space-y-4">
          <section className="glass-panel grid grid-cols-1 gap-4 rounded-2xl p-4 sm:grid-cols-2">
            <div>
              <label className="zen-pill mb-1.5 inline-block rounded-full px-3 py-0.5 text-xs font-bold">
                Investigations / Referrals
              </label>
              <div className="mb-2 flex flex-wrap gap-1">
                {COMMON_INVESTIGATIONS.map((inv) => {
                  const currentTokens = rx.investigationsReferrals
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean);
                  const isSelected = currentTokens.some(
                    (t) => t.toLowerCase() === inv.toLowerCase()
                  );
                  return (
                    <button
                      key={inv}
                      type="button"
                      onClick={() => {
                        const nextTokens = isSelected
                          ? currentTokens.filter(
                              (t) => t.toLowerCase() !== inv.toLowerCase()
                            )
                          : [...currentTokens, inv];
                        onChange({
                          ...rx,
                          investigationsReferrals: nextTokens.join(', '),
                        });
                      }}
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition ${
                        isSelected
                          ? 'zen-btn-primary shadow-xs'
                          : 'border border-slate-200/90 bg-white/75 text-slate-700 hover:bg-white'
                      }`}
                    >
                      {inv}
                    </button>
                  );
                })}
              </div>
              <textarea
                rows={2}
                value={rx.investigationsReferrals}
                onChange={(e) =>
                  onChange({ ...rx, investigationsReferrals: e.target.value })
                }
                placeholder="Click chips above or type custom investigations / referrals..."
                className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="zen-pill mb-1 inline-block rounded-full px-3 py-0.5 text-xs font-bold">
                Next Appointment
              </label>
              <div className="mt-1 grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={rx.nextAppointmentDate}
                  onChange={(e) =>
                    onChange({ ...rx, nextAppointmentDate: e.target.value })
                  }
                  className="rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1.5 text-xs focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  value={rx.nextAppointmentTime}
                  onChange={(e) =>
                    onChange({ ...rx, nextAppointmentTime: e.target.value })
                  }
                  placeholder="e.g. 6:30 PM"
                  className="rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-xs focus:bg-white focus:outline-none"
                />
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  { label: '7 days', days: 7 },
                  { label: '15 days', days: 15 },
                  { label: '30 days', days: 30 },
                  { label: '60 days', days: 60 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() =>
                      onChange({
                        ...rx,
                        nextAppointmentDate: addDaysToIsoDate(rx.patient.date, opt.days),
                      })
                    }
                    className="zen-pill rounded-md px-2.5 py-1 text-[11px] font-semibold transition hover:opacity-85"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Consultation Charges */}
              <div className="mt-4 border-t border-slate-200/70 pt-3">
                <label className="zen-pill mb-1.5 inline-block rounded-full px-3 py-0.5 text-xs font-bold">
                  Consultation Charges (₹)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative w-32">
                    <span className="pointer-events-none absolute left-2.5 top-1.5 text-xs font-bold text-slate-400">
                      ₹
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={rx.charges ?? ''}
                      onChange={(e) => onChange({ ...rx, charges: e.target.value })}
                      placeholder="e.g. 500"
                      className="w-full rounded-lg border border-slate-200/90 bg-white/80 py-1.5 pl-6 pr-2.5 text-xs font-semibold focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {['300', '500', '700', '1000', 'Free'].map((fee) => (
                      <button
                        key={fee}
                        type="button"
                        onClick={() => onChange({ ...rx, charges: fee })}
                        className={`rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                          rx.charges === fee
                            ? 'zen-btn-primary shadow-xs'
                            : 'border border-slate-200/90 bg-white/75 text-slate-700 hover:bg-white'
                        }`}
                      >
                        {fee === 'Free' ? 'Free' : `₹${fee}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-panel space-y-3 rounded-2xl p-4">
            <div className="flex flex-wrap items-center gap-4">
              <span className="zen-pill rounded-full px-3 py-0.5 text-xs font-bold">
                Patient Instructions
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={rx.instructions.takeAsAdvised}
                  onChange={(e) =>
                    onChange({
                      ...rx,
                      instructions: { ...rx.instructions, takeAsAdvised: e.target.checked },
                    })
                  }
                  className="h-4 w-4 rounded accent-slate-700"
                />
                Take as advised
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={rx.instructions.doNotStopSuddenly}
                  onChange={(e) =>
                    onChange({
                      ...rx,
                      instructions: {
                        ...rx.instructions,
                        doNotStopSuddenly: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 rounded accent-slate-700"
                />
                Do not stop suddenly
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={rx.instructions.followUpAsScheduled}
                  onChange={(e) =>
                    onChange({
                      ...rx,
                      instructions: {
                        ...rx.instructions,
                        followUpAsScheduled: e.target.checked,
                      },
                    })
                  }
                  className="h-4 w-4 rounded accent-slate-700"
                />
                Follow up as scheduled
              </label>
            </div>
            <input
              type="text"
              value={rx.instructions.customInstruction}
              onChange={(e) =>
                onChange({
                  ...rx,
                  instructions: {
                    ...rx.instructions,
                    customInstruction: e.target.value,
                  },
                })
              }
              placeholder="Optional extra instruction (e.g. Avoid alcohol / Take after food)..."
              className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-xs focus:bg-white focus:outline-none"
            />
          </section>
        </div>
      )}

      {/* Step Navigation Footer */}
      <div className="glass-panel flex items-center justify-between rounded-2xl px-4 py-3">
        <button
          type="button"
          disabled={step === 1}
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white disabled:opacity-35"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back
        </button>

        <div className="text-xs font-semibold text-slate-500">
          Step {step} of 3
        </div>

        {step < 3 ? (
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            className="zen-btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-xs"
          >
            Next <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSave}
              className="zen-btn-primary inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold shadow-xs"
            >
              <Save className="h-3.5 w-3.5" /> Save Rx
            </button>
            <button
              type="button"
              onClick={onSaveAndPrint}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" /> Print / PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
