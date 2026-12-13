import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Capacitor } from '@capacitor/core';
import { App as CapacitorApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import {
  AlertCircle,
  Check,
  Database,
  Eye,
  FilePlus2,
  Home,
  Moon,
  PenLine,
  Printer,
  Save,
  Settings,
  Stethoscope,
  Sun,
} from 'lucide-react';
import {
  DEFAULT_CLINIC_PROFILE,
  db,
  getClinicProfile,
  getNextDailyPatientSequence,
  saveClinicProfile,
  savePrescriptionAndPatient,
} from './db/database.js';
import { PSYCHIATRY_DRUGS } from './data/psychiatryDrugs.js';
import {
  createBlankPrescription,
  generatePatientId,
  getCurrentTime24,
  getPatientPrescriptions,
  getTodayIsoDate,
} from './utils/rxUtils.js';
import { THEME_LOGO_PALETTES, buildThemedFaviconDataUrl } from './utils/themeUtils.js';
import { AppLogo } from './components/AppLogo.jsx';
import { SplashScreen } from './components/SplashScreen.jsx';
import { ConfirmDialog } from './components/ConfirmDialog.jsx';
import { LandingPage } from './components/LandingPage.jsx';
import { PrescriptionForm } from './components/PrescriptionForm.jsx';
import { A4PrescriptionPreview } from './components/A4PrescriptionPreview.jsx';
import { DatabasePage } from './components/DatabasePage.jsx';
import { PatientHistoryDrawer } from './components/PatientHistoryDrawer.jsx';
import { SettingsPage } from './components/SettingsPage.jsx';

const ZEN_THEMES = [
  { id: 'jade-light', label: 'Jade', title: 'Jade Mist — Frosted Liquid Glass', icon: Sun },
  { id: 'obsidian-dark', label: 'Obsidian', title: 'Midnight Obsidian — Sleek Clinical Dark', icon: Moon },
];

const A4_WIDTH_PX = 794; // 210mm at 96dpi
const A4_HEIGHT_PX = 1123; // 297mm at 96dpi

function ResponsiveA4Wrapper({ children, widthPx = A4_WIDTH_PX, heightPx = A4_HEIGHT_PX }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.75);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateScale = () => {
      const availableWidth = el.clientWidth;
      if (availableWidth > 0) {
        setScale(Math.min(1, availableWidth / widthPx));
      }
    };
    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [widthPx]);

  return (
    <div ref={containerRef} className="w-full print:w-auto">
      <div
        className="mx-auto print:!min-h-0 print:!h-auto print:!w-auto"
        style={{
          width: `${Math.round(widthPx * scale)}px`,
          minHeight: `${Math.round(heightPx * scale)}px`,
        }}
      >
        <div
          className="origin-top-left print:!transform-none"
          style={{ transform: `scale(${scale})` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export function App() {
  const [page, setPage] = useState('home');
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);
  const [zenTheme, setZenTheme] = useState(() => {
    const saved = localStorage.getItem('prescribe_zen_theme');
    return ZEN_THEMES.some((t) => t.id === saved) ? saved : 'jade-light';
  });
  const [clinic, setClinic] = useState(DEFAULT_CLINIC_PROFILE);
  const [patients, setPatients] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [customDrugs, setCustomDrugs] = useState([]);
  const [rx, setRx] = useState(() => createBlankPrescription(generatePatientId(1)));
  const [isDirty, setIsDirty] = useState(false);
  const [mobileTab, setMobileTab] = useState('form');
  const [savedToast, setSavedToast] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [pendingAction, setPendingAction] = useState(null);
  const [historyTarget, setHistoryTarget] = useState(null);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const backHandlerRef = useRef(null);
  const toastTimerRef = useRef(null);
  const printTimerRef = useRef(null);
  const errorTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (printTimerRef.current) clearTimeout(printTimerRef.current);
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-zen-theme', zenTheme);
    localStorage.setItem('prescribe_zen_theme', zenTheme);

    const palette = THEME_LOGO_PALETTES[zenTheme] ?? THEME_LOGO_PALETTES['jade-light'];
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', palette.themeColor);
    }
    const svgFavicon = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
    if (svgFavicon) {
      svgFavicon.setAttribute('href', buildThemedFaviconDataUrl(zenTheme));
    }

    if (Capacitor.isNativePlatform()) {
      StatusBar.setOverlaysWebView({ overlay: true }).catch((err) =>
        console.warn('Failed to set StatusBar overlay', err)
      );
      const isDark = zenTheme === 'obsidian-dark';
      StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light }).catch((err) =>
        console.warn('Failed to set StatusBar style', err)
      );
      StatusBar.setBackgroundColor({ color: '#00000000' }).catch((err) =>
        console.warn('Failed to set StatusBar background color', err)
      );
    }
  }, [zenTheme, showSplash]);

  const fetchAllData = useCallback(async () => {
    const [profile, allPatients, allRx, cDrugs, nextSeq] = await Promise.all([
      getClinicProfile(),
      db.patients.orderBy('updatedAt').reverse().toArray(),
      db.prescriptions.orderBy('createdAt').reverse().toArray(),
      db.customDrugs.toArray(),
      getNextDailyPatientSequence(getTodayIsoDate()),
    ]);
    return { profile, allPatients, allRx, cDrugs, nextSeq };
  }, []);

  const reloadAllData = useCallback(async () => {
    const { profile, allPatients, allRx, cDrugs, nextSeq } = await fetchAllData();
    setClinic(profile);
    setPatients(allPatients);
    setPrescriptions(allRx);
    setCustomDrugs(cDrugs);
    setRx((prev) =>
      prev.patient.name === '' && prev.medications.every((m) => !m.medicineFormulation)
        ? {
            ...prev,
            patient: { ...prev.patient, patientId: generatePatientId(nextSeq) },
          }
        : prev
    );
  }, [fetchAllData]);

  useEffect(() => {
    let active = true;
    fetchAllData().then(({ profile, allPatients, allRx, cDrugs, nextSeq }) => {
      if (!active) return;
      setClinic(profile);
      setPatients(allPatients);
      setPrescriptions(allRx);
      setCustomDrugs(cDrugs);
      setRx((prev) =>
        prev.patient.name === '' && prev.medications.every((m) => !m.medicineFormulation)
          ? {
              ...prev,
              patient: { ...prev.patient, patientId: generatePatientId(nextSeq) },
            }
          : prev
      );
    });
    return () => {
      active = false;
    };
  }, [fetchAllData]);

  const allDrugs = useMemo(
    () => [...customDrugs, ...PSYCHIATRY_DRUGS],
    [customDrugs]
  );

  const hasLastRxForCurrentPatient = useMemo(() => {
    if (!rx.patientRecordId) return false;
    return prescriptions.some((p) => p.patientRecordId === rx.patientRecordId);
  }, [prescriptions, rx.patientRecordId]);

  const currentPatientHistory = useMemo(
    () =>
      getPatientPrescriptions(prescriptions, {
        patientRecordId: rx.patientRecordId,
        patientId: rx.patient.patientId,
      }),
    [prescriptions, rx.patientRecordId, rx.patient.patientId]
  );

  const drawerVisits = useMemo(() => {
    if (!historyTarget) return [];
    return getPatientPrescriptions(prescriptions, {
      patientRecordId: historyTarget.patientRecordId,
      patientId: historyTarget.patientId,
    });
  }, [prescriptions, historyTarget]);

  const showValidationError = (msg) => {
    setValidationError(msg);
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    errorTimerRef.current = setTimeout(() => setValidationError(''), 4000);
  };

  const handleRxChange = (nextRx) => {
    setRx(nextRx);
    setIsDirty(true);
    if (validationError) setValidationError('');
  };

  const handleSave = async () => {
    if (!rx.patient.name.trim()) {
      showValidationError('Please enter the patient name before saving.');
      setMobileTab('form');
      return null;
    }
    if (rx.patient.allergiesStatus === 'Known' && !rx.patient.allergiesDetail.trim()) {
      showValidationError('Please specify the known allergy details before saving.');
      setMobileTab('form');
      return null;
    }

    const saved = await savePrescriptionAndPatient(rx);
    setRx(saved);
    setIsDirty(false);
    setValidationError('');
    const [allPatients, allRx] = await Promise.all([
      db.patients.orderBy('updatedAt').reverse().toArray(),
      db.prescriptions.orderBy('createdAt').reverse().toArray(),
    ]);
    setPatients(allPatients);
    setPrescriptions(allRx);
    setSavedToast(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setSavedToast(false), 2000);
    return saved;
  };

  const handleSaveAndPrint = async () => {
    const saved = await handleSave();
    if (!saved) return;
    if (printTimerRef.current) clearTimeout(printTimerRef.current);
    printTimerRef.current = setTimeout(() => {
      if (Capacitor.isNativePlatform() && window.AndroidPrint?.print) {
        window.AndroidPrint.print();
      } else {
        window.print();
      }
    }, 100);
  };

  const startFreshNewPatient = async () => {
    const nextSeq = await getNextDailyPatientSequence(getTodayIsoDate());
    setRx(createBlankPrescription(generatePatientId(nextSeq)));
    setIsDirty(false);
    setValidationError('');
    setMobileTab('form');
    setPage('prescribe');
  };

  const guardUnsavedChanges = (action) => {
    if (page === 'prescribe' && isDirty) {
      setPendingAction(() => action);
      return;
    }
    void action();
  };

  const handleNewPatient = () => {
    guardUnsavedChanges(startFreshNewPatient);
  };

  const handleNavigate = (targetPage) => {
    if (targetPage === page) return;
    guardUnsavedChanges(() => {
      setIsDirty(false);
      setPage(targetPage);
    });
  };

  useEffect(() => {
    backHandlerRef.current = () => {
      if (showSplash) {
        setShowSplash(false);
        return;
      }
      if (exitConfirmOpen) {
        setExitConfirmOpen(false);
        return;
      }
      if (pendingAction) {
        setPendingAction(null);
        return;
      }
      if (historyTarget) {
        setHistoryTarget(null);
        return;
      }
      if (page === 'prescribe' && mobileTab === 'preview') {
        setMobileTab('form');
        return;
      }
      if (page !== 'home') {
        handleNavigate('home');
        return;
      }
      setExitConfirmOpen(true);
    };
  });

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;
    let listenerHandle = null;
    let cancelled = false;
    CapacitorApp.addListener('backButton', () => {
      backHandlerRef.current?.();
    }).then((handle) => {
      if (cancelled) {
        handle.remove();
      } else {
        listenerHandle = handle;
      }
    });
    return () => {
      cancelled = true;
      listenerHandle?.remove();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);

  const handleSelectPatient = (patient) => {
    const blank = createBlankPrescription(patient.patientId || generatePatientId(1));
    setRx({
      ...blank,
      patientRecordId: patient.id,
      visitType: 'Review',
      patient: {
        ...blank.patient,
        date: getTodayIsoDate(),
        time: getCurrentTime24(),
        name: patient.name,
        age: patient.age,
        dob: patient.dob,
        sex: patient.sex,
        patientId: patient.patientId,
        allergiesStatus: patient.allergiesStatus,
        allergiesDetail: patient.allergiesDetail,
        phone: patient.phone,
      },
    });
    setIsDirty(false);
    setValidationError('');
    setMobileTab('form');
    setPage('prescribe');
  };

  const handleRepeatLastRx = (patientRecordId) => {
    const last = prescriptions.find((p) => p.patientRecordId === patientRecordId);
    if (!last) return;
    setRx((prev) => ({
      ...prev,
      id: crypto.randomUUID(),
      patientRecordId,
      visitType: 'Review',
      diagnosis: last.diagnosis,
      diagnoses: last.diagnoses ?? [],
      medications: last.medications.map((m, i) => ({
        ...m,
        id: crypto.randomUUID(),
        no: i + 1,
      })),
      clinicalNotes: last.clinicalNotes,
      treatmentPlan: last.treatmentPlan,
      investigationsReferrals: last.investigationsReferrals,
      nextAppointmentDate: '',
      nextAppointmentTime: '',
      instructions: { ...last.instructions },
      signatureText: last.signatureText ?? '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }));
    setIsDirty(true);
  };

  const handleLoadPrescription = (item, asRepeat) => {
    if (asRepeat) {
      setRx({
        ...item,
        id: crypto.randomUUID(),
        visitType: 'Review',
        patient: {
          ...item.patient,
          date: getTodayIsoDate(),
          time: getCurrentTime24(),
        },
        medications: item.medications.map((m, i) => ({
          ...m,
          id: crypto.randomUUID(),
          no: i + 1,
        })),
        nextAppointmentDate: '',
        nextAppointmentTime: '',
        createdAt: Date.now(),
        updatedAt: Date.now(),
      });
      setIsDirty(true);
    } else {
      setRx(item);
      setIsDirty(false);
    }
    setValidationError('');
    setMobileTab('form');
    setPage('prescribe');
  };

  const handleOpenCurrentPatientHistory = () => {
    setHistoryTarget({
      patientRecordId: rx.patientRecordId,
      patientId: rx.patient.patientId,
      name: rx.patient.name,
      age: rx.patient.age,
      sex: rx.patient.sex,
      phone: rx.patient.phone,
      allergiesStatus: rx.patient.allergiesStatus,
      allergiesDetail: rx.patient.allergiesDetail,
    });
  };

  const handleOpenDatabasePatientHistory = (patient) => {
    setHistoryTarget({
      patientRecordId: patient.id,
      patientId: patient.patientId,
      name: patient.name,
      age: patient.age,
      sex: patient.sex,
      phone: patient.phone,
      allergiesStatus: patient.allergiesStatus,
      allergiesDetail: patient.allergiesDetail,
    });
  };

  const handleCopyMedicationToRx = (med) => {
    setRx((prev) => {
      const existing = prev.medications ?? [];
      const isOnlyBlank =
        existing.length === 1 &&
        !(existing[0].medicineFormulation ?? '').trim() &&
        !(existing[0].strengthDosage ?? '').trim();
      const baseList = isOnlyBlank ? [] : existing;
      const nextMed = {
        ...med,
        id: crypto.randomUUID(),
        no: baseList.length + 1,
      };
      return {
        ...prev,
        medications: [...baseList, nextMed],
      };
    });
    setIsDirty(true);
  };

  const handleRepeatFromHistory = (visit) => {
    handleLoadPrescription(visit, true);
    setHistoryTarget(null);
  };

  const handleDeletePatient = async (id) => {
    await db.patients.delete(id);
    setPatients(await db.patients.orderBy('updatedAt').reverse().toArray());
  };

  const handleDeletePrescription = async (id) => {
    await db.prescriptions.delete(id);
    setPrescriptions(await db.prescriptions.orderBy('createdAt').reverse().toArray());
  };

  const handleSaveCustomDrug = async (name, strength) => {
    const newDrug = {
      id: `custom-${crypto.randomUUID()}`,
      generic: name,
      brands: 'Custom',
      route: '',
      category: 'Custom',
      commonStrengths: strength ? [strength] : [],
      isCustom: true,
    };
    await db.customDrugs.put(newDrug);
    setCustomDrugs((prev) => [newDrug, ...prev]);
  };

  const handleAddCustomDrugFull = async (drug) => {
    const newDrug = {
      ...drug,
      id: `custom-${crypto.randomUUID()}`,
      isCustom: true,
    };
    await db.customDrugs.put(newDrug);
    setCustomDrugs((prev) => [newDrug, ...prev]);
  };

  const handleDeleteCustomDrug = async (id) => {
    await db.customDrugs.delete(id);
    setCustomDrugs(await db.customDrugs.toArray());
  };

  const handleGenerateNewPatientId = async () => {
    const targetDate = rx.patient.date || getTodayIsoDate();
    const seq = await getNextDailyPatientSequence(targetDate);
    handleRxChange({
      ...rx,
      patient: { ...rx.patient, patientId: generatePatientId(seq, targetDate) },
    });
  };

  const isNativeAndroid = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const cap = window.Capacitor;
    return Boolean(cap?.isNativePlatform?.() && cap?.getPlatform?.() === 'android');
  }, []);

  const isAndroid = useMemo(() => {
    if (typeof window === 'undefined') return false;
    if (isNativeAndroid) return true;
    return /Android/i.test(navigator.userAgent);
  }, [isNativeAndroid]);

  const activeThemeMeta = useMemo(
    () => ZEN_THEMES.find((t) => t.id === zenTheme) ?? ZEN_THEMES[0],
    [zenTheme]
  );

  const handleCycleTheme = () => {
    const idx = ZEN_THEMES.findIndex((t) => t.id === zenTheme);
    const next = ZEN_THEMES[(idx + 1) % ZEN_THEMES.length];
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const applyTheme = () => {
      document.documentElement.setAttribute('data-zen-theme', next.id);
      setZenTheme(next.id);
    };

    if (!prefersReduced && typeof document.startViewTransition === 'function') {
      document.startViewTransition(() => {
        flushSync(applyTheme);
      });
    } else {
      applyTheme();
    }
  };

  const navItems = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'prescribe', label: 'Prescribe', icon: Stethoscope },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div
      className={`zen-canvas print:min-h-0 print:bg-white print:pb-0 ${
        isAndroid ? 'pb-28' : 'pb-8'
      }`}
    >
      {/* Opening Splash Screen */}
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {/* Ambient Zen Glass Orbs */}
      <div className="zen-orb-1 print:hidden" />
      <div className="zen-orb-2 print:hidden" />
      <div className="zen-orb-3 print:hidden" />

      {/* Sticky Glass Header */}
      <header
        className={`glass-header zen-ui-scope sticky top-0 z-30 w-full print:hidden ${
          isNativeAndroid ? 'pt-[env(safe-area-inset-top,24px)]' : 'pt-[env(safe-area-inset-top)]'
        }`}
      >
        <div
          className={`mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 ${
            !isAndroid ? 'lg:grid lg:grid-cols-[1fr_auto_1fr]' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => setShowSplash(true)}
            title="Replay opening animation"
            className="flex min-w-0 items-center gap-2.5 justify-self-start text-left"
          >
            <AppLogo size={32} className="shrink-0" />
            <div className="min-w-0">
              <div className="text-xl font-extrabold leading-none tracking-tight text-slate-900">
                Prescribe
              </div>
              <div className="hidden truncate text-[11px] font-medium leading-tight text-slate-500 sm:block sm:max-w-[220px]">
                {clinic.clinicName}
              </div>
            </div>
          </button>

          {!isAndroid && (
            <nav
              aria-label="Primary Navigation"
              className="flex items-center justify-self-center gap-1 rounded-xl bg-white/60 p-1 text-xs font-semibold"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    title={item.label}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 whitespace-nowrap transition ${
                      active
                        ? 'zen-btn-primary shadow-xs'
                        : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden md:inline">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          )}

          <div className="flex shrink-0 items-center justify-end justify-self-end gap-2">
            {/* Single-Button Theme Cycler */}
            {(() => {
              const ActiveThemeIcon = activeThemeMeta.icon;
              return (
                <button
                  type="button"
                  onClick={handleCycleTheme}
                  title={`${activeThemeMeta.title} (click to switch)`}
                  aria-label={`Theme: ${activeThemeMeta.label}. Click to switch theme.`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/60 text-slate-700 transition hover:bg-white/90 hover:text-slate-900"
                >
                  <ActiveThemeIcon className="h-4 w-4" />
                </button>
              );
            })()}

            {page === 'prescribe' && (
              <>
                <button
                  type="button"
                  onClick={handleNewPatient}
                  title="New Patient"
                  aria-label="New Patient"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-xs font-semibold text-slate-700 whitespace-nowrap hover:bg-white md:px-3"
                >
                  <FilePlus2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden md:inline">New Patient</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  title={savedToast ? 'Saved' : 'Save'}
                  aria-label={savedToast ? 'Saved' : 'Save'}
                  className="zen-btn-primary inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shadow-xs md:px-3"
                >
                  {savedToast ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span className="hidden md:inline">Saved</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5 shrink-0" />
                      <span className="hidden md:inline">Save</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleSaveAndPrint}
                  title="Print / PDF"
                  aria-label="Print / PDF"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-2.5 py-1.5 text-xs font-bold text-white whitespace-nowrap hover:bg-slate-800 md:px-3"
                >
                  <Printer className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden md:inline">Print / PDF</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 overflow-x-hidden print:overflow-visible">
        {page === 'home' && (
          <div className="zen-ui-scope">
            <LandingPage
              clinic={clinic}
              patients={patients}
              prescriptions={prescriptions}
              totalDrugsCount={allDrugs.length}
              onNavigate={handleNavigate}
              onStartNewRx={handleNewPatient}
              onSelectPatientForRx={handleSelectPatient}
              onLoadPrescription={handleLoadPrescription}
            />
          </div>
        )}

        {page === 'database' && (
          <div className="zen-ui-scope">
            <DatabasePage
              patients={patients}
              prescriptions={prescriptions}
              onStartRxForPatient={handleSelectPatient}
              onViewPatientHistory={handleOpenDatabasePatientHistory}
              onDeletePatient={handleDeletePatient}
              onLoadPrescription={handleLoadPrescription}
              onDeletePrescription={handleDeletePrescription}
            />
          </div>
        )}

        {page === 'settings' && (
          <div className="zen-ui-scope">
            <SettingsPage
              clinic={clinic}
              drugs={allDrugs}
              onSaveClinic={async (updated) => {
                await saveClinicProfile(updated);
                setClinic(updated);
              }}
              onAddCustomDrug={handleAddCustomDrugFull}
              onDeleteCustomDrug={handleDeleteCustomDrug}
              onDataImported={reloadAllData}
            />
          </div>
        )}

        {page === 'prescribe' && (
          <main className="mx-auto max-w-[1440px] p-3 sm:p-4 print:m-0 print:max-w-none print:p-0">
            {validationError && (
              <div
                role="alert"
                className="zen-ui-scope mb-3 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 shadow-xs print:hidden"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Mobile / Tablet Form vs Preview Toggle */}
            <div className="zen-ui-scope mb-3 flex items-center gap-1 rounded-2xl glass-panel p-1.5 lg:hidden print:hidden">
              <button
                type="button"
                onClick={() => setMobileTab('form')}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                  mobileTab === 'form'
                    ? 'zen-btn-primary shadow-xs'
                    : 'text-slate-600 hover:bg-white/60'
                }`}
              >
                <PenLine className="h-3.5 w-3.5" /> Rx Form
              </button>
              <button
                type="button"
                onClick={() => setMobileTab('preview')}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                  mobileTab === 'preview'
                    ? 'zen-btn-primary shadow-xs'
                    : 'text-slate-600 hover:bg-white/60'
                }`}
              >
                <Eye className="h-3.5 w-3.5" /> Live Preview (A4)
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 print:block">
              <div
                className={`zen-ui-scope min-w-0 lg:col-span-6 print:hidden ${
                  mobileTab === 'form' ? 'block' : 'hidden lg:block'
                }`}
              >
                <PrescriptionForm
                  rx={rx}
                  patients={patients}
                  drugs={allDrugs}
                  onChange={handleRxChange}
                  onSelectPatient={handleSelectPatient}
                  onRepeatLastRx={handleRepeatLastRx}
                  hasLastRxForCurrentPatient={hasLastRxForCurrentPatient}
                  patientHistoryCount={currentPatientHistory.length}
                  onOpenHistory={handleOpenCurrentPatientHistory}
                  onSaveCustomDrug={handleSaveCustomDrug}
                  onGenerateNewPatientId={handleGenerateNewPatientId}
                  onSave={handleSave}
                  onSaveAndPrint={handleSaveAndPrint}
                  diagnosticSystem={clinic.diagnosticSystem ?? 'dsm5tr'}
                  printDiagnosisCodes={clinic.printDiagnosisCodes ?? true}
                />
              </div>

              <div
                className={`min-w-0 lg:col-span-6 print:block ${
                  mobileTab === 'preview' ? 'block' : 'hidden lg:block'
                }`}
              >
                <ResponsiveA4Wrapper>
                  <A4PrescriptionPreview rx={rx} clinic={clinic} />
                </ResponsiveA4Wrapper>
              </div>
            </div>
          </main>
        )}
      </div>

      {/* Floating Glass Footer Tab Bar (Android App) */}
      {isAndroid && (
        <nav
          aria-label="Primary Navigation"
          className="zen-ui-scope fixed bottom-3 left-1/2 z-40 max-w-[calc(100vw-1rem)] -translate-x-1/2 sm:bottom-4 print:hidden"
        >
          <div
            className="glass-panel flex items-center gap-1 rounded-2xl p-1 sm:p-1.5 shadow-[0_12px_36px_rgba(15,23,42,0.12)]"
            style={{ background: 'var(--zen-header-surface)' }}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`inline-flex flex-col items-center justify-center gap-0.5 rounded-xl px-3.5 py-1.5 text-[10px] font-bold transition sm:flex-row sm:gap-2 sm:px-4 sm:py-2 sm:text-xs ${
                    active
                      ? 'zen-btn-primary shadow-sm'
                      : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="leading-tight whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <PatientHistoryDrawer
        key={`${historyTarget?.patientRecordId ?? ''}-${historyTarget?.patientId ?? ''}-${Boolean(historyTarget)}`}
        open={Boolean(historyTarget)}
        patient={historyTarget}
        visits={drawerVisits}
        currentRxId={page === 'prescribe' ? rx.id : null}
        onRepeatRx={handleRepeatFromHistory}
        onCopyMedication={page === 'prescribe' ? handleCopyMedicationToRx : undefined}
        onClose={() => setHistoryTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(pendingAction)}
        title="Unsaved Prescription"
        message="You have unsaved changes on the current prescription. Discard them and continue?"
        confirmLabel="Discard & Continue"
        danger
        onConfirm={() => {
          const act = pendingAction;
          setPendingAction(null);
          setIsDirty(false);
          if (act) void act();
        }}
        onCancel={() => setPendingAction(null)}
      />

      <ConfirmDialog
        open={exitConfirmOpen}
        title="Exit Prescribe"
        message="Are you sure you want to exit the app?"
        confirmLabel="Exit App"
        cancelLabel="Stay"
        danger
        onConfirm={() => {
          setExitConfirmOpen(false);
          CapacitorApp.exitApp();
        }}
        onCancel={() => setExitConfirmOpen(false)}
      />
    </div>
  );
}

export default App;
