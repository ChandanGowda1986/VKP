import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { COMPARISON_ROWS, PROCESS_STEPS } from '../data/business';

export const CompareAndProcess: React.FC = () => {
  const [onlyKeyDiffs, setOnlyKeyDiffs] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  const displayedRows = onlyKeyDiffs
    ? COMPARISON_ROWS.filter((row) => row.keyDiff)
    : COMPARISON_ROWS;

  return (
    <>
      {/* Vendor Comparison Section */}
      <section
        id="compare"
        className="border-b border-slate-200/80 bg-slate-50 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#07111f]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-sky-400">
                How We Compare
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-extrabold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white">
                VKP vs typical listing-only vendors
              </h2>
              <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
                Many solar and water dealers online are Bengaluru-based trade-portal listings. Here
                is where a local, full-service shop in Kanakapura stands out.
              </p>
            </div>

            <div className="flex items-center gap-1 self-start rounded-xl bg-slate-200/70 p-1 md:self-end dark:bg-slate-800/80">
              <button
                type="button"
                onClick={() => setOnlyKeyDiffs(false)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  !onlyKeyDiffs
                    ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                All Factors ({COMPARISON_ROWS.length})
              </button>
              <button
                type="button"
                onClick={() => setOnlyKeyDiffs(true)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  onlyKeyDiffs
                    ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                Key Differences (4)
              </button>
            </div>
          </div>

          <div className="reveal mt-10 overflow-x-auto rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-900 text-xs font-semibold text-white dark:border-slate-800 dark:bg-slate-950">
                  <th scope="col" className="w-1/4 px-6 py-4">
                    What matters
                  </th>
                  <th scope="col" className="w-[37.5%] px-6 py-4 text-slate-300">
                    Typical listing-only vendors
                  </th>
                  <th scope="col" className="w-[37.5%] bg-blue-700 px-6 py-4 text-white dark:bg-sky-600 dark:text-slate-950">
                    VKP Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
                {displayedRows.map((row) => (
                  <tr
                    key={row.factor}
                    className="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-6 py-4 font-semibold text-slate-950 dark:text-white">
                      {row.factor}
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{row.typical}</td>
                    <td className="bg-blue-50/45 px-6 py-4 font-semibold text-slate-900 dark:bg-sky-950/35 dark:text-slate-100">
                      <span className="inline-flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{row.vkp}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Based on a review of public trade-portal listings of solar water heater and water
            purifier dealers in Karnataka; individual vendors vary.
          </p>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section
        id="process"
        className="border-b border-slate-200/80 bg-white py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-sky-400">
              How It Works
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-extrabold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white">
              Simple 4-step process
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Select a step to see what to expect from your first call through ongoing AMC support.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const isCurrent = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  aria-pressed={isCurrent}
                  className={`reveal flex flex-col rounded-2xl border p-6 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                    isCurrent
                      ? 'border-amber-500 bg-amber-50/40 shadow-sm dark:border-amber-400 dark:bg-amber-400/10'
                      : 'border-slate-200 bg-slate-50/70 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isCurrent
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    Step {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{item.short}</p>
                </button>
              );
            })}
          </div>

          {/* Selected step detail panel */}
          <div className="mt-6 rounded-2xl border border-slate-200/90 bg-slate-50 px-6 py-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums dark:text-sky-400">
                  {PROCESS_STEPS[activeStep].step}. {PROCESS_STEPS[activeStep].title}
                </span>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {activeStep + 1} of {PROCESS_STEPS.length}
              </span>
            </div>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {PROCESS_STEPS[activeStep].detail}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
