import { describe, expect, it } from 'vitest';
import {
  addDaysToIsoDate,
  calculateAgeFromDob,
  calculateMedicationQty,
  detectMedicationWarnings,
  formatDiagnosesString,
  formatDisplayDate,
  formatDisplayTime,
  formatMedicationRegimen,
  formatSingleDiagnosis,
  generatePatientId,
  getEffectiveDiagnoses,
  getPatientPrescriptions,
  parseDoseValue,
} from './rxUtils.js';

describe('rxUtils', () => {
  it('parses numeric, unicode fraction, and ASCII fraction doses', () => {
    expect(parseDoseValue('1')).toBe(1);
    expect(parseDoseValue('0')).toBe(0);
    expect(parseDoseValue('½')).toBe(0.5);
    expect(parseDoseValue('1½')).toBe(1.5);
    expect(parseDoseValue('1/2')).toBe(0.5);
    expect(parseDoseValue('SOS')).toBeNull();
  });

  it('auto-calculates medication Qty from Morning/Noon/Evening/Night and Days', () => {
    expect(
      calculateMedicationQty({
        morning: '1',
        noon: '0',
        evening: '0',
        night: '1',
        days: '14',
      })
    ).toBe('28');

    expect(
      calculateMedicationQty({
        morning: '½',
        noon: '0',
        evening: '0',
        night: '½',
        days: '15',
      })
    ).toBe('15');

    expect(
      calculateMedicationQty({
        morning: '0',
        noon: '0',
        evening: '0',
        night: '½',
        days: '7',
      })
    ).toBe('4');

    expect(
      calculateMedicationQty({
        morning: 'SOS',
        noon: '',
        evening: '',
        night: '',
        days: '7',
      })
    ).toBe('');
  });

  it('calculates age from DOB accurately', () => {
    const ref = new Date('2026-12-03T00:00:00');
    expect(calculateAgeFromDob('1990-05-10', ref)).toBe('36');
    expect(calculateAgeFromDob('1990-12-20', ref)).toBe('35');
  });

  it('formats and offsets ISO dates and times', () => {
    expect(formatDisplayDate('2026-12-03')).toBe('03/12/2026');
    expect(addDaysToIsoDate('2026-12-03', 14)).toBe('2026-12-17');
    expect(formatDisplayTime('21:05')).toBe('9:05 PM');
    expect(formatDisplayTime('09:30')).toBe('9:30 AM');
  });

  it('generates patient IDs using the provided ISO date', () => {
    expect(generatePatientId(4, '2026-12-03')).toBe('MHC-261203-004');
  });

  it('detects duplicate medications and same-class overlaps', () => {
    const catalog = [
      { generic: 'Escitalopram', category: 'SSRI' },
      { generic: 'Sertraline', category: 'SSRI' },
      { generic: 'Clonazepam', category: 'Benzodiazepine' },
    ];
    const warnings = detectMedicationWarnings(
      [
        { medicineFormulation: 'Tab. Escitalopram (Nexito)' },
        { medicineFormulation: 'Tab. Escitalopram (Nexito)' },
        { medicineFormulation: 'Tab. Sertraline (Serlift)' },
        { medicineFormulation: 'Tab. Clonazepam (Lonazep)' },
      ],
      catalog
    );
    expect(warnings.duplicates).toEqual(['Escitalopram']);
    expect(warnings.classOverlaps).toEqual([
      { category: 'SSRI', drugs: ['Escitalopram', 'Sertraline'] },
    ]);
  });

  it('matches, deduplicates, and sorts patient prescriptions newest-first', () => {
    const list = [
      {
        id: 'rx-1',
        patientRecordId: 'pat-1',
        patient: { patientId: 'MHC-261201-001', date: '2026-12-01' },
        createdAt: 1000,
      },
      {
        id: 'rx-2',
        patientRecordId: 'pat-other',
        patient: { patientId: 'MHC-261205-002', date: '2026-12-05' },
        createdAt: 2000,
      },
      {
        id: 'rx-3',
        patientRecordId: '',
        patient: { patientId: 'mhc-261201-001', date: '2026-12-10' },
        createdAt: 3000,
      },
      {
        id: 'rx-4',
        patientRecordId: 'pat-1',
        patient: { patientId: 'MHC-261201-001', date: '2026-12-10' },
        createdAt: 4000,
      },
    ];

    const matched = getPatientPrescriptions(list, {
      patientRecordId: 'pat-1',
      patientId: 'MHC-261201-001',
    });

    expect(matched.map((r) => r.id)).toEqual(['rx-4', 'rx-3', 'rx-1']);
    expect(getPatientPrescriptions(list, {})).toEqual([]);
  });

  it('formats medication regimen summary cleanly', () => {
    expect(
      formatMedicationRegimen({
        morning: '1',
        noon: '',
        evening: '0',
        night: '1',
        days: '15',
        qty: '30',
      })
    ).toBe('1-0-0-1 • 15d • Qty 30');

    expect(
      formatMedicationRegimen({
        morning: '',
        noon: '',
        evening: '',
        night: '',
        days: '',
        qty: '',
      })
    ).toBe('');
  });

  it('formats structured diagnoses with codes, specifiers, and ? query prefix', () => {
    const items = [
      {
        uid: '1',
        code: 'F32.1',
        name: 'Major Depressive Disorder, Single Episode',
        specifiers: ['Moderate', 'With Anxious Distress'],
        provisional: false,
      },
      {
        uid: '2',
        code: 'F31.9',
        name: 'Bipolar I Disorder',
        specifiers: [],
        provisional: true,
      },
    ];

    expect(formatSingleDiagnosis(items[0], { includeCodes: true })).toBe(
      'F32.1 Major Depressive Disorder, Single Episode (Moderate, With Anxious Distress)'
    );
    expect(formatDiagnosesString(items, { includeCodes: true })).toBe(
      'F32.1 Major Depressive Disorder, Single Episode (Moderate, With Anxious Distress); F31.9 Bipolar I Disorder ?'
    );
    expect(formatDiagnosesString(items, { includeCodes: false })).toBe(
      'Major Depressive Disorder, Single Episode (Moderate, With Anxious Distress); Bipolar I Disorder ?'
    );
  });

  it('falls back to parsing legacy diagnosis strings including ? suffix and code', () => {
    const legacy = getEffectiveDiagnoses({
      diagnosis: 'F32.1 Major Depressive Disorder (MDD); Bipolar Affective Disorder ?',
    });
    expect(legacy).toHaveLength(2);
    expect(legacy[0].code).toBe('F32.1');
    expect(legacy[0].name).toBe('Major Depressive Disorder (MDD)');
    expect(legacy[0].provisional).toBe(false);
    expect(legacy[1].name).toBe('Bipolar Affective Disorder');
    expect(legacy[1].provisional).toBe(true);
    expect(formatDiagnosesString(legacy, { includeCodes: false })).toBe(
      'Major Depressive Disorder (MDD); Bipolar Affective Disorder ?'
    );
  });

  it('handles boundary and invalid inputs safely without NaN or exceptions', () => {
    expect(parseDoseValue(null)).toBe(0);
    expect(parseDoseValue(undefined)).toBe(0);
    expect(parseDoseValue('')).toBe(0);
    expect(parseDoseValue('   ')).toBe(0);
    expect(parseDoseValue('NaN')).toBeNull();

    expect(
      calculateMedicationQty({ morning: '1', noon: '0', evening: '0', night: '1', days: '0' })
    ).toBe('');
    expect(
      calculateMedicationQty({ morning: '-1', noon: '0', evening: '0', night: '0', days: '10' })
    ).toBe('');

    expect(formatDiagnosesString(null)).toBe('');
    expect(formatDiagnosesString([])).toBe('');
    expect(formatSingleDiagnosis({ name: '   ', provisional: true })).toBe('');
    expect(getEffectiveDiagnoses(null)).toEqual([]);
    expect(getEffectiveDiagnoses({ diagnosis: '   ' })).toEqual([]);
  });
});
