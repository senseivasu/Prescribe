import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_CLINIC_PROFILE,
  db,
  exportAllData,
  getClinicProfile,
  getNextDailyPatientSequence,
  importAllData,
  savePrescriptionAndPatient,
} from './database.js';
import { createBlankPrescription } from '../utils/rxUtils.js';

describe('database', () => {
  it('initializes default clinic profile and saves/exports/imports prescriptions', async () => {
    const profile = await getClinicProfile();
    expect(profile.doctorName).toBe(DEFAULT_CLINIC_PROFILE.doctorName);
    expect(profile.regNo).toBe('58445');

    const rx = createBlankPrescription('MHC-261203-001');
    rx.patient.name = 'Arun Kumar';
    rx.patient.age = '34';
    rx.patient.sex = 'M';
    rx.diagnosis = 'Major Depressive Disorder (MDD)';
    rx.medications[0].medicineFormulation = 'Tab. Escitalopram (Nexito) - Oral';
    rx.medications[0].strengthDosage = '10 mg';
    rx.medications[0].morning = '1';
    rx.medications[0].days = '14';
    rx.medications[0].qty = '14';

    const saved = await savePrescriptionAndPatient(rx);
    expect(saved.patientRecordId).toBeTruthy();

    const backup = await exportAllData();
    expect(backup.patients.length).toBeGreaterThanOrEqual(1);
    expect(backup.prescriptions.length).toBeGreaterThanOrEqual(1);

    await importAllData(backup);
  });

  it('avoids sequence collisions after deletions and supports replace-mode restore', async () => {
    const rx1 = createBlankPrescription('MHC-261205-001');
    rx1.patient.date = '2026-12-05';
    rx1.patient.name = 'Patient One';
    const rx2 = createBlankPrescription('MHC-261205-002');
    rx2.patient.date = '2026-12-05';
    rx2.patient.name = 'Patient Two';

    await savePrescriptionAndPatient(rx1);
    await savePrescriptionAndPatient(rx2);
    await db.prescriptions.delete(rx1.id);

    const nextSeq = await getNextDailyPatientSequence('2026-12-05');
    expect(nextSeq).toBe(3);

    const snapshot = await exportAllData();
    await importAllData(
      { ...snapshot, patients: [], prescriptions: [rx2] },
      { mode: 'replace' }
    );
    expect(await db.patients.count()).toBe(0);
    expect(await db.prescriptions.count()).toBe(1);
  });
});
