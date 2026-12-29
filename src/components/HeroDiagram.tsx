import React, { useState } from 'react';
import { Sun, Droplets, Zap, ArrowUpRight } from 'lucide-react';

type ActiveNode = 'solar' | 'water' | 'power';

interface NodeMeta {
  id: ActiveNode;
  label: string;
  spec: string;
  detail: string;
  serviceId: string;
  accentText: string;
}

const NODE_DETAILS: Record<ActiveNode, NodeMeta> = {
  solar: {
    id: 'solar',
    label: 'Solar Thermal Heating',
    spec: '150L – 300L Systems',
    detail: 'Rooftop solar water heaters with insulated tanks, installation, and annual descaling.',
    serviceId: 'solar-water-heaters',
    accentText: 'text-amber-600 dark:text-amber-400',
  },
  water: {
    id: 'water',
    label: 'RO & UV Purification',
    spec: 'Domestic & Commercial',
    detail: 'Multi-stage filtration for clean drinking water with filter replacement and AMC.',
    serviceId: 'water-purifiers',
    accentText: 'text-sky-600 dark:text-sky-400',
  },
  power: {
    id: 'power',
    label: 'UPS, Computers & IT',
    spec: 'Home & Office Setup',
    detail: 'Backup power, battery care, desktops, Wi-Fi/LAN networking, and printer support.',
    serviceId: 'ups-power-backup',
    accentText: 'text-teal-600 dark:text-teal-400',
  },
};

interface HeroDiagramProps {
  onSelectService: (serviceId: string) => void;
}

export const HeroDiagram: React.FC<HeroDiagramProps> = ({ onSelectService }) => {
  const [active, setActive] = useState<ActiveNode>('solar');
  const current = NODE_DETAILS[active];

  return (
    <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-24px_rgba(11,31,58,0.18)] dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)]">
      {/* Interactive Mode Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800/80">
          {(
            [
              { id: 'solar', label: 'Solar', icon: Sun },
              { id: 'water', label: 'Water', icon: Droplets },
              { id: 'power', label: 'UPS & IT', icon: Zap },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const isSelected = active === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
        <span className="hidden font-mono text-[11px] font-medium text-slate-500 sm:inline dark:text-slate-400">
          Interactive schematic
        </span>
      </div>

      {/* Architectural Home System SVG */}
      <div className="relative flex flex-1 items-center justify-center bg-gradient-to-br from-sky-50/90 via-white to-amber-50/50 px-4 py-5 dark:from-slate-950 dark:via-slate-900 dark:to-[#0c2038]">
        <svg
          viewBox="0 0 460 320"
          className="h-auto w-full max-w-[440px] animate-float-gentle"
          role="img"
          aria-label="Interactive home schematic connecting solar water heating, RO water purification, and UPS with IT backup"
        >
          <defs>
            <linearGradient id="roofGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f294d" />
              <stop offset="100%" stopColor="#1b437a" />
            </linearGradient>
            <linearGradient id="collectorBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="sunGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffe184" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          {/* Subtle blueprint rings */}
          <circle
            cx="372"
            cy="64"
            r="56"
            fill="none"
            stroke="#f59e0b"
            strokeOpacity={active === 'solar' ? '0.35' : '0.12'}
            strokeDasharray="4 6"
            className="animate-sun-orbit"
          />
          <circle
            cx="372"
            cy="64"
            r="34"
            fill="url(#sunGlow)"
            opacity={active === 'solar' ? '0.96' : '0.55'}
            className="transition-opacity duration-300"
          />
          <circle
            cx="372"
            cy="64"
            r="44"
            fill="#fbbf24"
            opacity={active === 'solar' ? '0.2' : '0.06'}
            className="animate-pulse-ring"
          />

          {/* Sun-to-panel beams */}
          <g
            stroke="#f59e0b"
            strokeWidth="2"
            strokeLinecap="round"
            opacity={active === 'solar' ? '0.8' : '0.22'}
            className="transition-opacity duration-300"
          >
            <line x1="336" y1="80" x2="210" y2="118" className="animate-flow-dash" />
            <line x1="340" y1="90" x2="180" y2="132" className="animate-flow-dash" />
          </g>

          {/* Ground line */}
          <line x1="28" y1="282" x2="432" y2="282" stroke="#94a3b8" strokeOpacity="0.4" strokeWidth="2" />

          {/* Main house body */}
          <rect
            x="66"
            y="168"
            width="304"
            height="114"
            rx="8"
            className="fill-white stroke-slate-300 dark:fill-slate-800 dark:stroke-slate-600"
            strokeWidth="2"
          />
          {/* Floor divider */}
          <line x1="66" y1="226" x2="370" y2="226" stroke="#cbd5e1" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Room divider */}
          <line x1="218" y1="168" x2="218" y2="282" stroke="#cbd5e1" strokeOpacity="0.45" strokeWidth="1.5" />

          {/* Roof */}
          <path d="M44 172 L218 74 L392 172 Z" fill="url(#roofGrad)" />

          {/* Clickable Solar Water Heater Group */}
          <g
            onClick={() => setActive('solar')}
            className="cursor-pointer transition-opacity duration-200"
            opacity={active === 'solar' ? '1' : '0.78'}
          >
            <g transform="rotate(-24 146 130)">
              <rect
                x="88"
                y="108"
                width="124"
                height="50"
                rx="4"
                fill="url(#collectorBlue)"
                stroke={active === 'solar' ? '#fbbf24' : '#bfdbfe'}
                strokeWidth={active === 'solar' ? '3' : '2'}
              />
              <path
                d="M108 108 V158 M128 108 V158 M148 108 V158 M168 108 V158 M188 108 V158 M88 133 H212"
                stroke="#bfdbfe"
                strokeWidth="1.2"
                opacity="0.85"
              />
            </g>
            <rect
              x="218"
              y="88"
              width="78"
              height="34"
              rx="17"
              fill="#f1f5f9"
              stroke={active === 'solar' ? '#f59e0b' : '#94a3b8'}
              strokeWidth={active === 'solar' ? '2.5' : '2'}
            />
            <path d="M196 122 L222 108" stroke="#cbd5e1" strokeWidth="4" strokeLinecap="round" />
            <circle
              cx="166"
              cy="126"
              r="18"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2"
              opacity={active === 'solar' ? '0.9' : '0'}
              className="animate-pulse-ring"
            />
          </g>

          {/* Clickable Water Purifier Zone (left interior) */}
          <g
            onClick={() => setActive('water')}
            className="cursor-pointer transition-opacity duration-200"
            opacity={active === 'water' ? '1' : '0.82'}
          >
            <rect
              x="82"
              y="182"
              width="120"
              height="86"
              rx="8"
              fill={active === 'water' ? '#e0f2fe' : '#f1f5f9'}
              fillOpacity={active === 'water' ? '0.85' : '0.45'}
              stroke={active === 'water' ? '#0284c7' : 'transparent'}
              strokeWidth="2"
              className="dark:fill-sky-950/60"
            />
            {/* RO Unit */}
            <rect x="100" y="196" width="38" height="58" rx="6" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.5" />
            <path d="M119 208 C113 216 111 220 111 225 a8 8 0 0 0 16 0 c0-5-2-9-8-17z" fill="#ffffff" />
            <path d="M138 228 H184" stroke="#0284c7" strokeWidth="2.5" className="animate-flow-dash" strokeLinecap="round" />
            {/* Glass of pure water */}
            <rect x="166" y="236" width="18" height="22" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
            <text x="142" y="264" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] font-medium dark:fill-slate-300">
              RO / UV Unit
            </text>
          </g>

          {/* Clickable UPS & IT Zone (right interior) */}
          <g
            onClick={() => setActive('power')}
            className="cursor-pointer transition-opacity duration-200"
            opacity={active === 'power' ? '1' : '0.82'}
          >
            <rect
              x="234"
              y="182"
              width="120"
              height="86"
              rx="8"
              fill={active === 'power' ? '#ccfbf1' : '#f1f5f9'}
              fillOpacity={active === 'power' ? '0.65' : '0.45'}
              stroke={active === 'power' ? '#0d9488' : 'transparent'}
              strokeWidth="2"
              className="dark:fill-teal-950/60"
            />
            {/* UPS Box */}
            <rect x="248" y="210" width="32" height="42" rx="5" fill="#0f172a" stroke="#14b8a6" strokeWidth="1.5" />
            <path d="M265 218 L259 229 H264 L261 239 L270 227 H265 Z" fill="#fde047" />
            {/* Cable to workstation */}
            <path d="M280 232 H298" stroke="#0d9488" strokeWidth="2.5" className="animate-flow-dash" strokeLinecap="round" />
            {/* Workstation screen */}
            <rect x="298" y="198" width="44" height="32" rx="4" fill="#1e293b" stroke="#99f6e4" strokeWidth="1.5" />
            <rect x="303" y="203" width="34" height="22" rx="2" fill="#0ea5e9" fillOpacity="0.4" />
            <rect x="313" y="230" width="14" height="6" fill="#64748b" />
            <rect x="306" y="236" width="28" height="4" rx="2" fill="#94a3b8" />
            <text x="294" y="264" textAnchor="middle" className="fill-slate-600 font-mono text-[9px] font-medium dark:fill-slate-300">
              UPS &amp; IT Node
            </text>
          </g>

          {/* Pipe from solar tank down to interior */}
          <path
            d="M256 122 V168 H160 V196"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2.5"
            strokeOpacity={active === 'solar' ? '0.9' : '0.35'}
            className="animate-flow-dash"
          />
        </svg>
      </div>

      {/* Contextual Active Node Readout */}
      <div className="flex flex-col gap-3 border-t border-slate-200/80 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs">
            <span className={`font-semibold ${current.accentText}`}>{current.label}</span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-slate-500 tabular-nums dark:text-slate-400">
              {current.spec}
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{current.detail}</p>
        </div>
        <button
          type="button"
          onClick={() => onSelectService(current.serviceId)}
          className="inline-flex items-center gap-1 self-start rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:border-slate-300 hover:bg-slate-50 sm:self-center dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          View details
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
