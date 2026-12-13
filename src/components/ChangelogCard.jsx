import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight } from 'lucide-react';

const RELEASES = [
  {
    version: 'v1.2.0',
    date: '2026-12-13',
    latest: true,
    sections: [
      {
        label: 'Added',
        dotClass: 'bg-teal-600',
        labelClass: 'text-teal-700',
        items: [
          'Collapsible Changelog card in Clinic Settings with Latest Only and Full History views.',
          'Expanded psychiatric diagnostic catalog coverage across DSM-5-TR, ICD-10-CM, and ICD-11.',
        ],
      },
      {
        label: 'Changed',
        dotClass: 'bg-emerald-500',
        labelClass: 'text-emerald-700',
        items: [
          'Reconstructed the Prescribe logo into 4 clean vector layers (water, unbroken glass, capsule, medical cross).',
          'Updated the opening splash water glass to gently fill from the bottom with a slow periodic Tide Roll meniscus wave.',
          'Preserved crisp white glass shine in Obsidian Dark theme.',
        ],
      },
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026-12-13',
    latest: false,
    sections: [
      {
        label: 'Added',
        dotClass: 'bg-teal-600',
        labelClass: 'text-teal-700',
        items: [
          'Multi-system psychiatric diagnostic catalogs (DSM-5-TR, ICD-10-CM, ICD-11) with Settings switcher and A4 code toggle.',
          'Multi-diagnosis picker with specifiers, query (?) mode, and custom diagnosis fallback.',
          'Playwright E2E suite, expanded Vitest tests, and comprehensive README documentation.',
        ],
      },
      {
        label: 'Fixed',
        dotClass: 'bg-sky-500',
        labelClass: 'text-sky-700',
        items: [
          'Null/undefined dose guard in parseDoseValue, diagnosis picker focus/blur race, and A4 code stripping.',
        ],
      },
    ],
  },
];

export function ChangelogCard() {
  const [showFullHistory, setShowFullHistory] = useState(false);
  const visibleReleases = showFullHistory ? RELEASES : RELEASES.slice(0, 1);

  return (
    <section className="glass-panel space-y-4 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 pb-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <BookOpen className="zen-accent-text h-4 w-4 shrink-0" />
          <h2 className="truncate text-sm font-bold text-slate-900">Changelog</h2>
        </div>
        <button
          type="button"
          onClick={() => setShowFullHistory((prev) => !prev)}
          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200/80 bg-white/75 px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-white whitespace-nowrap"
        >
          {showFullHistory ? 'Latest Only' : 'Full History'}
          {showFullHistory ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      <div className="space-y-3 text-xs text-slate-600">
        {visibleReleases.map((release) => (
          <div
            key={release.version}
            className={`overflow-hidden rounded-2xl border ${
              release.latest
                ? 'border-teal-200/90 bg-teal-50/45'
                : 'border-slate-200/80 bg-white/50'
            }`}
          >
            <div
              className={`flex items-center justify-between border-b px-4 py-2.5 ${
                release.latest ? 'border-teal-200/80' : 'border-slate-200/70'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${
                    release.latest ? 'bg-teal-600 shadow-[0_0_8px_rgba(13,148,136,0.6)]' : 'bg-slate-400'
                  }`}
                />
                <span
                  className={`text-sm font-bold ${
                    release.latest ? 'text-teal-800' : 'text-slate-800'
                  }`}
                >
                  {release.version}
                </span>
                {release.latest && (
                  <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[10px] font-semibold text-teal-700">
                    Latest
                  </span>
                )}
              </div>
              <span className="font-mono text-[10px] text-slate-400">{release.date}</span>
            </div>

            <div className="space-y-2.5 px-4 py-3">
              {release.sections.map((section) => (
                <div key={section.label}>
                  <span
                    className={`mb-1.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest ${section.labelClass}`}
                  >
                    <span className={`inline-block h-1.5 w-1.5 rounded-full ${section.dotClass}`} />
                    {section.label}
                  </span>
                  <ul className="space-y-1 pl-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-0.5 text-slate-400">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
