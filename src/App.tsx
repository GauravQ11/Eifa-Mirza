/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AnimatedDotBackground } from './components/AnimatedDotBackground';
import { ContactSection } from './components/ContactSection';
import { ContentProtection } from './components/ContentProtection';
import { Footer } from './components/Footer';
import { FloatingCloudsSection } from './components/FloatingCloudsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PassionsSection } from './components/PassionsSection';
import { ThemeToggle } from './components/ThemeToggle';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('eifa-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    window.localStorage.setItem('eifa-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <div className="relative min-h-screen bg-[#FAF8F4] dark:bg-[#121110] text-[#1C1B19] dark:text-[#F5F1EA] transition-colors duration-300 protected-surface">
      {/* Subtle animated dot background */}
      <AnimatedDotBackground isDark={isDark} />

      {/* Content & screenshot deterrents */}
      <ContentProtection />

      {/* Sticky 3-zone editorial navigation */}
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main>
        <HeroSection />
        <FloatingCloudsSection />
        <AboutSection />
        <PassionsSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Accessible Light / Dark Mode Switch */}
      <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
    </div>
  );
}
