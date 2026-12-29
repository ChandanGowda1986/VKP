import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { BUSINESS_INFO, STATS } from '../data/business';
import { HeroDiagram } from './HeroDiagram';

interface HeroProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectService: (serviceId: string) => void;
}

const AnimatedStat: React.FC<{ numeric: number | null; fallback: string; suffix: string }> = ({
  numeric,
  fallback,
  suffix,
}) => {
  const [display, setDisplay] = useState<string>(numeric !== null ? `${numeric}${suffix}` : fallback);
  const startedRef = useRef(false);
  const spanRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (numeric === null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = spanRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = numeric > 100 ? numeric - 60 : 0;
          const duration = 650;
          const t0 = performance.now();

          const step = (now: number) => {
            const elapsed = Math.min(1, (now - t0) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            const val = Math.round(start + (numeric - start) * eased);
            setDisplay(`${val}${suffix}`);
            if (elapsed < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [numeric, suffix]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {display}
    </span>
  );
};

export const Hero: React.FC<HeroProps> = ({ theme, onToggleTheme, onSelectService }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50 pt-10 pb-14 sm:pt-14 sm:pb-20 dark:border-slate-800/80 dark:bg-[#07111f]"
    >
      {/* Subtle architectural grid & ambient solar wash */}
      <div className="hero-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[460px] w-[460px] rounded-full bg-amber-300/20 blur-3xl dark:bg-sky-500/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-sky-300/18 blur-3xl dark:bg-amber-400/8"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Hero 2-Column Split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            {/* Unboxed editorial metadata line (zero pill boxes) */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-blue-700 dark:text-sky-400">
                {BUSINESS_INFO.subBrand}
              </span>
              <span aria-hidden="true">·</span>
              <span>Kanakapura, Karnataka</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Since {BUSINESS_INFO.since}</span>
            </div>

            <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4.3vw,3.55rem)] leading-[1.09] font-extrabold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white">
              Reliable Solar, Water Purification &amp;{' '}
              <span className="bg-gradient-to-r from-blue-700 via-sky-600 to-amber-600 bg-clip-text text-transparent dark:from-sky-400 dark:via-blue-300 dark:to-amber-300">
                IT Solutions
              </span>{' '}
              Under One Roof
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-600 sm:text-[1.05rem] dark:text-slate-300">
              One-stop local partner in Kanakapura for solar water heaters, RO/UV water purifiers,
              kitchen chimneys, UPS power backup, computers, and IT support — complete with sales,
              installation, AMC, and service.
            </p>

            {/* Primary CTA + Secondary Action */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 whitespace-nowrap shrink-0 shadow-[0_10px_24px_-12px_rgba(240,156,0,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 dark:focus-visible:outline-white"
              >
                Get Free Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:border-slate-400 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Explore Services
              </a>
            </div>

            {/* Quiet unboxed capability summary + discreet Light/Dark theme switch */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>Residential &amp; Commercial · In-house IT &amp; Appliance Teams · After-sales AMC</span>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    Light
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                    Dark
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroDiagram onSelectService={onSelectService} />
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-200/90 md:grid-cols-4 dark:border-slate-800 dark:bg-slate-800">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-center bg-white px-5 py-6 text-center transition-colors hover:bg-slate-50/90 dark:bg-slate-900/95 dark:hover:bg-slate-900"
            >
              <div className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                <AnimatedStat numeric={stat.numeric} fallback={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1.5 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
