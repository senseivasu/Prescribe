# Prescribe — Psychiatry Rx Studio

An offline-first clinical prescription, patient history, and psychiatric diagnosis studio built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Dexie (IndexedDB)**, packaged for **Web**, **Desktop (Electron)**, and **Android (Capacitor)**.

---

## Key Features

### 1. Multi-System Psychiatric Diagnosis Picker (`DSM-5-TR`, `ICD-10-CM`, `ICD-11`)
- **Classification Switcher**: Choose your preferred diagnostic manual in **Settings** (`DSM-5-TR` default, `ICD-10-CM` Chapter V `F01–F99`, or `ICD-11` Chapter 06 `6A00–6E8Z`).
- **Error-Free Search & Chapter Browse**: Instant search by disorder name, diagnostic code (e.g., `F32.1`, `6A70`), or clinical acronym (`MDD`, `GAD`, `BPAD`, `OCD`, `PTSD`, `ADHD`, `ADS`), plus horizontal chapter filter pills and full keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
- **Comorbidities & Specifiers**: Add multiple comorbid diagnoses as chips and click any chip to attach disorder-specific specifiers (e.g., *Mild / Moderate / Severe*, *Single / Recurrent*, *With Psychotic Features*, *With Anxious Distress*) with automatic ICD/DSM code updates.
- **Query (`?`) Diagnosis Support**:
  - Toggle **`?`** in one click on any chip (or **`Mark all ?`** / **`Clear all ?`** when 2+ comorbidities are selected) to indicate uncertain/provisional diagnoses.
  - Type `?` before a search term (e.g., `? GAD`) to automatically mark the selected diagnosis with a trailing `?` (`F41.1 Generalized Anxiety Disorder ?`).
- **Custom Diagnosis Fallback**: Add custom or non-DSM medical comorbidities directly from the search box when needed.
- **A4 Code Visibility Toggle**: Toggle **Include diagnostic codes on printed A4 prescriptions** in **Settings** (persisted immediately to IndexedDB) to show or hide codes on the A4 sheet.

### 2. Guided 3-Step Prescription Workflow & Live A4 Preview
- **Step 1 — Intake & Notes**: Returning patient lookup (by Name, Patient ID, or Phone), auto-generated daily `MHC-YYMMDD-NNN` Patient IDs, DOB-to-age calculation, allergy status (`NKDA` / `Known`), multi-diagnosis picker, visit type (`New` / `Review` / `F/U`), and clinical notes.
- **Step 2 — Rx & Plan**: Searchable psychiatric drug formulary (`src/data/psychiatryDrugs.js` + custom drugs), quick strength selection, 4-slot regimen (`Morning–Noon–Evening–Night`), automatic quantity calculation (`calculateMedicationQty` supporting fractions like `½`, `1½`), and treatment plan.
- **Medication Safety Warnings**: Automatic detection of duplicate generics and same-class overlaps (e.g., multiple SSRIs).
- **Step 3 — Wrap-up**: Quick-pick investigations/referrals (`CBC`, `TSH`, `LFT`, `Serum Lithium`, `ECG`, etc.), next appointment scheduling, and patient instructions.
- **Live Editorial A4 Preview**: Real-time A4 prescription sheet (`EditorialSerifFormat`) with doctor letterhead, clinic timings, digital signature support, and direct **Print / PDF** output.

### 3. Clinical Dashboard, Database & Patient History
- **Dashboard (`LandingPage`)**: Daily greeting, consultation KPIs, recent consultations with one-click **Repeat** or **Open**, date-range analytics (`Today`, `7 Days`, `Month`, `All Time`, `Custom`), Top Diagnoses & Most Prescribed Medications charts, and **CSV export**.
- **Database (`DatabasePage`)**: Searchable Prescription Log and Patient Directory with **Patient History Drawer** (`PatientHistoryDrawer`) to review prior visits, filter by diagnosis/medication/notes, or repeat a previous prescription.

### 4. Settings, Offline Storage & Themes
- **Offline-First Persistence**: All patients, prescriptions, custom drugs, and clinic settings are stored locally in IndexedDB via Dexie (`MentalHealthCenterRxDB`).
- **Full JSON Backup & Restore**: Export and import complete database backups from **Settings**.
- **Custom Drug Formulary**: Add and manage custom clinic medications with strengths and routes.
- **5 Built-In Themes**: Cycle between `Jade`, `Slate`, `Rose`, `Amber`, and `Obsidian` dark mode (`themeUtils.js`).
- **Cross-Platform**:
  - **Desktop**: Electron wrapper (`electron/main.cjs`).
  - **Android**: Capacitor Android (`com.prescribe.app`) with edge-to-edge dynamic status bar theming.

---

## Project Structure

```text
src/
├── App.jsx                          # Main shell, navigation, unsaved-changes guard, Rx state
├── data/
│   ├── diagnosticCatalog.js         # DSM-5-TR, ICD-10-CM, ICD-11 catalogs & search/code resolver
│   └── psychiatryDrugs.js           # Psychiatric drug formulary & legacy COMMON_DIAGNOSES
├── db/
│   └── database.js                  # Dexie IndexedDB schema, clinic profile, backup import/export
├── utils/
│   ├── rxUtils.js                   # Dose parsing, Qty calc, warnings, diagnosis formatting
│   └── themeUtils.js                # Theme definitions & DOM application
└── components/
    ├── LandingPage.jsx              # Dashboard, analytics, CSV export
    ├── PrescriptionForm.jsx         # 3-step Rx intake, meds, wrap-up form
    ├── DiagnosisPicker.jsx          # Multi-diagnosis chip picker, specifiers & ? query mode
    ├── MedicationRow.jsx            # Drug search, dosage slots, auto-quantity row
    ├── A4PrescriptionPreview.jsx    # A4 print preview wrapper
    ├── prescriptionFormats/         # EditorialSerifFormat & format helpers
    ├── DatabasePage.jsx             # Prescriptions & patients directory
    ├── PatientHistoryDrawer.jsx     # Per-patient visit timeline drawer
    └── SettingsPage.jsx             # Clinic letterhead, diagnostic system, formulary, backups
e2e/
└── prescribe.spec.js                # Playwright E2E full-workflow & mobile viewport suite
```

---

## Development & Testing

### Prerequisites
- Node.js 20+
- Android Studio / JDK + Android SDK (optional, for Android APK builds)

### Common Scripts
```bash
# Start Vite dev server
npm run dev

# Production build
npm run build

# Lint (Oxlint)
npm run lint

# Unit & boundary tests (Vitest)
npm test

# End-to-end browser tests (Playwright)
npm run test:e2e

# Desktop app (Electron)
npm run desktop:start

# Sync web build to Capacitor Android & assemble Debug APK
npm run cap:sync
npm run android:build
```

> On Windows PowerShell where `npm.ps1` is restricted by execution policy, use `npm.cmd` and `npx.cmd`.
