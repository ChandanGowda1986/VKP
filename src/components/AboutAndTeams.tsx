import React from 'react';
import {
  Users,
  Layers,
  Wrench,
  Wallet,
  Handshake,
  Building2,
  MapPin,
} from 'lucide-react';
import { BUSINESS_INFO, TEAMS, WHY_ITEMS } from '../data/business';

const WHY_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  layers: Layers,
  wrench: Wrench,
  wallet: Wallet,
  handshake: Handshake,
  building: Building2,
  pin: MapPin,
};

export const AboutAndTeams: React.FC = () => {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 bg-slate-50 py-20 sm:py-24 dark:border-slate-800/80 dark:bg-[#07111f]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* About 2-Column Split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="reveal flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-blue-700 dark:text-sky-400">
                {BUSINESS_INFO.subBrand}
              </span>
              <span className="font-mono tabular-nums">Est. {BUSINESS_INFO.since}</span>
            </div>

            <div className="my-6 flex flex-1 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 via-blue-50/70 to-amber-50/70 p-4 dark:from-slate-950 dark:via-[#0c2038] dark:to-slate-900">
              <svg
                viewBox="0 0 380 250"
                className="h-auto w-full"
                role="img"
                aria-label="Illustration uniting solar panels, pure water, and desktop IT support"
              >
                {/* Sun */}
                <circle cx="312" cy="54" r="30" fill="#fbbf24" fillOpacity="0.22" className="animate-pulse-ring" />
                <circle cx="312" cy="54" r="20" fill="#f59e0b" />

                {/* Horizon base */}
                <rect x="20" y="182" width="340" height="48" rx="10" fill="#0f294d" fillOpacity="0.08" className="dark:fill-sky-400/10" />
                <line x1="36" y1="182" x2="344" y2="182" stroke="#1565c0" strokeOpacity="0.3" strokeWidth="2" />

                {/* Solar collector */}
                <g fill="#1d4ed8" stroke="#bfdbfe" strokeWidth="2">
                  <path d="M40 164 L88 126 H146 L98 164 Z" />
                  <path d="M122 164 L170 126 H228 L180 164 Z" />
                </g>
                <line x1="69" y1="164" x2="69" y2="182" stroke="#475569" strokeWidth="4" />
                <line x1="151" y1="164" x2="151" y2="182" stroke="#475569" strokeWidth="4" />

                {/* Connecting conduit */}
                <path d="M210 146 H266" stroke="#f59e0b" strokeWidth="2.5" className="animate-flow-dash" />

                {/* IT workstation */}
                <rect x="190" y="76" width="84" height="54" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
                <rect x="197" y="83" width="70" height="40" rx="3" fill="#38bdf8" fillOpacity="0.35" />
                <rect x="220" y="130" width="24" height="10" fill="#94a3b8" />
                <rect x="204" y="139" width="56" height="5" rx="2.5" fill="#cbd5e1" />

                {/* Water drop module */}
                <path
                  d="M306 112 C288 134 278 148 278 162 a28 28 0 0 0 56 0 c0-14-10-28-28-50z"
                  fill="#0284c7"
                />
                <path
                  d="M298 149 c-4 5-6 9-6 13 a6 6 0 0 0 12 0"
                  fill="none"
                  stroke="#bae6fd"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Ground labels */}
                <text x="108" y="210" textAnchor="middle" className="fill-slate-600 font-mono text-[10px] font-medium dark:fill-slate-300">
                  Solar Thermal
                </text>
                <text x="224" y="210" textAnchor="middle" className="fill-slate-600 font-mono text-[10px] font-medium dark:fill-slate-300">
                  IT &amp; Power
                </text>
                <text x="306" y="210" textAnchor="middle" className="fill-slate-600 font-mono text-[10px] font-medium dark:fill-slate-300">
                  Clean Water
                </text>
              </svg>
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Linganna Beedhi, J.C. Extension · near Vani Talkies · Kanakapura 562117
            </div>
          </div>

          <div className="reveal flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-sky-400">
              About Us
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-extrabold tracking-tight text-slate-950 [text-wrap:balance] dark:text-white">
              Reliable products, dependable local service
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              VKP Enterprise (SB Solar Product) is a service-oriented home products and services
              business in Kanakapura, Karnataka. From energy-efficient solar water heating and safe
              drinking water to kitchen appliances, UPS power backup, and professional IT support, we
              deliver practical, affordable solutions for homes, offices, and commercial spaces.
            </p>
            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-slate-600 dark:text-slate-300">
              We build long-term customer relationships through transparent business practices,
              dependable products, and responsive after-sales support right here in town.
            </p>

            {/* Vision & Mission — clean hairline bordered cards (no thick left accent stripes) */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  To be the trusted local name in Kanakapura and nearby areas for solar energy,
                  water purification, appliances, and IT solutions.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-display text-sm font-bold text-slate-950 dark:text-white">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Deliver quality products, affordable solutions, and reliable support — promoting
                  clean energy, safe water, and smarter technology.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Teams */}
        <div className="mt-20 border-t border-slate-200/80 pt-16 dark:border-slate-800">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-sky-400">
                Our Team
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                Two dedicated specialist teams
              </h3>
            </div>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
              Your IT setup and your home appliances are each handled by someone who works on them
              every day.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TEAMS.map((team) => (
              <div
                key={team.number}
                className="reveal rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-blue-700 dark:text-sky-400">
                    {team.number}. {team.lead}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
                  {team.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {team.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  {team.scopes.map((scope, index) => (
                    <React.Fragment key={scope}>
                      {index > 0 && <span aria-hidden="true">·</span>}
                      <span>{scope}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose VKP */}
        <div className="mt-20 border-t border-slate-200/80 pt-16 dark:border-slate-800">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-blue-700 dark:text-sky-400">
              Why Choose VKP
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl dark:text-white">
              Built on trust and local service
            </h3>
          </div>

          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ITEMS.map((item) => {
              const Icon = WHY_ICON_MAP[item.iconKey] ?? Wrench;
              return (
                <div
                  key={item.title}
                  className="reveal flex gap-4 rounded-xl border border-slate-200/80 bg-white/80 p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-blue-700 dark:bg-slate-800 dark:text-sky-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
