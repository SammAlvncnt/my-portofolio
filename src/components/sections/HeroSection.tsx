/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { personalInfo } from '../../data/personal';
import { Button } from '../common/Button';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useCursorContext } from '../../context/CursorContext';

export const HeroSection: React.FC = () => {
  const isReducedMotion = useReducedMotion();
  const { setIsHovering } = useCursorContext();
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const roles = personalInfo.roles;

  // 1. Full typewriter cycle effect
  useEffect(() => {
    if (isReducedMotion) {
      // Just set to the first role to avoid active loop overhead
      setCurrentText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timer: NodeJS.Timeout;

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(currentRole.substring(0, currentText.length + 1));
        setTypingSpeed(100); // stable typing pace

        if (currentText === currentRole) {
          // Pause at the end of the word
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(currentRole.substring(0, currentText.length - 1));
        setTypingSpeed(50); // faster backspace pace

        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex(prev => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, roles, typingSpeed, isReducedMotion]);

  // CTA Click handler helper
  const handleCtaClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsHovering(false);
    const element = document.getElementById(targetId);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-white dark:bg-zinc-950 px-6 py-24 transition-colors duration-500"
    >
      {/* Immersive Continual Floating Backdrop Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {!isReducedMotion ? (
          <>
            {/* Blurry glow shapes */}
            <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-indigo-400/10 dark:bg-indigo-500/5 rounded-full blur-3xl animate-pulse duration-[6000ms]" />
            <div className="absolute bottom-[20%] right-[15%] w-96 h-96 bg-violet-400/10 dark:bg-violet-500/5 rounded-full blur-3xl animate-pulse duration-[8000ms]" />

            {/* Seamless Grid Vector Backgdrop */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_14px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-80" />
            
            {/* Soft geometric float circles */}
            <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-indigo-500/30 rounded-full animate-bounce duration-[4000ms]" />
            <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-violet-500/20 rounded-full animate-bounce duration-[3000ms]" />
          </>
        ) : (
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:14px_14px] opacity-50" />
        )}
      </div>

      <div className="relative max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Intro Chip Accent */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-100/80 dark:border-indigo-900/40 bg-indigo-50/50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-mono text-[11px] tracking-widest uppercase mb-10 select-none animate-fade-in">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse" />
          AVAIL_FOR_COLLABORATION_2026
        </div>

        {/* Dynamic Display Header */}
        <h1 className="text-4xl sm:text-6xl md:text-7.5xl font-black font-display tracking-tight text-zinc-900 dark:text-white leading-tight mb-8">
          {isReducedMotion ? (
            <span>I'm Alvin Vincent</span>
          ) : (
            <span className="inline-block">
              {/* Fade in reveal effect */}
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-500 dark:from-indigo-400 dark:to-violet-400">{personalInfo.name}</span>
            </span>
          )}
        </h1>

        {/* Typewriter text Role container */}
        <div className="min-h-[40px] mb-8 flex justify-center">
          <p className="text-lg sm:text-2xl font-mono text-zinc-600 dark:text-zinc-300">
            {currentText}
            {!isReducedMotion && (
              <span className="inline-block w-1 h-5 ml-1 bg-indigo-600 dark:bg-indigo-400 animate-pulse font-bold">|</span>
            )}
          </p>
        </div>

        {/* Supporting Bio Tagline */}
        <p className="max-w-xl text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-12 font-sans">
          {personalInfo.tagline}
        </p>

        {/* Call to Action Interactive Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full sm:w-auto">
          <Button
            href="#projects"
            onClick={(e) => handleCtaClick(e, 'projects')}
            className="group w-full sm:w-auto"
          >
            Lihat Karya
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Button>

          <Button
            href="#contact"
            variant="secondary"
            onClick={(e) => handleCtaClick(e, 'contact')}
            className="w-full sm:w-auto gap-2"
          >
            <MessageSquare size={16} />
            Hubungi Saya
          </Button>
        </div>
      </div>

      {/* Aesthetic Smooth Scroll Down Hint Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none hidden sm:flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-widest uppercase font-mono text-zinc-400 dark:text-zinc-500">
          SCROLL_DOWN
        </span>
        <div className="w-[18px] h-8 rounded-full border-2 border-zinc-300 dark:border-zinc-800 flex justify-center p-1">
          <div className="w-1 h-1.5 bg-indigo-500 dark:bg-indigo-400 rounded-full animate-bounce duration-[1800ms]" />
        </div>
      </div>
    </section>
  );
};
