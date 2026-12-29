import React from 'react';

interface ServiceArtworkProps {
  id: string;
}

export const ServiceArtwork: React.FC<ServiceArtworkProps> = ({ id }) => {
  switch (id) {
    case 'solar-water-heaters':
      return (
        <svg
          viewBox="0 0 260 150"
          className="h-full w-full"
          role="img"
          aria-label="Solar water heater collector and insulated storage tank diagram"
        >
          <defs>
            <linearGradient id="solarPanelGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#0f2957" />
            </linearGradient>
            <linearGradient id="tankGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          {/* Ambient sun arc */}
          <circle cx="206" cy="36" r="22" fill="#ffd970" opacity="0.28" className="animate-pulse-ring" />
          <circle cx="206" cy="36" r="13" fill="#ffd970" />
          {/* Sun rays */}
          <g stroke="#ffe799" strokeWidth="2" strokeLinecap="round" opacity="0.7">
            <line x1="206" y1="12" x2="206" y2="17" />
            <line x1="184" y1="36" x2="189" y2="36" />
            <line x1="190" y1="20" x2="194" y2="24" />
            <line x1="222" y1="20" x2="218" y2="24" />
            <line x1="168" y1="62" x2="182" y2="50" strokeDasharray="3 4" />
          </g>
          {/* Support frame */}
          <path d="M52 124 L82 88 M142 124 L142 58 M42 124 L182 124" stroke="rgba(255,255,255,0.65)" strokeWidth="3.5" strokeLinecap="round" />
          {/* Insulated storage cylinder */}
          <rect x="116" y="34" width="66" height="32" rx="16" fill="url(#tankGrad)" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" />
          <rect x="130" y="34" width="4" height="32" fill="#94a3b8" opacity="0.45" />
          <rect x="164" y="34" width="4" height="32" fill="#94a3b8" opacity="0.45" />
          {/* Tilted evacuated collector */}
          <g transform="rotate(-24 94 86)">
            <rect x="44" y="64" width="96" height="44" rx="5" fill="url(#solarPanelGrad)" stroke="#e2eeff" strokeWidth="2.5" />
            <line x1="60" y1="64" x2="60" y2="108" stroke="#93c5fd" strokeWidth="1.5" opacity="0.7" />
            <line x1="76" y1="64" x2="76" y2="108" stroke="#93c5fd" strokeWidth="1.5" opacity="0.7" />
            <line x1="92" y1="64" x2="92" y2="108" stroke="#93c5fd" strokeWidth="1.5" opacity="0.7" />
            <line x1="108" y1="64" x2="108" y2="108" stroke="#93c5fd" strokeWidth="1.5" opacity="0.7" />
            <line x1="124" y1="64" x2="124" y2="108" stroke="#93c5fd" strokeWidth="1.5" opacity="0.7" />
            <line x1="44" y1="86" x2="140" y2="86" stroke="#93c5fd" strokeWidth="1" opacity="0.5" />
          </g>
          {/* Heat pipe indicator */}
          <path d="M118 68 L138 52" stroke="#ffc444" strokeWidth="2.5" className="animate-flow-dash" strokeLinecap="round" />
        </svg>
      );

    case 'water-purifiers':
      return (
        <svg
          viewBox="0 0 260 150"
          className="h-full w-full"
          role="img"
          aria-label="Multi-stage RO and UV water purifier unit schematic"
        >
          <defs>
            <linearGradient id="dropGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          {/* Ripples */}
          <ellipse cx="130" cy="126" rx="74" ry="10" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <ellipse cx="130" cy="126" rx="48" ry="6" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
          {/* Purifier chassis */}
          <rect x="92" y="18" width="76" height="102" rx="12" fill="#f8fafc" stroke="rgba(255,255,255,0.85)" strokeWidth="2" />
          <rect x="102" y="28" width="56" height="44" rx="7" fill="#bae6fd" />
          {/* Pure drop */}
          <path
            d="M130 34 C121 45 117 51 117 58 a13 13 0 0 0 26 0 c0-7-4-13-13-24z"
            fill="url(#dropGrad)"
          />
          <circle cx="126" cy="54" r="2.2" fill="#ffffff" opacity="0.85" />
          {/* Flow stages */}
          <path d="M52 50 H92" stroke="#bae6fd" strokeWidth="2.5" className="animate-flow-dash" strokeLinecap="round" />
          <path d="M168 50 H208" stroke="#ffffff" strokeWidth="2.5" className="animate-flow-dash" strokeLinecap="round" />
          {/* Dispenser indicator */}
          <rect x="116" y="84" width="28" height="4" rx="2" fill="#0284c7" />
          <rect x="112" y="98" width="36" height="10" rx="5" fill="#cbd5e1" />
          <circle cx="130" cy="103" r="3" fill="#0369a1" />
          {/* Stage markers */}
          <circle cx="62" cy="50" r="8" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
          <circle cx="198" cy="50" r="8" fill="rgba(255,255,255,0.22)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
        </svg>
      );

    case 'kitchen-chimneys':
      return (
        <svg
          viewBox="0 0 220 140"
          className="h-full w-full"
          role="img"
          aria-label="Modern wall-mounted kitchen chimney illustration"
        >
          {/* Duct */}
          <rect x="92" y="12" width="36" height="46" rx="2" fill="#e2e8f0" />
          <line x1="92" y1="30" x2="128" y2="30" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Canopy */}
          <path d="M46 92 L76 58 H144 L174 92 Z" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="46" y="90" width="128" height="8" rx="3" fill="#334155" />
          {/* Controls */}
          <circle cx="88" cy="94" r="2" fill="#fbbf24" />
          <circle cx="102" cy="94" r="2" fill="#94a3b8" />
          <circle cx="116" cy="94" r="2" fill="#94a3b8" />
          <circle cx="130" cy="94" r="2" fill="#94a3b8" />
          {/* Airflow lines */}
          <path d="M84 126 C84 114 90 112 90 102" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" className="animate-flow-dash" strokeLinecap="round" />
          <path d="M110 128 C110 114 110 112 110 102" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" className="animate-flow-dash" strokeLinecap="round" />
          <path d="M136 126 C136 114 130 112 130 102" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" className="animate-flow-dash" strokeLinecap="round" />
        </svg>
      );

    case 'ups-power-backup':
      return (
        <svg
          viewBox="0 0 220 140"
          className="h-full w-full"
          role="img"
          aria-label="UPS inverter and battery backup unit diagram"
        >
          {/* Outer frame */}
          <rect x="64" y="20" width="92" height="100" rx="12" fill="#0f2027" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
          {/* Digital display */}
          <rect x="78" y="34" width="64" height="28" rx="6" fill="#0d9488" />
          <path d="M112 39 L104 49 H111 L107 58 L118 46 H111 Z" fill="#fef08a" />
          {/* Battery charge bars */}
          <rect x="82" y="76" width="12" height="22" rx="3" fill="#2dd4bf" />
          <rect x="98" y="76" width="12" height="22" rx="3" fill="#2dd4bf" />
          <rect x="114" y="76" width="12" height="22" rx="3" fill="#5eead4" />
          <rect x="130" y="76" width="12" height="22" rx="3" fill="rgba(255,255,255,0.2)" />
          {/* Power sine wave */}
          <path d="M26 72 Q36 52 46 72 T64 72" fill="none" stroke="#99f6e4" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M156 72 Q166 52 176 72 T194 72" fill="none" stroke="#fde68a" strokeWidth="2.5" strokeLinecap="round" className="animate-flow-dash" />
        </svg>
      );

    case 'computer-services':
      return (
        <svg
          viewBox="0 0 220 140"
          className="h-full w-full"
          role="img"
          aria-label="Desktop and laptop computer servicing illustration"
        >
          {/* Monitor */}
          <rect x="48" y="22" width="124" height="74" rx="8" fill="#1e293b" stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
          <rect x="57" y="31" width="106" height="56" rx="4" fill="#38bdf8" fillOpacity="0.25" />
          {/* Clean UI bars inside screen */}
          <rect x="66" y="42" width="42" height="6" rx="3" fill="#e0f2fe" />
          <rect x="66" y="54" width="28" height="4" rx="2" fill="#93c5fd" />
          <rect x="66" y="64" width="34" height="4" rx="2" fill="#93c5fd" opacity="0.7" />
          <path d="M118 72 L130 58 L139 65 L154 46" fill="none" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Stand */}
          <rect x="98" y="96" width="24" height="14" fill="#cbd5e1" />
          <rect x="78" y="109" width="64" height="7" rx="3.5" fill="#e2e8f0" />
        </svg>
      );

    case 'it-solutions':
    default:
      return (
        <svg
          viewBox="0 0 220 140"
          className="h-full w-full"
          role="img"
          aria-label="Office networking, Wi-Fi and LAN topology diagram"
        >
          {/* Dashed links */}
          <line x1="110" y1="70" x2="54" y2="38" stroke="rgba(255,255,255,0.65)" strokeWidth="2" className="animate-flow-dash" />
          <line x1="110" y1="70" x2="166" y2="38" stroke="rgba(255,255,255,0.65)" strokeWidth="2" className="animate-flow-dash" />
          <line x1="110" y1="70" x2="58" y2="106" stroke="rgba(255,255,255,0.65)" strokeWidth="2" className="animate-flow-dash" />
          <line x1="110" y1="70" x2="162" y2="106" stroke="rgba(255,255,255,0.65)" strokeWidth="2" className="animate-flow-dash" />
          {/* Center hub */}
          <circle cx="110" cy="70" r="24" fill="rgba(255,255,255,0.14)" className="animate-pulse-ring" />
          <circle cx="110" cy="70" r="14" fill="#ffc444" stroke="#ffffff" strokeWidth="2.5" />
          {/* Peripheral nodes */}
          <circle cx="54" cy="38" r="11" fill="#f8fafc" />
          <circle cx="166" cy="38" r="11" fill="#f8fafc" />
          <circle cx="58" cy="106" r="11" fill="#f8fafc" />
          <circle cx="162" cy="106" r="11" fill="#f8fafc" />
          {/* Small inner dots */}
          <circle cx="54" cy="38" r="4" fill="#1565c0" />
          <circle cx="166" cy="38" r="4" fill="#1565c0" />
          <circle cx="58" cy="106" r="4" fill="#0d9488" />
          <circle cx="162" cy="106" r="4" fill="#0d9488" />
        </svg>
      );
  }
};
