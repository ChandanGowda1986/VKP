import React, { useState } from 'react';
import { ArrowRight, Sun, Droplets } from 'lucide-react';

interface SizingGuideProps {
  onApplyRecommendation: (quoteOption: string, note: string) => void;
}

type HouseholdSize = 'small' | 'medium' | 'large' | 'commercial';
type WaterSource = 'borewell' | 'municipal' | 'mixed';

const SIZE_CONFIG: Record<
  HouseholdSize,
  { label: string; sub: string; capacity: string; bathrooms: string; note: string }
> = {
  small: {
    label: '2–3 Members',
    sub: 'Compact home',
    capacity: '150L Solar Water Heater',
    bathrooms: '1–2 bathrooms',
    note: 'Balanced everyday hot water output with compact rooftop footprint.',
  },
  medium: {
    label: '4–5 Members',
    sub: 'Family home',
    capacity: '200L Solar Water Heater',
    bathrooms: '2–3 bathrooms',
    note: 'Most popular capacity for joint morning routines without electric backup spikes.',
  },
  large: {
    label: '6–8 Members',
    sub: 'Large residence',
    capacity: '300L Solar Water Heater',
    bathrooms: '3–4 bathrooms',
    note: 'High thermal storage built to handle continuous family usage comfortably.',
  },
  commercial: {
    label: 'Commercial',
    sub: 'Hostel / Lodge / Office',
    capacity: '300L+ Custom Solar Array',
    bathrooms: 'Multi-unit supply',
    note: 'Site visit recommended to pair collector capacity with tank placement and piping.',
  },
};

const WATER_CONFIG: Record<WaterSource, { label: string; recommendation: string; detail: string }> = {
  borewell: {
    label: 'Borewell Water',
    recommendation: 'RO + UV Multi-Stage Purifier',
    detail: 'Recommended for higher dissolved solids (TDS) with periodic sediment & membrane service.',
  },
  municipal: {
    label: 'Municipal / Soft Supply',
    recommendation: 'UV + UF Filtration System',
    detail: 'Retains essential minerals while protecting against microbial and sediment impurities.',
  },
  mixed: {
    label: 'Mixed Sources',
    recommendation: 'RO + UV + TDS Controller',
    detail: 'Flexible purification suited to homes switching between borewell and town water supply.',
  },
};

export const SizingGuide: React.FC<SizingGuideProps> = ({ onApplyRecommendation }) => {
  const [size, setSize] = useState<HouseholdSize>('medium');
  const [water, setWater] = useState<WaterSource>('borewell');

  const solarRec = SIZE_CONFIG[size];
  const waterRec = WATER_CONFIG[water];

  const handleQuoteSolar = () => {
    onApplyRecommendation(
      'Solar Water Heater',
      `Suggested capacity: ${solarRec.capacity} (${solarRec.label}, ${solarRec.bathrooms}). Please share quotation and site check details.`
    );
  };

  const handleQuoteWater = () => {
    onApplyRecommendation(
      'Water Purifier / Filter',
      `Water source: ${waterRec.label}. Suggested setup: ${waterRec.recommendation}. Please share options and AMC plans.`
    );
  };

  return (
    <section className="border-b border-slate-200/80 bg-white py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid lg:grid-cols-12">
            {/* Controls Column */}
            <div className="border-b border-slate-200 p-6 sm:p-8 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-slate-800">
              <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-sky-400">
                Quick Sizing Helper
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Find the right solar &amp; water setup
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Select your household size and water source below for a practical starting
                recommendation from our 150L–300L solar range and RO/UV filters.
              </p>

              {/* Step 1: Household Size */}
              <div className="mt-7">
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  1. Household or building size
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(Object.keys(SIZE_CONFIG) as HouseholdSize[]).map((key) => {
                    const active = size === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSize(key)}
                        className={`rounded-xl border px-3 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                          active
                            ? 'border-amber-500 bg-white shadow-sm dark:border-amber-400 dark:bg-slate-950'
                            : 'border-slate-200 bg-white/60 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-slate-600'
                        }`}
                      >
                        <div className="font-display text-sm font-bold text-slate-950 dark:text-white">
                          {SIZE_CONFIG[key].label}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {SIZE_CONFIG[key].sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Water Source */}
              <div className="mt-6">
                <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  2. Primary water source
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(Object.keys(WATER_CONFIG) as WaterSource[]).map((key) => {
                    const active = water === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setWater(key)}
                        className={`rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
                        }`}
                      >
                        {WATER_CONFIG[key].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Recommendation Readout */}
            <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-5 dark:bg-slate-950/70">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400">
                    <Sun className="h-4 w-4" aria-hidden="true" />
                    Suggested Solar System
                  </div>
                  <div className="mt-1.5 font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                    {solarRec.capacity}
                  </div>
                  <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {solarRec.label} · {solarRec.bathrooms}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {solarRec.note}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
                    <Droplets className="h-4 w-4" aria-hidden="true" />
                    Suggested Water Purifier
                  </div>
                  <div className="mt-1.5 font-display text-xl font-bold text-slate-950 dark:text-white">
                    {waterRec.recommendation}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {waterRec.detail}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleQuoteSolar}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 whitespace-nowrap transition-colors hover:bg-amber-400"
                >
                  Quote this solar size
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleQuoteWater}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  Quote purifier
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
