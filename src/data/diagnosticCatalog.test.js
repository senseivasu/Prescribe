import { describe, expect, it } from 'vitest';
import {
  DIAGNOSTIC_SYSTEMS,
  getCatalogForSystem,
  getChaptersForSystem,
  resolveDiagnosisCode,
  searchDiagnoses,
} from './diagnosticCatalog.js';

describe('diagnosticCatalog', () => {
  it('provides non-empty, unique-id catalogs for DSM-5-TR, ICD-10-CM, and ICD-11', () => {
    for (const sys of DIAGNOSTIC_SYSTEMS) {
      const catalog = getCatalogForSystem(sys.id);
      const chapters = getChaptersForSystem(sys.id);
      expect(catalog.length).toBeGreaterThan(20);
      expect(chapters.length).toBeGreaterThan(3);

      const ids = new Set(catalog.map((d) => d.id));
      expect(ids.size).toBe(catalog.length);
    }
  });

  it('searches by acronym, code, and ? query shorthand', () => {
    const mdd = searchDiagnoses('dsm5tr', 'MDD');
    expect(mdd.queryMode).toBe(false);
    expect(mdd.items[0].name).toContain('Major Depressive Disorder');
    expect(mdd.items.some((d) => d.code === 'F32.9')).toBe(true);

    const queryResult = searchDiagnoses('dsm5tr', '? BPAD');
    expect(queryResult.queryMode).toBe(true);
    expect(queryResult.cleanQuery).toBe('BPAD');
    expect(queryResult.items[0].name).toContain('Bipolar I Disorder');

    const icd11 = searchDiagnoses('icd11', '6A70');
    expect(icd11.items[0].code).toBe('6A70');
  });

  it('resolves specifier code overrides accurately', () => {
    const mdd = getCatalogForSystem('dsm5tr').find((d) => d.id === 'dsm5tr-mdd-single');
    expect(resolveDiagnosisCode(mdd, [])).toBe('F32.9');
    expect(resolveDiagnosisCode(mdd, ['Moderate', 'With Anxious Distress'])).toBe('F32.1');
    expect(resolveDiagnosisCode(mdd, ['With Psychotic Features'])).toBe('F32.3');
  });

  it('includes Paranoid Schizophrenia, Catatonic Schizophrenia, and Catatonia across systems', () => {
    for (const sys of ['dsm5tr', 'icd10cm', 'icd11']) {
      expect(searchDiagnoses(sys, 'Paranoid Schizophrenia').items.length).toBeGreaterThan(0);
      expect(searchDiagnoses(sys, 'Catatonic Schizophrenia').items.length).toBeGreaterThan(0);
      expect(searchDiagnoses(sys, 'Catatonia').items.length).toBeGreaterThan(0);
    }
  });
});
