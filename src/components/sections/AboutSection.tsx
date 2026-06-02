/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { personalInfo } from '../../data/personal';
import { Button } from '../common/Button';
import { Download, Award, Shield, Zap } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useCounter } from '../../hooks/useCounter';
import { useCursorContext } from '../../context/CursorContext';

export const AboutSection: React.FC = () => {
  const { setIsHovering } = useCursorContext();
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  // Custom PDF Blob Downloader
  const handleDownloadCV = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsHovering(false);

    // Dynamic mock PDF file generation in plain text / HTML content downloader
    try {
      const cvTextContent = `
========================================
ALVIN VINCENT - FULL STACK DEVELOPER
========================================
Email: samuelalvincent2005@gmail.com
URL: https://github.com/example/alvin-v
Platform: Google AI Studio Run Builder

----------------------------------------
SUMMARY:
Full Stack Developer & Creative Designer with 4+ years of expertise.
Developer of high-performance modern interactive web experiences.

----------------------------------------
CORE EXPERTISE:
- React 19 / Next.js / TypeScript
- Tailwind CSS v4 / Framer Motion
- Node.js / Express / REST Systems
- WCAG AA Accessible Architecture

----------------------------------------
EXPERIENCES:
- Senior Full Stack Architect | Stellar Cloud (2024 - Present)
- Frontend UI/UX Specialist | Digital Vision Studio (2022 - 2024)

----------------------------------------
Generated dynamic CV resume download.
Build completed at Cloud Run.
========================================
      `.trim();

      const blob = new Blob([cvTextContent], { type: 'application/pdf-alternative;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Alvin_Vincent_CV.txt'; // fallbacks gracefully as readable outline resume
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Failed to compile local CV blob:", err);
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef as any}
      className="relative py-24 sm:py-32 bg-zinc-50 dark:bg-zinc-900 border-y border-zinc-200/50 dark:border-zinc-850/60 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="mb-16 text-left">
          <div className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            SYS_PROFILE_INDEX
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white font-display uppercase tracking-tight">
            About Me
          </h2>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portfolio Image Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative group max-w-sm w-full">
              {/* Colored Backdrop Frame */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 dark:from-indigo-500 dark:to-violet-500 opacity-10 blur-xl scale-95 duration-500 group-hover:scale-105" />
              
              <div className="relative rounded-2xl overflow-hidden border border-zinc-250 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 shadow-xl transition-transform duration-500 hover:-translate-y-2">
                <picture>
                  <source srcSet={personalInfo.profilePhoto} type="image/webp" />
                  <img
                    src={personalInfo.profilePhoto}
                    alt="Alvin Vincent Portrait"
                    loading="lazy"
                    className="w-full h-80 object-cover rounded-xl transition-all duration-500 grayscale hover:grayscale-0 filter"
                  />
                </picture>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 select-none">
                  <div className="text-white text-xs font-mono">
                    <p className="font-bold tracking-wide">ALVIN VINCENT</p>
                    <p className="text-zinc-300">CUR_VIEWPORT_DESKTOP</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Persona Descriptions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-6 font-display">
              Creative technologist who loves transforming abstract equations into dynamic web products.
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans text-sm sm:text-base mb-8">
              {personalInfo.bio}
            </p>

            {/* Value cards stack */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="p-4 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200/60 dark:border-zinc-850 shadow-sm flex flex-col gap-2.5">
                <div className="p-2 w-max rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                  <Award size={18} />
                </div>
                <h4 className="text-xs font-bold font-display uppercase tracking-wide text-zinc-850 dark:text-zinc-200">
                  Precision Code
                </h4>
                <p className="text-[11px] text-zinc-500 leading-normal">
                  Highly semantic systems ensuring reliable build results.
                </p>
              </div>

              <div className="p-4 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200/60 dark:border-zinc-850 shadow-sm flex flex-col gap-2.5">
                <div className="p-2 w-max rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                  <Shield size={18} />
                </div>
                <h4 className="text-xs font-bold font-display uppercase tracking-wide text-zinc-850 dark:text-zinc-200">
                  WCAG AA Standard
                </h4>
                <p className="text-[11px] text-zinc-500 leading-normal">
                  Color contrast, voice tags, and fully keyboard accessible.
                </p>
              </div>

              <div className="p-4 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200/60 dark:border-zinc-850 shadow-sm flex flex-col gap-2.5">
                <div className="p-2 w-max rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                  <Zap size={18} />
                </div>
                <h4 className="text-xs font-bold font-display uppercase tracking-wide text-zinc-850 dark:text-zinc-200">
                  Sub-Second Speed
                </h4>
                <p className="text-[11px] text-zinc-500 leading-normal">
                  Optimized WebP, lazy loading of structures, and tiny bundles.
                </p>
              </div>
            </div>

            {/* CV Grab Act */}
            <div className="flex">
              <Button
                href="#"
                onClick={handleDownloadCV}
                variant="secondary"
                className="gap-2.5 text-xs font-bold uppercase tracking-wider scale-hover"
              >
                <Download size={14} />
                Unduh CV (Resume)
              </Button>
            </div>
          </div>
        </div>

        {/* Statistic Blocks Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 border-t border-zinc-200/60 dark:border-zinc-800 pt-16">
          {personalInfo.stats.map((stat, idx) => (
            <StatItem
              key={idx}
              label={stat.label}
              targetValue={stat.value}
              suffix={stat.suffix || ''}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

/* Helper Component to Bind useCounter for Animating Counters */
const StatItem: React.FC<{
  label: string;
  targetValue: number;
  suffix: string;
  isVisible: boolean;
}> = ({ label, targetValue, suffix, isVisible }) => {
  const animatedValue = useCounter(targetValue, 1500, isVisible);

  return (
    <div className="flex flex-col text-center sm:text-left gap-1">
      <span className="text-3xl sm:text-5xl font-black font-display text-indigo-600 dark:text-indigo-400">
        {animatedValue}
        {suffix}
      </span>
      <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {label.replace(' ', '_')}
      </span>
    </div>
  );
};
