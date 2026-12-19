import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ContentProtection } from './components/ContentProtection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PassionsSection } from './components/PassionsSection';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem('eifa-theme-preference') !== 'light';
  } catch {
    return true;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('eifa-theme-preference', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      return next;
    });
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F4] dark:bg-[#0E0D0C] text-[#1C1B19] dark:text-[#F4EFE6] transition-colors duration-300 protected-surface">
      {/* Subtle tactile paper-grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.03] dark:opacity-[0.035] editorial-grain"
      />

      <ContentProtection />

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection />
        <AboutSection />
        <PassionsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
