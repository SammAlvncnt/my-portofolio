/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { projects } from '../../data/projects';
import { Project, ProjectCategory } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Eye, Code2, AlertTriangle, ArrowUpRight, Github } from 'lucide-react';
import { useCursorContext } from '../../context/CursorContext';

export const ProjectsSection: React.FC = () => {
  const { setIsHovering } = useCursorContext();
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filters: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: 'Semua Karya' },
    { id: 'web', label: 'Web Applications' },
    { id: 'mobile', label: 'Mobile Dashboards' },
    { id: 'ui-ux', label: 'UI/UX Systems' }
  ];

  // Filtering Logic
  const filteredProjects = projects.filter(
    (project) => activeFilter === 'all' || project.category === activeFilter
  );

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-zinc-50 dark:bg-zinc-900 border-y border-zinc-200/50 dark:border-zinc-850/60 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading & Sorting filters */}
        <div className="mb-16 text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-xs font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase mb-2">
              SYS_PROJ_REGISTRY
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white font-display uppercase tracking-tight">
              Selected Works
            </h2>
          </div>

          {/* Filtering Links Grid */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setIsHovering(false);
                }}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-md shadow-indigo-500/10'
                    : 'bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-850 border border-zinc-200 dark:border-zinc-800'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project cards grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => {
                setSelectedProject(project);
                setIsHovering(false);
              }}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className="group relative cursor-pointer rounded-2xl overflow-hidden bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-850 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full transform hover:-translate-y-1.5 focus-within:ring-2 focus-within:ring-indigo-500 outline-none"
              tabIndex={0}
              aria-label={`View details of project ${project.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setSelectedProject(project);
                }
              }}
            >
              {/* Image Frame with overlays */}
              <div className="relative aspect-video overflow-hidden border-b border-zinc-200 dark:border-zinc-850 bg-zinc-100 dark:bg-zinc-900">
                <picture>
                  <source srcSet={project.thumbnail} type="image/webp" />
                  <img
                    src={project.thumbnail}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </picture>

                {/* Gradient shade overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 dark:opacity-80" />

                {/* Floating tags */}
                <div className="absolute top-4 left-4 flex gap-1.5 flex-wrap">
                  <Badge variant="indigo" className="bg-white/95 text-indigo-700 dark:bg-zinc-900/90 shadow-sm border border-indigo-100 dark:border-indigo-900/40">
                    {project.category.toUpperCase()}
                  </Badge>
                </div>
              </div>

              {/* Specs & body texts */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-display transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center gap-1.5">
                    {project.title}
                    <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed font-sans line-clamp-2">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Horizontal tags block */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.slice(0, 4).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] sm:text-[11px] px-2.5 py-0.5 font-mono tracking-wide rounded-md bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="text-[10px] px-2.5 py-0.5 font-mono rounded-md bg-indigo-50/50 dark:bg-indigo-950/25 text-indigo-600 dark:text-indigo-400">
                      +{project.tags.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Dialog Modal */}
      <Modal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
      >
        {selectedProject && (
          <div className="flex flex-col gap-8">
            {/* Screenshots Showcase banner */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <picture>
                <source srcSet={selectedProject.thumbnail} type="image/webp" />
                <img
                  src={selectedProject.thumbnail}
                  alt={`${selectedProject.title} showcase screenshot`}
                  className="w-full h-full object-cover"
                />
              </picture>
            </div>

            {/* Structured details wrapper */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Left major texts column */}
              <div className="md:col-span-8 flex flex-col gap-6">
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
                    Project Overview
                  </h4>
                  <p className="text-zinc-700 dark:text-zinc-300 text-sm leading-relaxed font-sans">
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
                    Technical Challenges & Crucial Fixes
                  </h5>
                  <div className="p-4 rounded-xl border border-zinc-200/50 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-950/40 text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed font-sans italic flex gap-3 items-start">
                    <AlertTriangle size={18} className="text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>{selectedProject.challenges}</span>
                  </div>
                </div>
              </div>

              {/* Right lists column */}
              <div className="md:col-span-4 flex flex-col gap-6">
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, idx) => (
                      <Badge key={idx} variant="zinc">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-4 border-t border-zinc-200/60 dark:border-zinc-800">
                  {/* Handle Dynamic demo availability according to Requirements 6.8 */}
                  {selectedProject.demoUrl ? (
                    <Button
                      href={selectedProject.demoUrl}
                      external
                      className="w-full gap-2 text-xs font-bold uppercase tracking-wider scale-hover"
                    >
                      <Eye size={14} />
                      Lihat Demo Live
                    </Button>
                  ) : null}

                  {selectedProject.repoUrl ? (
                    <Button
                      href={selectedProject.repoUrl}
                      external
                      variant="secondary"
                      className="w-full gap-2 text-xs font-bold uppercase tracking-wider scale-hover"
                    >
                      <Github size={14} />
                      Lihat Kode Repositori
                    </Button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
