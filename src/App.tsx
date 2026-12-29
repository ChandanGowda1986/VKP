import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { SizingGuide } from './components/SizingGuide';
import { AboutAndTeams } from './components/AboutAndTeams';
import { CompareAndProcess } from './components/CompareAndProcess';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('vkp-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [presetRequirement, setPresetRequirement] = useState('');
  const [presetMessage, setPresetMessage] = useState('');
  const [presetKey, setPresetKey] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('vkp-theme', theme);
  }, [theme]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealAll = () => {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    };

    if (prefersReduced) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    const observeElements = () => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
    };

    observeElements();

    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleEnquire = useCallback((quoteOption: string, note = '') => {
    setPresetRequirement(quoteOption);
    setPresetMessage(note);
    setPresetKey((prev) => prev + 1);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenService = useCallback((serviceId: string | null) => {
    setSelectedServiceId(serviceId);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-[#07111f] dark:text-slate-100">
      <Header />
      <main>
        <Hero
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onSelectService={handleOpenService}
        />
        <ServicesSection
          onEnquire={handleEnquire}
          selectedServiceId={selectedServiceId}
          onOpenService={handleOpenService}
        />
        <SizingGuide onApplyRecommendation={handleEnquire} />
        <AboutAndTeams />
        <CompareAndProcess />
        <ContactSection
          presetRequirement={presetRequirement}
          presetMessage={presetMessage}
          presetKey={presetKey}
        />
      </main>
      <Footer theme={theme} onToggleTheme={handleToggleTheme} />
    </div>
  );
}
