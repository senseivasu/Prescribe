const FRACTION_MAP = {
  '¼': 0.25,
  '½': 0.5,
  '¾': 0.75,
  '1¼': 1.25,
  '1½': 1.5,
  '2½': 2.5,
};

/**
 * Parses a dose cell like "1", "0", "½", "1½", "0.5", or "1-2" -> numeric value.
 * Returns null for non-numeric strings such as "SOS" or "PRN".
 */
export function parseDoseValue(raw) {
  const trimmed = String(raw ?? '').trim();
  if (!trimmed) return 0;
  if (trimmed in FRACTION_MAP) return FRACTION_MAP[trimmed];

  if (/^\d+\s+\d+\/\d+$/.test(trimmed)) {
    const [whole, frac] = trimmed.split(/\s+/);
    const [num, den] = frac.split('/').map(Number);
    if (den) return Number(whole) + num / den;
  }
  if (/^\d+\/\d+$/.test(trimmed)) {
    const [num, den] = trimmed.split('/').map(Number);
    if (den) return num / den;
  }

  const unicodeMatch = trimmed.match(/^(\d+)([¼½¾])$/);
  if (unicodeMatch) {
    return Number(unicodeMatch[1]) + (FRACTION_MAP[unicodeMatch[2]] ?? 0);
  }

  const num = Number(trimmed);
  if (!Number.isNaN(num) && Number.isFinite(num) && num >= 0) {
    return num;
  }
  return null;
}

/**
 * Calculates total quantity from Morning, Noon, Evening, Night and Days.
 */
export function calculateMedicationQty(item) {
  const daysNum = Number(item.days.trim());
  if (!item.days.trim() || Number.isNaN(daysNum) || daysNum <= 0) {
    return '';
  }

  const slots = [item.morning, item.noon, item.evening, item.night];
  const hasAnySlot = slots.some((s) => s.trim() !== '');
  if (!hasAnySlot) return '';

  let dailyTotal = 0;
  let hasNumericDose = false;

  for (const slot of slots) {
    if (!slot.trim()) continue;
    const parsed = parseDoseValue(slot);
    if (parsed === null) continue;
    if (parsed > 0) hasNumericDose = true;
    dailyTotal += parsed;
  }

  if (!hasNumericDose || dailyTotal <= 0) return '';

  return String(Math.ceil(dailyTotal * daysNum));
}

export function calculateAgeFromDob(dob, referenceDate = new Date()) {
  if (!dob) return '';
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return '';

  let years = referenceDate.getFullYear() - birth.getFullYear();
  const monthDiff = referenceDate.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && referenceDate.getDate() < birth.getDate())) {
    years -= 1;
  }
  if (years < 0) return '';
  if (years === 0) {
    const months =
      (referenceDate.getFullYear() - birth.getFullYear()) * 12 +
      (referenceDate.getMonth() - birth.getMonth());
    return months <= 0 ? '<1m' : `${months}m`;
  }
  return String(years);
}

export function getTodayIsoDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCurrentTime24() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function formatDisplayTime(time24) {
  if (!time24) return '';
  const parts = time24.split(':');
  if (parts.length < 2) return time24;
  const h = Number(parts[0]);
  const m = parts[1];
  if (Number.isNaN(h)) return time24;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${m} ${period}`;
}

export function addDaysToIsoDate(isoDate, daysToAdd) {
  const base = isoDate ? new Date(isoDate + 'T00:00:00') : new Date();
  if (Number.isNaN(base.getTime())) return getTodayIsoDate();
  base.setDate(base.getDate() + daysToAdd);
  const y = base.getFullYear();
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDisplayDate(isoDate) {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function generatePatientId(seqNumber = 1, dateIso = '') {
  let yy;
  let mm;
  let dd;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso);
  if (match) {
    yy = match[1].slice(-2);
    mm = match[2];
    dd = match[3];
  } else {
    const now = new Date();
    yy = String(now.getFullYear()).slice(-2);
    mm = String(now.getMonth() + 1).padStart(2, '0');
    dd = String(now.getDate()).padStart(2, '0');
  }
  const seq = String(seqNumber).padStart(3, '0');
  return `MHC-${yy}${mm}${dd}-${seq}`;
}

/**
 * Checks entered medications for duplicate drugs or same-therapeutic-class overlaps.
 */
export function detectMedicationWarnings(medications, drugs) {
  const duplicates = [];
  const seenLabels = new Map();
  const categoryMap = new Map();

  for (const med of medications ?? []) {
    const raw = (med.medicineFormulation ?? '').trim();
    if (!raw) continue;

    const matchedDrug = drugs.find((d) =>
      raw.toLowerCase().includes(d.generic.toLowerCase())
    );
    const key = matchedDrug ? matchedDrug.generic.toLowerCase() : raw.toLowerCase();
    const displayName = matchedDrug ? matchedDrug.generic : raw;

    const prevCount = seenLabels.get(key) ?? 0;
    if (prevCount === 1) {
      duplicates.push(displayName);
    }
    seenLabels.set(key, prevCount + 1);

    if (matchedDrug?.category && matchedDrug.category !== 'Custom') {
      const list = categoryMap.get(matchedDrug.category) ?? [];
      if (!list.includes(displayName)) {
        list.push(displayName);
        categoryMap.set(matchedDrug.category, list);
      }
    }
  }

  const classOverlaps = [];
  for (const [category, list] of categoryMap.entries()) {
    if (list.length > 1) {
      classOverlaps.push({ category, drugs: list });
    }
  }

  return { duplicates, classOverlaps };
}

export function createEmptyMedicationRow(no) {
  return {
    id: crypto.randomUUID(),
    no,
    medicineFormulation: '',
    strengthDosage: '',
    morning: '',
    noon: '',
    evening: '',
    night: '',
    days: '',
    qty: '',
    qtyManual: false,
  };
}

export const DEFAULT_INSTRUCTIONS = {
  takeAsAdvised: true,
  doNotStopSuddenly: true,
  followUpAsScheduled: true,
  customInstruction: '',
};

export function createBlankPrescription(patientId) {
  const now = Date.now();
  return {
    id: crypto.randomUUID(),
    patient: {
      date: getTodayIsoDate(),
      time: getCurrentTime24(),
      name: '',
      age: '',
      sex: '',
      patientId,
      dob: '',
      allergiesStatus: 'NKDA',
      allergiesDetail: '',
      phone: '',
    },
    diagnosis: '',
    diagnoses: [],
    visitType: 'New',
    medications: [createEmptyMedicationRow(1)],
    clinicalNotes: '',
    treatmentPlan: '',
    investigationsReferrals: '',
    nextAppointmentDate: '',
    nextAppointmentTime: '',
    charges: '',
    instructions: { ...DEFAULT_INSTRUCTIONS },
    signatureText: '',
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Finds all prescriptions belonging to a patient (matching by patientRecordId or normalized patientId),
 * deduplicated and sorted newest-first by visit date then createdAt.
 */
export function getPatientPrescriptions(prescriptions, { patientRecordId, patientId } = {}) {
  const normalizedPid = (patientId ?? '').trim().toLowerCase();
  if (!patientRecordId && !normalizedPid) return [];

  const seen = new Set();
  const matched = [];

  for (const item of prescriptions ?? []) {
    if (!item || seen.has(item.id)) continue;
    const matchesRecord = Boolean(patientRecordId && item.patientRecordId === patientRecordId);
    const itemPid = (item.patient?.patientId ?? '').trim().toLowerCase();
    const matchesPid = Boolean(normalizedPid && itemPid && itemPid === normalizedPid);

    if (matchesRecord || matchesPid) {
      seen.add(item.id);
      matched.push(item);
    }
  }

  return matched.sort((a, b) => {
    const dateA = a.patient?.date ?? '';
    const dateB = b.patient?.date ?? '';
    if (dateA !== dateB) return dateB.localeCompare(dateA);
    return (b.createdAt ?? 0) - (a.createdAt ?? 0);
  });
}

/**
 * Formats a medication row's 4-slot regimen (Morning-Noon-Evening-Night) and duration/qty summary.
 */
export function formatMedicationRegimen(med) {
  if (!med) return '';
  const slots = [med.morning, med.noon, med.evening, med.night].map((s) =>
    (s ?? '').trim() || '0'
  );
  const hasAnySlot = [med.morning, med.noon, med.evening, med.night].some(
    (s) => (s ?? '').trim() !== ''
  );
  const parts = [];
  if (hasAnySlot) parts.push(slots.join('-'));
  if ((med.days ?? '').trim()) parts.push(`${med.days.trim()}d`);
  if ((med.qty ?? '').trim()) parts.push(`Qty ${med.qty.trim()}`);
  return parts.join(' • ');
}

/**
 * Formats a single structured diagnosis entry.
 * Example: "F32.1 Major Depressive Disorder, Single Episode (Moderate, With Anxious Distress) ?"
 */
export function formatSingleDiagnosis(item, { includeCodes = true } = {}) {
  if (!item) return '';
  const name = (item.name ?? '').trim();
  if (!name) return '';
  const codePart = includeCodes && item.code ? `${item.code} ` : '';
  const specList = Array.isArray(item.specifiers) ? item.specifiers.filter(Boolean) : [];
  const specPart = specList.length > 0 ? ` (${specList.join(', ')})` : '';
  const suffix = item.provisional ? ' ?' : '';
  return `${codePart}${name}${specPart}${suffix}`;
}

/**
 * Formats an array of structured diagnoses into a semicolon-separated display string.
 */
export function formatDiagnosesString(diagnoses, { includeCodes = true } = {}) {
  if (!Array.isArray(diagnoses) || diagnoses.length === 0) return '';
  return diagnoses
    .map((d) => formatSingleDiagnosis(d, { includeCodes }))
    .filter(Boolean)
    .join('; ');
}

/**
 * Returns structured diagnoses for a prescription, falling back to parsing legacy `rx.diagnosis` strings.
 */
export function getEffectiveDiagnoses(rx) {
  if (Array.isArray(rx?.diagnoses) && rx.diagnoses.length > 0) {
    return rx.diagnoses;
  }
  const raw = (rx?.diagnosis ?? '').trim();
  if (!raw) return [];
  return raw
    .split(/\s*;\s*/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part, idx) => {
      const startsWithQ = part.startsWith('?');
      const endsWithQ = /\s*\?$/.test(part);
      const provisional = startsWithQ || endsWithQ;
      let clean = part;
      if (startsWithQ) clean = clean.slice(1).trim();
      if (endsWithQ) clean = clean.replace(/\s*\?$/, '').trim();

      const codeMatch = /^([A-Z]\d[A-Z0-9.]{1,7})\s+(.+)$/.exec(clean);
      const code = codeMatch ? codeMatch[1] : '';
      const name = codeMatch ? codeMatch[2].trim() : clean;

      return {
        uid: `legacy-${idx}-${clean}`,
        catalogId: null,
        system: 'legacy',
        code,
        name,
        specifiers: [],
        provisional,
        custom: true,
      };
    });
}
