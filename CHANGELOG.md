# Changelog

All notable changes to **Prescribe** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.1.0] - 2026-12-13

### Added
- **Multi-System Psychiatric Diagnostic Catalogs** (`src/data/diagnosticCatalog.js`): Added chapter-organized catalogs for **DSM-5-TR** (default, paired with ICD-10-CM codes), **ICD-10-CM** (Chapter V `F01–F99`), and **ICD-11** (Chapter 06 `6A00–6E8Z`) with clinical acronym/code search and specifier code-override resolution.
- **Settings Classification Switcher** (`SettingsPage.jsx`, `database.js`): Added diagnostic classification system selector (`DSM-5-TR`, `ICD-10-CM`, `ICD-11`) and an immediate-save toggle for **Include diagnostic codes on printed A4 prescriptions**.
- **Multi-Diagnosis Picker with Specifiers & Query (`?`) Mode** (`DiagnosisPicker.jsx`):
  - Select multiple comorbid diagnoses as chips with chapter filtering and keyboard navigation.
  - Inline specifier editor for severity, episode, remission, and clinical features.
  - One-click **`?`** toggle on every chip, **`Mark all ?`** / **`Clear all ?`** bulk toggle for comorbidities, and `? <term>` search shorthand (formatted with trailing `?`, e.g., `Major Depressive Disorder ?`).
  - Custom diagnosis fallback for non-DSM medical comorbidities.
- **Test-Ninja Multi-Layer Test Suite** (`.test-ninja.json`, `e2e/prescribe.spec.js`): Added Playwright E2E browser simulations (full Rx workflow, Settings persistence, mobile viewport `390x844`) and expanded Vitest boundary tests.
- **Documentation** (`README.md`): Added comprehensive feature, architecture, and development/testing documentation.

### Fixed
- **Null/Undefined Dose Guard** (`rxUtils.js`): Prevented `TypeError` in `parseDoseValue` when passed `null` or `undefined`.
- **Diagnosis Picker Focus/Blur Race** (`DiagnosisPicker.jsx`): Cleared pending blur timers on `onFocus` and `onChange` so refocusing the search input never closes the dropdown unexpectedly.
- **A4 Code Stripping** (`EditorialSerifFormat.jsx`, `rxUtils.js`): Ensured toggling off diagnostic codes in Settings strips codes across both structured and legacy diagnosis strings.
