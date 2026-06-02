/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CursorProvider } from './context/CursorContext';
import { Preloader } from './components/preloader/Preloader';
import { CustomCursor } from './components/cursor/CustomCursor';
import { Navigation } from './components/layout/Navigation';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { useScrollSpy } from './hooks/useScrollSpy';

const MainAppContent: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState(false);

  // Read scroll state spy to mark navigation link triggers as active dynamically
  const activeSection = useScrollSpy([
    'hero',
    'about',
    'skills',
    'projects',
    'experience',
    'contact'
  ]);

  useEffect(() => {
    // If already shown in session, skip rendering preloader delay
    const skipPreloader = sessionStorage.getItem('portfolio-preloader-shown') === 'true';
    if (skipPreloader) {
      setPreloaderDone(true);
    }
  }, []);

  return (
    <>
      {/* 1. Custom Interactive Cursor (Will only active on non-touch desktop layouts) */}
      <CustomCursor />

      {/* 2. Interactive Buffer Preloader */}
      {!preloaderDone ? (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      ) : (
        /* 3. Primary Immersive Layout Frame */
        <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-500 selection:bg-indigo-500/25 selection:text-indigo-900 dark:selection:text-indigo-400">
          
          {/* Persistent Navigator */}
          <Navigation activeSection={activeSection} />

          {/* Scrolling sections outline */}
          <main id="main-content">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <ContactSection />
          </main>

          {/* Static Footer */}
          <Footer />
        </div>
      )}
    </>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <CursorProvider>
        <MainAppContent />
      </CursorProvider>
    </ThemeProvider>
  );
}
