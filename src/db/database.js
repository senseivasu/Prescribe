import Dexie from 'dexie';

export const DEFAULT_CLINIC_PROFILE = {
  id: 'default',
  doctorName: 'Dr P.KASI KRISHNA RAJA',
  qualifications: 'MBBS DPM DNB MNAMS',
  designation: 'Senior Consultant Psychiatrist',
  regNo: '58445',
  clinicName: 'MENTAL HEALTH CENTER',
  address:
    'RPL plaza underground, Kalaimagal Kalvi Nilayam Rd, Kaikolar Thottam, Erode, Tamil Nadu 638001',
  phone: '0424-4057850',
  timings: '6 PM–10 PM',
  signatureDataUrl: '',
  diagnosticSystem: 'dsm5tr',
  printDiagnosisCodes: true,
};

class PrescribeDB extends Dexie {
  constructor() {
    super('MentalHealthCenterRxDB');
    this.version(1).stores({
      patients: 'id, patientId, name, phone, updatedAt',
      prescriptions: 'id, patientRecordId, patient.patientId, patient.name, patient.date, createdAt',
      customDrugs: 'id, generic, category',
      templates: 'id, name, diagnosis',
      settings: 'id',
    });
    this.version(2).stores({
      templates: null,
    });
  }
}

export const db = new PrescribeDB();

export async function getClinicProfile() {
  const existing = await db.settings.get('default');
  if (existing) return existing;
  await db.settings.put(DEFAULT_CLINIC_PROFILE);
  return DEFAULT_CLINIC_PROFILE;
}

export async function saveClinicProfile(profile) {
  await db.settings.put({ ...profile, id: 'default' });
}

export async function savePrescriptionAndPatient(rx) {
  const now = Date.now();
  const normalizedPid = rx.patient.patientId.trim();
  const normalizedName = rx.patient.name.trim();

  let patientRecordId = rx.patientRecordId;
  if (normalizedPid || normalizedName) {
    let existingPatient;
    if (patientRecordId) {
      existingPatient = await db.patients.get(patientRecordId);
    }
    if (!existingPatient && normalizedPid) {
      existingPatient = await db.patients.where('patientId').equals(normalizedPid).first();
    }

    const record = {
      id: existingPatient?.id ?? patientRecordId ?? crypto.randomUUID(),
      patientId: normalizedPid || existingPatient?.patientId || '',
      name: normalizedName || existingPatient?.name || '',
      age: rx.patient.age,
      dob: rx.patient.dob,
      sex: rx.patient.sex,
      allergiesStatus: rx.patient.allergiesStatus,
      allergiesDetail: rx.patient.allergiesDetail,
      phone: rx.patient.phone ?? existingPatient?.phone ?? '',
      lastDiagnosis: rx.diagnosis,
      lastVisitDate: rx.patient.date,
      updatedAt: now,
    };
    await db.patients.put(record);
    patientRecordId = record.id;
  }

  const savedRx = {
    ...rx,
    patientRecordId,
    updatedAt: now,
  };
  await db.prescriptions.put(savedRx);
  return savedRx;
}

export async function getNextDailyPatientSequence(dateIso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso ?? '');
  const prefix = match ? `MHC-${match[1].slice(-2)}${match[2]}${match[3]}-` : null;

  const dayPrescriptions = await db.prescriptions.where('patient.date').equals(dateIso).toArray();
  let maxSeq = 0;

  const extractSeq = (pid) => {
    if (!pid || !prefix || !pid.startsWith(prefix)) return 0;
    const num = Number(pid.slice(prefix.length));
    return Number.isInteger(num) && num > 0 ? num : 0;
  };

  for (const rx of dayPrescriptions) {
    maxSeq = Math.max(maxSeq, extractSeq(rx.patient?.patientId));
  }

  if (prefix) {
    const matchingPatients = await db.patients.where('patientId').startsWith(prefix).toArray();
    for (const p of matchingPatients) {
      maxSeq = Math.max(maxSeq, extractSeq(p.patientId));
    }
  }

  return Math.max(maxSeq, dayPrescriptions.length) + 1;
}

export async function exportAllData() {
  const [patients, prescriptions, customDrugs, settings] = await Promise.all([
    db.patients.toArray(),
    db.prescriptions.toArray(),
    db.customDrugs.toArray(),
    db.settings.toArray(),
  ]);
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    patients,
    prescriptions,
    customDrugs,
    settings,
  };
}

export async function importAllData(payload, { mode = 'merge' } = {}) {
  if (!payload || payload.version !== 1) {
    throw new Error('Invalid backup file format.');
  }
  const arrayKeys = ['patients', 'prescriptions', 'customDrugs', 'settings'];
  for (const key of arrayKeys) {
    if (payload[key] !== undefined && !Array.isArray(payload[key])) {
      throw new Error(`Invalid backup data: "${key}" must be an array.`);
    }
  }

  await db.transaction(
    'rw',
    [db.patients, db.prescriptions, db.customDrugs, db.settings],
    async () => {
      if (mode === 'replace') {
        await Promise.all([
          db.patients.clear(),
          db.prescriptions.clear(),
          db.customDrugs.clear(),
          db.settings.clear(),
        ]);
      }
      if (payload.patients?.length) await db.patients.bulkPut(payload.patients);
      if (payload.prescriptions?.length) await db.prescriptions.bulkPut(payload.prescriptions);
      if (payload.customDrugs?.length) await db.customDrugs.bulkPut(payload.customDrugs);
      if (payload.settings?.length) await db.settings.bulkPut(payload.settings);
    }
  );
}
