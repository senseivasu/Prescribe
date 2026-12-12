import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Building2,
  Copy,
  Download,
  FilePlus2,
  Pill,
  Search,
  Stethoscope,
  Users,
} from 'lucide-react';
import { addDaysToIsoDate, formatDisplayDate, getTodayIsoDate } from '../utils/rxUtils.js';

export function LandingPage({
  clinic,
  patients,
  prescriptions,
  totalDrugsCount,
  onNavigate,
  onStartNewRx,
  onSelectPatientForRx,
  onLoadPrescription,
}) {
  const [quickSearch, setQuickSearch] = useState('');
  const today = getTodayIsoDate();
  const [preset, setPreset] = useState('all');
  const [fromDate, setFromDate] = useState(addDaysToIsoDate(today, -30));
  const [toDate, setToDate] = useState(today);

  const todayPrescriptions = useMemo(
    () => prescriptions.filter((p) => p.patient.date === today),
    [prescriptions, today]
  );

  const recentPrescriptions = useMemo(
    () => [...prescriptions].sort((a, b) => b.createdAt - a.createdAt).slice(0, 6),
    [prescriptions]
  );

  const searchResults = useMemo(() => {
    const q = quickSearch.trim().toLowerCase();
    if (!q) return [];
    return patients
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.patientId.toLowerCase().includes(q) ||
          (p.phone ?? '').toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [patients, quickSearch]);

  const filteredAnalytics = useMemo(() => {
    return prescriptions.filter((rx) => {
      const d = rx.patient.date;
      if (preset === 'today') return d === today;
      if (preset === '7d') return d >= addDaysToIsoDate(today, -6) && d <= today;
      if (preset === 'month') return d.slice(0, 7) === today.slice(0, 7);
      if (preset === 'custom') {
        if (fromDate && d < fromDate) return false;
        if (toDate && d > toDate) return false;
        return true;
      }
      return true;
    });
  }, [prescriptions, preset, today, fromDate, toDate]);

  const stats = useMemo(() => {
    const uniquePatients = new Set(
      filteredAnalytics.map((p) => p.patientRecordId || p.patient.patientId || p.patient.name)
    );
    let newCount = 0;
    let reviewCount = 0;
    let fuCount = 0;
    let totalMeds = 0;

    const dxMap = new Map();
    const medMap = new Map();
    const dailyMap = new Map();

    for (const rx of filteredAnalytics) {
      if (rx.visitType === 'New') newCount += 1;
      else if (rx.visitType === 'Review') reviewCount += 1;
      else if (rx.visitType === 'F/U') fuCount += 1;

      const dx = rx.diagnosis.trim() || 'Unspecified';
      dxMap.set(dx, (dxMap.get(dx) ?? 0) + 1);

      const d = rx.patient.date;
      dailyMap.set(d, (dailyMap.get(d) ?? 0) + 1);

      for (const m of rx.medications) {
        const name = m.medicineFormulation.trim();
        if (!name) continue;
        totalMeds += 1;
        medMap.set(name, (medMap.get(name) ?? 0) + 1);
      }
    }

    return {
      total: filteredAnalytics.length,
      uniquePatients: uniquePatients.size,
      newCount,
      reviewCount,
      fuCount,
      avgMeds: filteredAnalytics.length ? (totalMeds / filteredAnalytics.length).toFixed(1) : '0.0',
      topDiagnoses: [...dxMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6),
      topMedications: [...medMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6),
      dailySeries: [...dailyMap.entries()].sort((a, b) => a[0].localeCompare(b[0])).slice(-14),
    };
  }, [filteredAnalytics]);

  const handleExportCsv = () => {
    const headers = [
      'Date',
      'Time',
      'Patient ID',
      'Patient Name',
      'Age',
      'Sex',
      'Visit Type',
      'Allergies',
      'Diagnosis',
      'Medications',
      'Next Appointment',
      'Charges',
    ];
    const escapeCsv = (val) => {
      const str = String(val ?? '');
      const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
      return `"${safe.replace(/"/g, '""')}"`;
    };

    const rows = filteredAnalytics.map((rx) => {
      const meds = rx.medications
        .filter((m) => m.medicineFormulation.trim())
        .map(
          (m) =>
            `${m.medicineFormulation} ${m.strengthDosage} (${m.morning || 0}-${m.noon || 0}-${m.evening || 0}-${m.night || 0} x ${m.days || '-'}d)`
        )
        .join('; ');

      return [
        rx.patient.date,
        rx.patient.time ?? '',
        rx.patient.patientId,
        rx.patient.name,
        rx.patient.age,
        rx.patient.sex,
        rx.visitType,
        rx.patient.allergiesStatus === 'Known'
          ? `Known (${rx.patient.allergiesDetail})`
          : rx.patient.allergiesStatus,
        rx.diagnosis,
        meds,
        rx.nextAppointmentDate,
        rx.charges ?? '',
      ]
        .map((c) => escapeCsv(c ?? ''))
        .join(',');
    });

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prescribe-report-${today}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const todayNewCount = todayPrescriptions.filter((p) => p.visitType === 'New').length;
  const todayFollowUpCount = todayPrescriptions.length - todayNewCount;

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const maxDaily = Math.max(1, ...stats.dailySeries.map(([, c]) => c));
  const maxDx = Math.max(1, ...stats.topDiagnoses.map(([, c]) => c));
  const maxMed = Math.max(1, ...stats.topMedications.map(([, c]) => c));

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Redesigned Clinical Command Hero Card */}
      <section className="glass-panel relative rounded-3xl p-6 sm:p-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="zen-pill inline-flex max-w-full items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{clinic.clinicName}</span>
            </span>
            <span className="text-xs font-medium text-slate-500">{todayLabel}</span>
          </div>

          <div>
            <p className="zen-accent-text text-[11px] font-bold uppercase tracking-widest">
              {greeting}
            </p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {clinic.doctorName}
            </h1>
            <p className="mt-1.5 text-xs font-medium text-slate-500">
              {clinic.qualifications} • {clinic.designation} • Reg. No. {clinic.regNo}
            </p>
          </div>

          {/* Unified Action Row: Quick Search + Primary CTA */}
          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-2xl">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Search name, ID, or phone"
                className="w-full rounded-2xl border border-slate-200/90 bg-white/80 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none"
              />
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-30 mt-1.5 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 text-slate-900 shadow-2xl backdrop-blur-md">
                  {searchResults.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onSelectPatientForRx(p);
                        setQuickSearch('');
                      }}
                      className="flex w-full items-center justify-between border-b border-slate-100 px-4 py-2.5 text-left text-xs transition hover:bg-slate-50 last:border-b-0"
                    >
                      <div>
                        <div className="font-bold text-slate-900">
                          {p.name}{' '}
                          <span className="font-normal text-slate-500">
                            ({p.age || '?'} / {p.sex || '?'})
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500">
                          ID: {p.patientId || '—'}
                          {p.phone ? ` • ${p.phone}` : ''} • Last Dx: {p.lastDiagnosis || '—'}
                        </div>
                      </div>
                      <span className="zen-pill inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold">
                        Start Rx <ArrowRight className="h-3 w-3" />
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onStartNewRx}
              className="zen-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-bold shadow-sm"
            >
              <FilePlus2 className="h-4 w-4" />
              New Consultation
            </button>
          </div>
        </div>
      </section>

      {/* KPI Strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-panel rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Today&apos;s Consultations
            </span>
            <span className="zen-pill rounded-xl p-2">
              <Activity className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
            {todayPrescriptions.length}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {todayNewCount} New / {todayFollowUpCount} Review &amp; F/U
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Registered Patients
            </span>
            <span className="zen-pill rounded-xl p-2">
              <Users className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
            {patients.length}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Visit Mix: {stats.newCount} New / {stats.reviewCount} Rev / {stats.fuCount} F/U
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Prescriptions
            </span>
            <span className="zen-pill rounded-xl p-2">
              <BarChart3 className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
            {stats.total}
          </div>
          <p className="mt-1 text-xs text-slate-500">Avg. {stats.avgMeds} meds / Rx</p>
        </div>

        <div className="glass-panel rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Drug Formulary
            </span>
            <span className="zen-pill rounded-xl p-2">
              <Pill className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 text-2xl font-extrabold tabular-nums text-slate-900">
            {totalDrugsCount}
          </div>
          <p className="mt-1 text-xs text-slate-500">Psychiatric &amp; custom medicines</p>
        </div>
      </section>

      {/* Recent Consultations */}
      <section className="glass-panel rounded-2xl p-5">
        <div className="mb-4 flex items-start justify-between gap-3 sm:items-center">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-900">Recent Consultations</h2>
            <p className="text-xs text-slate-500">
              Open a record to edit or repeat as a new follow-up visit
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('database')}
            className="zen-accent-text shrink-0 whitespace-nowrap text-xs font-semibold hover:underline"
          >
            View all in Database →
          </button>
        </div>

        {recentPrescriptions.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300/80 py-10 text-center">
            <FilePlus2 className="h-8 w-8 text-slate-300" />
            <p className="mt-2 text-sm font-semibold text-slate-700">
              No consultations recorded yet
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Click &ldquo;New Prescription&rdquo; above to create your first Rx.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200/60">
            {recentPrescriptions.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-bold text-slate-900">
                      {item.patient.name || 'Unnamed Patient'}
                    </span>
                    <span className="rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                      {item.visitType || 'New'}
                    </span>
                    <span className="text-xs text-slate-400">
                      {formatDisplayDate(item.patient.date)}
                    </span>
                  </div>
                  <div className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">
                      {item.diagnosis || 'No diagnosis'}
                    </span>
                    {' • '}
                    <span>
                      {item.medications.filter((m) => m.medicineFormulation.trim()).length} med(s)
                    </span>
                    {' • '}
                    <span>ID: {item.patient.patientId || '—'}</span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onLoadPrescription(item, false)}
                    className="rounded-lg border border-slate-200/90 bg-white/75 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white"
                  >
                    Open
                  </button>
                  <button
                    type="button"
                    onClick={() => onLoadPrescription(item, true)}
                    className="zen-btn-primary inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <Copy className="h-3 w-3" /> Repeat Rx
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Clinic Analytics Section */}
      <section className="space-y-4">
        <div className="glass-panel flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-bold text-slate-900">Clinic Analytics</h2>
            <p className="text-xs text-slate-500">
              Filter consultation trends and export CSV reports
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="grid w-full grid-cols-5 rounded-xl bg-white/60 p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
              {[
                { id: 'today', label: 'Today' },
                { id: '7d', label: '7 Days' },
                { id: 'month', label: 'Month' },
                { id: 'all', label: 'All Time' },
                { id: 'custom', label: 'Custom' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPreset(opt.id)}
                  className={`whitespace-nowrap rounded-lg px-1.5 py-1.5 text-center transition sm:px-2.5 ${
                    preset === opt.id
                      ? 'zen-btn-primary shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {preset === 'custom' && (
              <div className="flex items-center gap-1.5 text-xs">
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1"
                />
                <span className="text-slate-400">to</span>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1"
                />
              </div>
            )}

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredAnalytics.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900">
              Daily Consultation Volume (Last 14 Active Days)
            </h3>
            {stats.dailySeries.length > 0 && (
              <span className="zen-pill shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                Peak: {maxDaily} Rx/day
              </span>
            )}
          </div>
          {stats.dailySeries.length === 0 ? (
            <p className="py-6 text-center text-xs text-slate-500">
              No consultations in the selected period.
            </p>
          ) : (
            (() => {
              const svgW = 720;
              const svgH = 180;
              const padL = 34;
              const padR = 24;
              const padT = 24;
              const padB = 30;
              const plotW = svgW - padL - padR;
              const plotH = svgH - padT - padB;
              const count = stats.dailySeries.length;

              const points = stats.dailySeries.map(([date, val], idx) => {
                const x =
                  count === 1
                    ? padL + plotW / 2
                    : padL + (idx / (count - 1)) * plotW;
                const y = padT + plotH - (val / maxDaily) * plotH;
                return { date, val, x, y };
              });

              const linePath =
                points.length === 1
                  ? `M ${padL} ${points[0].y} L ${svgW - padR} ${points[0].y}`
                  : points
                      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
                      .join(' ');

              const areaPath =
                points.length === 1
                  ? `M ${padL} ${padT + plotH} L ${padL} ${points[0].y} L ${svgW - padR} ${points[0].y} L ${svgW - padR} ${padT + plotH} Z`
                  : `${linePath} L ${points[points.length - 1].x} ${padT + plotH} L ${points[0].x} ${padT + plotH} Z`;

              const midVal = Math.ceil(maxDaily / 2);
              const yTicks =
                maxDaily <= 1
                  ? [
                      { label: maxDaily, y: padT },
                      { label: 0, y: padT + plotH },
                    ]
                  : [
                      { label: maxDaily, y: padT },
                      { label: midVal, y: padT + plotH / 2 },
                      { label: 0, y: padT + plotH },
                    ];

              return (
                <div className="overflow-x-auto">
                  <svg
                    viewBox={`0 0 ${svgW} ${svgH}`}
                    className="h-44 w-full min-w-[420px]"
                    role="img"
                    aria-label="Daily Consultation Volume Line Chart"
                  >
                    <defs>
                      <linearGradient id="dailyVolFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--zen-accent)" stopOpacity="0.24" />
                        <stop offset="100%" stopColor="var(--zen-accent)" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Gridlines & Y-Axis Labels */}
                    {yTicks.map((tick, idx) => (
                      <g key={idx}>
                        <line
                          x1={padL}
                          y1={tick.y}
                          x2={svgW - padR}
                          y2={tick.y}
                          stroke="currentColor"
                          strokeOpacity="0.12"
                          strokeDasharray={tick.label === 0 ? undefined : '4 4'}
                        />
                        <text
                          x={padL - 8}
                          y={tick.y + 3.5}
                          textAnchor="end"
                          className="fill-slate-400 text-[10px] font-medium"
                        >
                          {tick.label}
                        </text>
                      </g>
                    ))}

                    {/* Area Fill */}
                    <path d={areaPath} fill="url(#dailyVolFill)" />

                    {/* Line */}
                    <path
                      d={linePath}
                      fill="none"
                      stroke="var(--zen-accent)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray={points.length === 1 ? '5 5' : undefined}
                    />

                    {/* Data Points & X-Axis Labels */}
                    {points.map((pt) => (
                      <g key={pt.date}>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="5"
                          fill="#ffffff"
                          stroke="var(--zen-accent)"
                          strokeWidth="2.5"
                        >
                          <title>{`${formatDisplayDate(pt.date)}: ${pt.val} consultations`}</title>
                        </circle>
                        <text
                          x={pt.x}
                          y={pt.y - 10}
                          textAnchor="middle"
                          className="fill-slate-800 text-[11px] font-bold"
                        >
                          {pt.val}
                        </text>
                        <text
                          x={pt.x}
                          y={padT + plotH + 18}
                          textAnchor="middle"
                          className="fill-slate-500 text-[10px] font-medium"
                        >
                          {pt.date.slice(5)}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              );
            })()
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="glass-panel rounded-2xl p-5">
            <div className="mb-4 flex items-center gap-2">
              <Stethoscope className="zen-accent-text h-4 w-4" />
              <h3 className="text-sm font-bold text-slate-900">Top Diagnoses</h3>
            </div>
            {stats.topDiagnoses.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">No diagnosis data yet.</p>
            ) : (
              <div className="space-y-3">
                {stats.topDiagnoses.map(([dx, count]) => (
                  <div key={dx}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="truncate font-semibold text-slate-800">{dx}</span>
                      <span className="ml-2 shrink-0 font-bold tabular-nums text-slate-600">
                        {count}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
                      <div
                        className="zen-accent-bar h-full rounded-full"
                        style={{ width: `${Math.round((count / maxDx) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="glass-panel rounded-2xl p-5">
            <div className="mb-4 flex items-center gap-2">
              <Pill className="zen-accent-text h-4 w-4" />
              <h3 className="text-sm font-bold text-slate-900">Most Prescribed Medications</h3>
            </div>
            {stats.topMedications.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">No medication data yet.</p>
            ) : (
              <div className="space-y-3">
                {stats.topMedications.map(([med, count]) => (
                  <div key={med}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="truncate font-semibold text-slate-800">{med}</span>
                      <span className="ml-2 shrink-0 font-bold tabular-nums text-slate-600">
                        {count}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
                      <div
                        className="h-full rounded-full bg-slate-700"
                        style={{ width: `${Math.round((count / maxMed) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
