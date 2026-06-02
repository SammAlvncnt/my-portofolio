/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useCursorContext } from '../../context/CursorContext';

interface NavigationProps {
  activeSection: string;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection }) => {
  const { theme, toggleTheme } = useTheme();
  const { setIsHovering } = useCursorContext();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Hero' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Transition from transparent to solid after scroll > 80px
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle smooth scroll clicks
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setIsHovering(false);

    const targetElement = document.getElementById(id);
    if (targetElement) {
      const topOffset = targetElement.getBoundingClientRect().top + window.scrollY - 70; // 70px safe margin for sticky nav header
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  const activeLinkClass = 'text-indigo-600 dark:text-indigo-400 font-semibold scale-105';
  const inactiveLinkClass = 'text-zinc-600 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md py-4 shadow-sm border-zinc-200/60 dark:border-zinc-900/80'
          : 'bg-transparent py-5 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Branding */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, 'hero')}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          className="text-xl font-black tracking-widest uppercase font-display select-none cursor-pointer text-zinc-900 dark:text-white"
        >
          ALVIN<span className="text-indigo-600 dark:text-indigo-400">.V</span>
        </a>

        {/* Desktop Navigation Link Bar */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className={`text-sm tracking-wide transition-all duration-300 cursor-pointer font-medium ${
                activeSection === item.id ? activeLinkClass : inactiveLinkClass
              }`}
            >
              {item.label}
            </a>
          ))}

          {/* Theme Switcher Toggle */}
          <button
            onClick={toggleTheme}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            className="p-2 ml-2 rounded-lg cursor-pointer border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-300 active:scale-95"
            aria-label="Toggle visual theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </nav>

        {/* Mobile Hamburger Menu Trigger and Theme Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Small Viewport Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
            aria-label="Toggle visual theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Fullscreen Mobile Overlay Menu */}
      <div
        className={`fixed inset-y-0 right-0 w-full sm:w-80 bg-white dark:bg-zinc-950 shadow-2xl z-50 p-8 flex flex-col justify-between border-l border-zinc-200 dark:border-zinc-900 md:hidden transition-transform duration-500 ease-in-out transform ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm font-black font-mono tracking-wider dark:text-white">NAV_MENU</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-300"
            >
              <X size={18} />
            </button>
          </div>

          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`text-2xl font-bold font-display uppercase tracking-wider py-2 border-b border-zinc-100 dark:border-zinc-900 ${
                activeSection === item.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="text-zinc-400 dark:text-zinc-500 text-xs font-mono">
          <p>© 2026 ALVIN VINCENT</p>
          <p>STABLE BUILD v1.0.0</p>
        </div>
      </div>

      {/* Click outside to close mobile overlay menu */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-transparent z-40 md:hidden"
        />
      )}
    </header>
  );
};
