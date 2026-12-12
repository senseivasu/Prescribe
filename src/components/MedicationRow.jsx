import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { calculateMedicationQty } from '../utils/rxUtils.js';

const DOSE_CHIPS = ['0', '½', '1', '1½', '2', 'SOS'];
const DAY_CHIPS = ['7', '15', '30', '60'];

export function MedicationRow({
  item,
  index,
  totalRows,
  drugs,
  onChange,
  onRemove,
  onMove,
  onSaveCustomDrug,
}) {
  const [showDrugMenu, setShowDrugMenu] = useState(false);
  const [activeDoseSlot, setActiveDoseSlot] = useState(null);
  const drugBlurRef = useRef(null);
  const doseBlurRef = useRef(null);

  useEffect(() => {
    return () => {
      if (drugBlurRef.current) clearTimeout(drugBlurRef.current);
      if (doseBlurRef.current) clearTimeout(doseBlurRef.current);
    };
  }, []);

  const matchedDrugs = useMemo(() => {
    const q = item.medicineFormulation.trim().toLowerCase();
    if (!q) return drugs.slice(0, 10);
    return drugs
      .filter(
        (d) =>
          d.generic.toLowerCase().includes(q) ||
          d.brands.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [drugs, item.medicineFormulation]);

  const selectedCatalogDrug = useMemo(() => {
    const val = item.medicineFormulation.toLowerCase();
    return drugs.find((d) => val.includes(d.generic.toLowerCase()));
  }, [drugs, item.medicineFormulation]);

  const updateField = (patch) => {
    const next = { ...item, ...patch };
    if (!next.qtyManual) {
      next.qty = calculateMedicationQty(next);
    }
    onChange(next);
  };

  const handleSelectDrug = (drug) => {
    const firstBrand = drug.brands.split('/')[0]?.trim();
    const label = firstBrand
      ? `${drug.route.split(' ')[0]} ${drug.generic} (${firstBrand}) - ${drug.route.includes('IM') ? 'IM' : 'Oral'}`
      : `${drug.route} ${drug.generic}`;

    const patch = {
      medicineFormulation: label,
      strengthDosage: item.strengthDosage || drug.commonStrengths[0] || '',
    };

    if (!item.morning && !item.noon && !item.evening && !item.night && drug.defaultDosage) {
      patch.morning = drug.defaultDosage.morning ?? '0';
      patch.noon = drug.defaultDosage.noon ?? '0';
      patch.evening = drug.defaultDosage.evening ?? '0';
      patch.night = drug.defaultDosage.night ?? '0';
    }

    if (!item.days) {
      patch.days = '15';
    }

    updateField(patch);
    setShowDrugMenu(false);
  };

  const isExactKnownDrug = useMemo(() => {
    const val = item.medicineFormulation.trim().toLowerCase();
    if (!val) return true;
    return drugs.some((d) => val.includes(d.generic.toLowerCase()));
  }, [drugs, item.medicineFormulation]);

  return (
    <div className="glass-subtle rounded-xl p-3 transition hover:bg-white/75">
      {/* Mobile-only compact card header */}
      <div className="mb-2.5 flex items-center justify-between border-b border-slate-200/50 pb-2 sm:hidden">
        <div className="flex items-center gap-2">
          <span className="zen-accent-bar inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white">
            {index + 1}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => onMove(-1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/70 text-slate-500 hover:text-slate-800 disabled:opacity-25"
              title="Move up"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              disabled={index === totalRows - 1}
              onClick={() => onMove(1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/70 text-slate-500 hover:text-slate-800 disabled:opacity-25"
              title="Move down"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600"
          title="Remove medication"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-start sm:gap-2">
        <div className="hidden items-center gap-1 pt-1.5 sm:flex">
          <span className="zen-accent-bar inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white">
            {index + 1}
          </span>
          <div className="flex flex-col">
            <button
              type="button"
              disabled={index === 0}
              onClick={() => onMove(-1)}
              className="text-slate-400 hover:text-slate-700 disabled:opacity-25"
              title="Move up"
            >
              <ArrowUp className="h-3 w-3" />
            </button>
            <button
              type="button"
              disabled={index === totalRows - 1}
              onClick={() => onMove(1)}
              className="text-slate-400 hover:text-slate-700 disabled:opacity-25"
              title="Move down"
            >
              <ArrowDown className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="relative min-w-[210px] flex-1">
          <label className="mb-0.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Medicine + Formulation (Generic / Brand + Route)
          </label>
          <div className="flex gap-1">
            <input
              type="text"
              value={item.medicineFormulation}
              aria-expanded={showDrugMenu && matchedDrugs.length > 0}
              onFocus={() => setShowDrugMenu(true)}
              onBlur={() => {
                if (drugBlurRef.current) clearTimeout(drugBlurRef.current);
                drugBlurRef.current = setTimeout(() => setShowDrugMenu(false), 180);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setShowDrugMenu(false);
              }}
              onChange={(e) => {
                updateField({ medicineFormulation: e.target.value });
                setShowDrugMenu(true);
              }}
              placeholder="Generic or brand (e.g. Escitalopram)"
              className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1.5 text-sm focus:border-slate-400 focus:bg-white focus:outline-none"
            />
            {!isExactKnownDrug && item.medicineFormulation.trim().length > 2 && (
              <button
                type="button"
                onClick={() =>
                  onSaveCustomDrug(item.medicineFormulation.trim(), item.strengthDosage.trim())
                }
                title="Save to custom drug library"
                className="zen-pill shrink-0 rounded-lg px-2 py-1 text-xs font-semibold hover:opacity-90"
              >
                <Plus className="inline h-3.5 w-3.5" /> Save
              </button>
            )}
          </div>

          {showDrugMenu && matchedDrugs.length > 0 && (
            <div className="absolute left-0 right-0 top-full z-30 mt-1 max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur-md">
              {matchedDrugs.map((drug) => (
                <button
                  key={drug.id}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelectDrug(drug);
                  }}
                  className="flex w-full items-center justify-between border-b border-slate-100 px-3 py-2 text-left text-xs hover:bg-slate-50"
                >
                  <div>
                    <div className="font-semibold text-slate-800">
                      {drug.route.split(' ')[0]} {drug.generic}
                    </div>
                    <div className="text-[11px] text-slate-500">{drug.brands}</div>
                  </div>
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                    {drug.category}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="w-full sm:w-36">
          <label className="mb-0.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            Strength / Dosage
          </label>
          <input
            type="text"
            value={item.strengthDosage}
            onChange={(e) => updateField({ strengthDosage: e.target.value })}
            placeholder="e.g. 10 mg"
            className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1.5 text-sm focus:border-slate-400 focus:bg-white focus:outline-none"
          />
          {selectedCatalogDrug && selectedCatalogDrug.commonStrengths.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-1">
              {selectedCatalogDrug.commonStrengths.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => updateField({ strengthDosage: st })}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                    item.strengthDosage === st
                      ? 'zen-btn-primary'
                      : 'bg-white/80 text-slate-600 hover:bg-white'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hidden pt-5 sm:block">
          <button
            type="button"
            onClick={onRemove}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
            title="Remove medication"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
        {[
          { key: 'morning', label: 'Morning' },
          { key: 'noon', label: 'Noon' },
          { key: 'evening', label: 'Evening' },
          { key: 'night', label: 'Night' },
        ].map((slot) => (
          <div key={slot.key} className="relative">
            <label className="mb-0.5 block text-[11px] font-medium text-slate-600">
              {slot.label}
            </label>
            <input
              type="text"
              inputMode="decimal"
              value={item[slot.key]}
              onFocus={() => setActiveDoseSlot(slot.key)}
              onBlur={() => {
                if (doseBlurRef.current) clearTimeout(doseBlurRef.current);
                doseBlurRef.current = setTimeout(() => setActiveDoseSlot(null), 160);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setActiveDoseSlot(null);
              }}
              onChange={(e) => updateField({ [slot.key]: e.target.value })}
              placeholder="0"
              className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1 text-center text-sm font-medium focus:border-slate-400 focus:bg-white focus:outline-none"
            />
            {activeDoseSlot === slot.key && (
              <div className="absolute left-0 top-full z-20 mt-1 flex gap-1 rounded-lg border border-slate-200 bg-white p-1 shadow-md">
                {DOSE_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      updateField({ [slot.key]: chip });
                      setActiveDoseSlot(null);
                    }}
                    className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-700 hover:bg-slate-800 hover:text-white"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        <div>
          <label className="mb-0.5 block text-[11px] font-medium text-slate-600">Days</label>
          <input
            type="text"
            inputMode="numeric"
            value={item.days}
            onChange={(e) => updateField({ days: e.target.value })}
            placeholder="15"
            className="w-full rounded-lg border border-slate-200/90 bg-white/80 px-2 py-1 text-center text-sm font-medium focus:border-slate-400 focus:bg-white focus:outline-none"
          />
          <div className="mt-1.5 grid grid-cols-4 gap-1">
            {DAY_CHIPS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => updateField({ days: d })}
                className={`min-h-[32px] rounded-lg px-1 py-1 text-center text-[11px] font-medium ${
                  item.days === d ? 'zen-btn-primary' : 'bg-white/80 text-slate-600 hover:bg-white'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-0.5 flex items-center justify-between text-[11px] font-medium text-slate-600">
            <span>Qty</span>
            {item.qtyManual && (
              <button
                type="button"
                onClick={() => {
                  const autoQty = calculateMedicationQty(item);
                  onChange({ ...item, qtyManual: false, qty: autoQty });
                }}
                className="zen-accent-text text-[10px] underline"
              >
                Auto
              </button>
            )}
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={item.qty}
            onChange={(e) =>
              onChange({
                ...item,
                qty: e.target.value,
                qtyManual: e.target.value.trim() !== '',
              })
            }
            placeholder="Auto"
            className="w-full rounded-lg border border-slate-200/90 bg-white/60 px-2 py-1 text-center text-sm font-semibold text-slate-800 focus:border-slate-400 focus:bg-white focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
