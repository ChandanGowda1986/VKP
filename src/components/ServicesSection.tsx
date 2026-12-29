import React, { useState } from 'react';
import { ArrowRight, Check, X, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, ServiceCategory, ServiceItem } from '../data/business';
import { ServiceArtwork } from './ServiceArtwork';

interface ServicesSectionProps {
  onEnquire: (quoteOption: string, note?: string) => void;
  selectedServiceId: string | null;
  onOpenService: (serviceId: string | null) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (6)' },
  { id: 'energy-water', label: 'Energy & Water' },
  { id: 'appliances', label: 'Home Appliances' },
  { id: 'it-power', label: 'IT & Power' },
];

const BENTO_SPANS: Record<string, string> = {
  'solar-water-heaters': 'lg:col-span-4',
  'kitchen-chimneys': 'lg:col-span-2',
  'ups-power-backup': 'lg:col-span-2',
  'water-purifiers': 'lg:col-span-4',
  'computer-services': 'lg:col-span-3',
  'it-solutions': 'lg:col-span-3',
};

const DISPLAY_ORDER = [
  'solar-water-heaters',
  'kitchen-chimneys',
  'ups-power-backup',
  'water-purifiers',
  'computer-services',
  'it-solutions',
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onEnquire,
  selectedServiceId,
  onOpenService,
}) => {
  const [filter, setFilter] = useState<ServiceCategory>('all');

  const activeModalService: ServiceItem | null =
    selectedServiceId ? SERVICES.find((s) => s.id === selectedServiceId) ?? null : null;

  const visibleServices =
    filter === 'all'
      ? DISPLAY_ORDER.map((id) => SERVICES.find((s) => s.id === id)!).filter(Boolean)
      : SERVICES.filter((s) => s.category === filter);

  const handleSpotlightMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="services"
      className="border-b border-slate-200/80 bg-white py-20 sm:py-24 dark:border-slate-800/80 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-sky-400">
              Products &amp; Services
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-extrabold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white">
              Everything you need, under one roof
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
              Six categories of sales, neat installation, repairs, and annual maintenance for homes,
              offices, and commercial establishments in Kanakapura.
            </p>
          </div>

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1 self-start rounded-xl bg-slate-100 p-1 lg:self-end dark:bg-slate-900"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm dark:bg-slate-800 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid (all view) or Clean 2-col (filtered) */}
        <div
          className={`mt-10 grid gap-6 ${
            filter === 'all' ? 'md:grid-cols-2 lg:grid-cols-6' : 'md:grid-cols-2'
          }`}
        >
          {visibleServices.map((service) => {
            const isWide = filter === 'all' && (service.id === 'solar-water-heaters' || service.id === 'water-purifiers');
            return (
              <article
                key={service.id}
                onMouseMove={handleSpotlightMove}
                className={`card-spotlight reveal group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/70 transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-700 ${
                  filter === 'all' ? BENTO_SPANS[service.id] ?? 'lg:col-span-3' : ''
                }`}
              >
                <div className={`grid flex-1 ${isWide ? 'sm:grid-cols-12' : 'grid-cols-1'}`}>
                  {/* Visual Canvas */}
                  <div
                    className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br p-5 ${service.accentGradient} ${
                      isWide ? 'min-h-[190px] sm:col-span-5 sm:min-h-full' : 'h-[160px]'
                    }`}
                  >
                    <div className="h-full max-h-[145px] w-full max-w-[260px] transition-transform duration-300 group-hover:scale-[1.04]">
                      <ServiceArtwork id={service.id} />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className={`flex flex-1 flex-col p-6 ${isWide ? 'sm:col-span-7' : ''}`}>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-medium">
                        {service.number}. {service.categoryLabel}
                      </span>
                      <span className="font-mono tabular-nums">{service.specRange}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                      <button
                        type="button"
                        onClick={() => onEnquire(service.quoteOption)}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300"
                      >
                        Request Quote
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenService(service.id)}
                        className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        View details
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => onOpenService(null)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`relative flex h-44 items-center justify-center bg-gradient-to-br p-6 ${activeModalService.accentGradient}`}
            >
              <button
                type="button"
                onClick={() => onOpenService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/45 text-white transition-colors hover:bg-slate-950/70"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="h-full max-h-[140px] w-full max-w-[260px]">
                <ServiceArtwork id={activeModalService.id} />
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono font-medium">
                  {activeModalService.number}. {activeModalService.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">{activeModalService.specRange}</span>
              </div>

              <h3
                id="service-modal-title"
                className="mt-2 font-display text-2xl font-extrabold text-slate-950 dark:text-white"
              >
                {activeModalService.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeModalService.summary}
              </p>

              <div className="mt-5 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Best suited for
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {activeModalService.fit}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Service &amp; AMC care
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {activeModalService.supportNote}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">
                {activeModalService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onEnquire(activeModalService.quoteOption);
                    onOpenService(null);
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-400"
                >
                  Request Free Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello VKP Enterprise, I would like to enquire about ${activeModalService.title}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
