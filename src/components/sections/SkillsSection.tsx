/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { skills, skillTags } from '../../data/skills';
import { Badge } from '../common/Badge';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { Layout, Code, Palette, Cpu, Activity, Layers, GitBranch, HelpCircle } from 'lucide-react';
import { useCursorContext } from '../../context/CursorContext';

const getSkillIcon = (iconName: string) => {
  const iconProps = { size: 16 };
  switch (iconName) {
    case 'Layout': return <Layout {...iconProps} />;
    case 'Code': return <Code {...iconProps} />;
    case 'Palette': return <Palette {...iconProps} />;
    case 'Cpu': return <Cpu {...iconProps} />;
    case 'Activity': return <Activity {...iconProps} />;
    case 'Layers': return <Layers {...iconProps} />;
    case 'GitBranch': return <GitBranch {...iconProps} />;
    default: return <HelpCircle {...iconProps} />;
  }
};

export const SkillsSection: React.FC = () => {
  const { setIsHovering } = useCursorContext();
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'design' | 'tools'>('all');

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend & UI' },
    { id: 'backend', label: 'Backend & APIs' },
    { id: 'design', label: 'Systems & Design' },
    { id: 'tools', label: 'Tools & DevOps' }
  ];

  // Filter skills and chips
  const filteredSkills = skills.filter(skill => activeCategory === 'all' || skill.category === activeCategory);
  
  const filteredTags = skillTags.filter(tag => activeCategory === 'all' || tag.category === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef as any}
      className="relative py-24 sm:py-32 bg-white dark:bg-zinc-950 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="mb-16 text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
              SYS_COMPETENCY_METRICS
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white font-display uppercase tracking-tight">
              Technical Stack & Skills
            </h2>
          </div>

          {/* Inline Filter Links */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all duration-305 ${
                  activeCategory === cat.id
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-semibold'
                    : 'text-zinc-650 bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Skill Bars list */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="group relative flex flex-col gap-2.5 p-4 rounded-xl border border-transparent hover:border-zinc-200/50 dark:hover:border-zinc-850 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/30 transition-all duration-300"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                tabIndex={0}
                aria-label={`Skill level for ${skill.name} is ${skill.percentage}%`}
              >
                {/* Meta details */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-zinc-850 dark:text-zinc-200">
                    <span className="p-1.5 rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-indigo-600 dark:text-indigo-400">
                      {getSkillIcon(skill.icon)}
                    </span>
                    <span className="font-bold text-sm tracking-wide font-sans">{skill.name}</span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">{skill.percentage}%</span>
                </div>

                {/* Progress bar outer shape */}
                <div className="w-full h-2.5 bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden border border-zinc-200/40 dark:border-zinc-800/40">
                  <div
                    className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-1200 ease-out"
                    style={{ width: isVisible ? `${skill.percentage}%` : '0%' }}
                  />
                </div>

                {/* Micro-Vibrant Native Hover Tooltip floating panel */}
                <div className="absolute left-6 bottom-full mb-2 bg-zinc-950 border border-zinc-800 text-zinc-300 rounded-xl p-3 text-xs w-64 opacity-0 scale-95 origin-bottom-left group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100 transition-all duration-200 pointer-events-none z-25 shadow-xl">
                  <div className="font-semibold text-white mb-1 tracking-wide font-mono text-[10px] text-indigo-400">SYS_CAPABILITY_OVERVIEW:</div>
                  <p className="font-sans text-[11px] leading-relaxed text-zinc-300">{skill.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Dynamic badges cloud description */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-900/60 rounded-2xl border border-zinc-200/50 dark:border-zinc-850/60 shadow-sm">
              <h3 className="text-md font-bold tracking-wide text-zinc-855 dark:text-zinc-200 font-display uppercase mb-4">
                Supplementary Tech & Core Competencies
              </h3>
              <p className="text-zinc-500 text-xs leading-relaxed mb-6 font-sans">
                These represent tertiary frameworks, minor libraries, and daily tools utilized to maintain stable developer builds and design processes.
              </p>

              {/* Tag Cloud */}
              <div className="flex flex-wrap gap-2">
                {filteredTags.map((tag) => (
                  <Badge
                    key={tag.id}
                    variant="zinc"
                    className="cursor-default select-none hover:border-indigo-400/50 hover:bg-white dark:hover:bg-zinc-950 transition-colors"
                  >
                    {tag.name}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
