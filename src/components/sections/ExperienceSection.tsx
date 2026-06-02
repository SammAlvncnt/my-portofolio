/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { experiences } from '../../data/experience';
import { Briefcase, GraduationCap, Calendar, Star } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useCursorContext } from '../../context/CursorContext';

export const ExperienceSection: React.FC = () => {
  const { setIsHovering } = useCursorContext();
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  // Requirements 7.1 compliance: Sort with highest/most-recent startDate first
  const sortedExperiences = [...experiences].sort((a, b) => {
    return b.startDate.localeCompare(a.startDate);
  });

  return (
    <section
      id="experience"
      ref={sectionRef as any}
      className="relative py-24 sm:py-32 bg-white dark:bg-zinc-950 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title header */}
        <div className="mb-16 text-left">
          <div className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
            SYS_HISTORY_AUDIT
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white font-display uppercase tracking-tight">
            Journey & History
          </h2>
        </div>

        {/* Timeline body outline */}
        <div className="relative max-w-3xl mx-auto flex flex-col gap-12">
          {/* Long Vertical connection trace bar line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-zinc-200 dark:bg-zinc-800 -translate-x-[1px] md:-translate-x-1/2 pointer-events-none z-0" />

          {sortedExperiences.map((entry, index) => {
            const isEven = index % 2 === 0;
            const isWork = entry.type === 'work';

            return (
              <div
                key={entry.id}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className={`relative flex flex-col md:flex-row w-full z-10 transition-all duration-300 md:items-center ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                  transition: `opacity 0.7s ease-out, transform 0.7s ease-out`,
                  transitionDelay: `${index * 150}ms`
                }}
              >
                {/* Node Dot / Graphic Indicator Badge (Requirement 7.5 visual mapping) */}
                <div className="absolute left-6 md:left-1/2 top-4 md:top-auto w-12 h-12 rounded-full border-4 border-white dark:border-zinc-950 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 z-20 shadow-md transition-transform duration-300 hover:scale-110">
                  {isWork ? (
                    <div className="p-2.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                      <Briefcase size={16} />
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                      <GraduationCap size={16} />
                    </div>
                  )}
                </div>

                {/* Left/Right Container box spacing bounds */}
                <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12">
                  <div
                    className="relative p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-850 rounded-2xl shadow-sm hover:shadow-lg hover:border-indigo-500/20 dark:hover:border-indigo-400/20 hover:bg-white dark:hover:bg-zinc-900/60 transition-all duration-350 focus-within:ring-2 focus-within:ring-indigo-500 outline-none"
                    tabIndex={0}
                    aria-label={`${entry.position} at ${entry.institution} from ${entry.startDate} to ${entry.endDate}`}
                  >
                    {/* Period Timeline Tag */}
                    <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase mb-4">
                      <Calendar size={12} />
                      <span>{entry.startDate}</span>
                      <span>—</span>
                      <span>{entry.endDate}</span>
                    </div>

                    {/* Positions detail */}
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 font-display mb-1">
                      {entry.position}
                    </h3>
                    <p className="text-zinc-500 dark:text-zinc-400 text-xs font-semibold tracking-wide uppercase font-mono mb-5">
                      {entry.institution}
                    </p>

                    <p className="text-zinc-650 dark:text-zinc-400 text-sm leading-relaxed font-sans mb-5">
                      {entry.description}
                    </p>

                    {/* Achievements List */}
                    {entry.achievements && entry.achievements.length > 0 && (
                      <div className="flex flex-col gap-2.5 pt-4 border-t border-zinc-200/60 dark:border-zinc-800">
                        {entry.achievements.map((achievement, idx) => (
                          <div key={idx} className="flex gap-2 items-start text-xs text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed">
                            <Star size={12} className="text-indigo-500 dark:text-indigo-400 mt-0.5 flex-shrink-0" />
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Left/Right symmetric empty element spacer for desktop formatting */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
