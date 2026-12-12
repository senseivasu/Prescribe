import { formatDisplayDate, formatDisplayTime } from '../../utils/rxUtils.js';

export const TIMING_COLUMNS = [
  { key: 'morning', en: 'Morn', ta: 'காலை' },
  { key: 'noon', en: 'Noon', ta: 'மதியம்' },
  { key: 'evening', en: 'Eve', ta: 'மாலை' },
  { key: 'night', en: 'Night', ta: 'இரவு' },
];

export function formatSexText(sex, compact = false) {
  if (sex === 'M') return compact ? 'M' : 'Male';
  if (sex === 'F') return compact ? 'F' : 'Female';
  if (sex === 'Other') return 'Other';
  return '—';
}

export function formatAllergiesText(status, detail, compact = false) {
  if (status === 'Known') {
    return detail ? `Known (${detail})` : 'Known';
  }
  if (status === 'Unknown') return 'Unknown';
  if (status === 'NKDA') {
    return compact ? 'NKDA' : 'NKDA (No Known Drug Allergies)';
  }
  return status || '—';
}

export function formatVisitTypeText(visitType, compact = false) {
  if (visitType === 'New') return compact ? 'New' : 'New Visit';
  if (visitType === 'Review') return compact ? 'Rev' : 'Review';
  if (visitType === 'F/U') return compact ? 'F/U' : 'Follow-up';
  return visitType || '—';
}

export function getActiveInstructionsList(instructions) {
  if (!instructions) return [];
  const items = [];
  if (instructions.takeAsAdvised) items.push('Take as advised');
  if (instructions.doNotStopSuddenly) items.push('Do not stop suddenly');
  if (instructions.followUpAsScheduled) items.push('Follow up as scheduled');
  return items;
}

export function formatPatientAgeDob(patient) {
  const age = patient?.age || '—';
  const dob = patient?.dob ? ` (${formatDisplayDate(patient.dob)})` : '';
  return `${age}${dob}`;
}

export function formatVisitDateTime(patient) {
  const dateStr = formatDisplayDate(patient?.date) || '—';
  const timeStr = patient?.time ? ` • ${formatDisplayTime(patient.time)}` : '';
  return `${dateStr}${timeStr}`;
}

export function formatNextAppointment(rx) {
  const dateStr = formatDisplayDate(rx?.nextAppointmentDate) || '—';
  const timeStr = rx?.nextAppointmentTime ? ` • ${formatDisplayTime(rx.nextAppointmentTime)}` : '';
  return `${dateStr}${timeStr}`;
}

export function getEnteredMedications(medications) {
  if (!Array.isArray(medications)) return [];
  return medications.filter(
    (m) =>
      m &&
      (m.medicineFormulation?.trim() ||
        m.strengthDosage?.trim() ||
        m.morning?.trim() ||
        m.noon?.trim() ||
        m.evening?.trim() ||
        m.night?.trim() ||
        m.days?.trim() ||
        m.qty?.trim())
  );
}
