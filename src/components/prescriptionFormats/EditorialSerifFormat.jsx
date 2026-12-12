import {
  TIMING_COLUMNS,
  formatAllergiesText,
  formatNextAppointment,
  formatPatientAgeDob,
  formatSexText,
  formatVisitDateTime,
  formatVisitTypeText,
  getActiveInstructionsList,
  getEnteredMedications,
} from './formatHelpers.js';
import { formatDiagnosesString, getEffectiveDiagnoses } from '../../utils/rxUtils.js';

const MIN_MED_ROWS = 5;

export function EditorialSerifFormat({ rx, clinic }) {
  const meds = getEnteredMedications(rx.medications);
  const effectiveDiagnoses = getEffectiveDiagnoses(rx);
  const diagnosisDisplay =
    effectiveDiagnoses.length > 0
      ? formatDiagnosesString(effectiveDiagnoses, {
          includeCodes: clinic?.printDiagnosisCodes ?? true,
        })
      : rx.diagnosis;
  const displayRows = Array.from(
    { length: Math.max(MIN_MED_ROWS, meds.length) },
    (_, i) => meds[i] ?? null
  );
  const instructions = getActiveInstructionsList(rx.instructions);

  return (
    <div
      id="a4-prescription-sheet"
      className="mx-auto flex w-[210mm] min-h-[297mm] flex-col justify-between bg-white px-9 py-7 text-slate-900 shadow-lg print:m-0 print:shadow-none"
      style={{ fontFamily: "'Inter', 'Noto Sans Tamil', sans-serif" }}
    >
      <div className="space-y-5">
        {/* Editorial Masthead */}
        <header className="flex items-end justify-between border-b border-slate-300 pb-4">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              {clinic.clinicName}
            </div>
            <h1
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              {clinic.doctorName}
            </h1>
            <p className="mt-0.5 text-[11px] text-slate-600">
              {clinic.qualifications} • {clinic.designation} • Reg. No.{' '}
              <span className="font-semibold text-slate-900">{clinic.regNo}</span>
            </p>
          </div>

          <div className="max-w-[250px] text-right text-[10.5px] leading-relaxed text-slate-600">
            <div>{clinic.address}</div>
            <div className="font-semibold text-slate-800">
              {clinic.phone} • {clinic.timings}
            </div>
          </div>
        </header>

        {/* Hairline Key-Value Patient Strip */}
        <section className="grid grid-cols-4 gap-x-4 gap-y-2.5 border-b border-slate-200 pb-4 text-[11px]">
          <div>
            <div className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
              Patient
            </div>
            <div className="mt-0.5 font-bold text-slate-900">{rx.patient.name || '—'}</div>
            {rx.patient.phone && (
              <div className="text-[10px] text-slate-500">{rx.patient.phone}</div>
            )}
          </div>
          <div>
            <div className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
              Age / DOB &amp; Sex
            </div>
            <div className="mt-0.5 font-semibold text-slate-800">
              {formatPatientAgeDob(rx.patient)} • {formatSexText(rx.patient.sex)}
            </div>
          </div>
          <div>
            <div className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
              Patient ID &amp; Visit
            </div>
            <div className="mt-0.5 font-semibold text-slate-800">
              <span className="font-mono">{rx.patient.patientId || '—'}</span> •{' '}
              {formatVisitTypeText(rx.visitType)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
              Date &amp; Time
            </div>
            <div className="mt-0.5 font-semibold text-slate-800">
              {formatVisitDateTime(rx.patient)}
            </div>
          </div>

          <div className="col-span-4 flex flex-wrap items-baseline justify-between gap-4 border-t border-slate-100 pt-2">
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
                Diagnosis:{' '}
              </span>
              <span
                className="text-sm font-bold italic text-slate-900"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                {diagnosisDisplay || '—'}
              </span>
            </div>
            <div>
              <span className="text-[9px] font-semibold uppercase tracking-widest text-slate-400">
                Allergies:{' '}
              </span>
              <span className="font-semibold text-slate-800">
                {formatAllergiesText(rx.patient.allergiesStatus, rx.patient.allergiesDetail)}
              </span>
            </div>
          </div>
        </section>

        {/* Open-Air Horizontal-Rule Medication Table */}
        <section>
          <div className="mb-2 flex items-center gap-2">
            <span className="inline-flex items-center text-slate-900" aria-label="Rx">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4.5 18V5H10.5C13.2 5 14.8 6.4 14.8 8.7C14.8 10.9 13.3 12.2 10.7 12.3L19 20.5M4.5 12.3H10.5M19 13.5L13.2 20.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Prescription
            </span>
          </div>

          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b-2 border-slate-800 text-center text-[9.5px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="w-7 py-2 text-left">#</th>
                <th className="px-2 py-2 text-left">Medicine &amp; Formulation</th>
                <th className="w-24 px-1.5 py-2">Strength</th>
                {TIMING_COLUMNS.map((col) => (
                  <th key={col.key} className="w-13 px-1 py-1.5">
                    <div className="text-slate-700">{col.en}</div>
                    <div className="text-[9px] font-normal normal-case text-slate-500">
                      ({col.ta})
                    </div>
                  </th>
                ))}
                <th className="w-11 px-1 py-2">Days</th>
                <th className="w-11 px-1 py-2 text-right">Qty</th>
              </tr>
            </thead>
            <tbody>
              {displayRows.map((med, i) =>
                med ? (
                  <tr key={med.id ?? i} className="border-b border-slate-200">
                    <td className="py-2.5 text-[11px] text-slate-400">{i + 1}.</td>
                    <td className="px-2 py-2.5 font-semibold text-slate-900">
                      {med.medicineFormulation || '—'}
                    </td>
                    <td className="px-1.5 py-2.5 text-center text-[11px] text-slate-600">
                      {med.strengthDosage || '—'}
                    </td>
                    {TIMING_COLUMNS.map((col) => (
                      <td
                        key={col.key}
                        className="px-1 py-2.5 text-center font-semibold text-slate-900"
                      >
                        {med[col.key] || '—'}
                      </td>
                    ))}
                    <td className="px-1 py-2.5 text-center text-[11px] text-slate-600">
                      {med.days || '—'}
                    </td>
                    <td className="px-1 py-2.5 text-right font-bold text-slate-900">
                      {med.qty || '—'}
                    </td>
                  </tr>
                ) : (
                  <tr key={`placeholder-${i}`} className="border-b border-slate-200">
                    <td className="py-2.5 text-[11px] text-slate-300">{i + 1}.</td>
                    <td className="px-2 py-2.5">&nbsp;</td>
                    <td className="px-1.5 py-2.5" />
                    {TIMING_COLUMNS.map((col) => (
                      <td key={col.key} className="px-1 py-2.5" />
                    ))}
                    <td className="px-1 py-2.5" />
                    <td className="px-1 py-2.5" />
                  </tr>
                )
              )}
            </tbody>
          </table>
        </section>

        {/* 3-Column Clinical Grid */}
        <section className="grid grid-cols-3 gap-5 pt-2 text-[11px]">
          <div className="border-t border-slate-200 pt-2.5">
            <div className="text-[9.5px] font-semibold uppercase tracking-widest text-slate-400">
              Clinical Notes
            </div>
            <p className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-800">
              {rx.clinicalNotes || '—'}
            </p>
          </div>
          <div className="border-t border-slate-200 pt-2.5">
            <div className="text-[9.5px] font-semibold uppercase tracking-widest text-slate-400">
              Treatment Plan
            </div>
            <p className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-800">
              {rx.treatmentPlan || '—'}
            </p>
          </div>
          <div className="border-t border-slate-200 pt-2.5">
            <div className="text-[9.5px] font-semibold uppercase tracking-widest text-slate-400">
              Investigations / Referrals
            </div>
            <p className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-800">
              {rx.investigationsReferrals || '—'}
            </p>
          </div>
        </section>
      </div>

      {/* Editorial Footer */}
      <footer className="mt-6 space-y-3 border-t border-slate-300 pt-3.5 text-[11px]">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <span className="text-[9.5px] font-semibold uppercase tracking-widest text-slate-400">
              Instructions:{' '}
            </span>
            <span className="font-medium text-slate-800">
              {instructions.length > 0 ? instructions.join(' • ') : '—'}
            </span>
          </div>
          <div className="shrink-0">
            <span className="text-[9.5px] font-semibold uppercase tracking-widest text-slate-400">
              Next Appointment:{' '}
            </span>
            <span className="font-bold text-slate-900">{formatNextAppointment(rx)}</span>
          </div>
        </div>

        {rx.instructions?.customInstruction && (
          <p className="text-slate-700">
            <span className="font-semibold text-slate-900">Note: </span>
            {rx.instructions.customInstruction}
          </p>
        )}

        <div className="flex items-end justify-between pt-2">
          <div className="text-[10px] italic text-slate-400">
            Ψ {clinic.clinicName}
            {rx.charges ? (
              <span className="not-italic font-semibold text-slate-600">
                {' '}
                • Fee: {rx.charges === 'Free' ? 'Free' : `₹${rx.charges}`}
              </span>
            ) : null}
          </div>
          <div className="flex flex-col items-center">
            {clinic.signatureDataUrl ? (
              <img
                src={clinic.signatureDataUrl}
                alt="Doctor Signature"
                className="mb-1 h-9 max-w-[150px] object-contain"
              />
            ) : rx.signatureText ? (
              <span
                className="mb-1 text-base italic font-semibold text-slate-900"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                {rx.signatureText}
              </span>
            ) : (
              <div className="h-7" />
            )}
            <div className="w-44 border-t border-slate-600 pt-1 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-600">
              {clinic.doctorName}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
