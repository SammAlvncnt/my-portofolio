/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { personalInfo } from '../../data/personal';
import { useCursorContext } from '../../context/CursorContext';

export const Footer: React.FC = () => {
  const { setIsHovering } = useCursorContext();
  const currentYear = new Date().getFullYear();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsHovering(false);
    const element = document.getElementById('hero');
    if (element) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="py-12 bg-zinc-100 dark:bg-zinc-950 border-t border-zinc-200/50 dark:border-zinc-900/60 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand name and top scroll anchor */}
        <a
          href="#hero"
          onClick={handleLogoClick}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="text-lg font-black tracking-widest uppercase font-display text-zinc-900 dark:text-white cursor-pointer select-none"
        >
          ALVIN<span className="text-indigo-600 dark:text-indigo-400">.V</span>
        </a>

        {/* Informative system labels */}
        <p className="text-xs text-zinc-450 dark:text-zinc-500 font-sans tracking-wide text-center">
          © {currentYear} {personalInfo.name}. Designed & built with precision. All rights reserved.
        </p>

        {/* Minimal version tag */}
        <div className="text-[10px] font-mono tracking-wider text-zinc-400 dark:text-zinc-650 uppercase">
          STABLE_BUILD_2026.06
        </div>
      </div>
    </footer>
  );
};
