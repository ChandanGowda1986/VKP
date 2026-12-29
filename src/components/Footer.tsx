import React from 'react';
import { Phone, MessageCircle, Sun, Moon } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Footer: React.FC<FooterProps> = ({ theme, onToggleTheme }) => {
  return (
    <>
      <footer className="border-t border-slate-200 bg-white py-12 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
          <div className="max-w-sm">
            <div className="font-display text-lg font-extrabold tracking-tight text-slate-950 dark:text-white">
              {BUSINESS_INFO.brandName} ({BUSINESS_INFO.subBrand})
            </div>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-500">
              {BUSINESS_INFO.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-700 dark:text-slate-300">
            <a href="#about" className="hover:text-slate-950 dark:hover:text-white">
              About
            </a>
            <a href="#services" className="hover:text-slate-950 dark:hover:text-white">
              Services
            </a>
            <a href="#compare" className="hover:text-slate-950 dark:hover:text-white">
              Compare
            </a>
            <a href="#process" className="hover:text-slate-950 dark:hover:text-white">
              Process
            </a>
            <a href="#contact" className="hover:text-slate-950 dark:hover:text-white">
              Contact
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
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

        <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-slate-200/80 px-5 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:border-slate-800/80 dark:text-slate-500">
          <span>© {BUSINESS_INFO.copyrightYear} {BUSINESS_INFO.brandName}. All rights reserved.</span>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="font-mono tabular-nums hover:text-slate-900 dark:hover:text-slate-200"
          >
            +91 {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </footer>

      {/* Compact Floating Quick Contact Buttons */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-2.5">
        <a
          href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
        <a
          href={BUSINESS_INFO.phoneHref}
          aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-slate-950 shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>
    </>
  );
};
