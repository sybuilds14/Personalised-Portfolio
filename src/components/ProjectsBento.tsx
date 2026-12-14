import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionValue, useMotionTemplate, useReducedMotion } from 'motion/react';
import { RESUME_DATA, ProjectCaseStudy, ProjectCategory } from '../data/resume';
import { Reveal } from './Reveal';
import {
  CanteenSystemPreview,
  GravityFlipPreview,
  CloudsDecoratorsPreview,
} from './ProjectInteractivePreview';

interface ProjectsBentoProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'database', label: 'Database & Java' },
  { id: 'interactive', label: 'Interactive & Web' },
];

interface BentoCardProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy) => void;
  isFiltered: boolean;
}

function BentoCard({ project, onSelect, isFiltered }: BentoCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const isDark = project.surface === 'dark';

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${
    isDark ? 'rgba(37, 99, 235, 0.16)' : 'rgba(37, 99, 235, 0.08)'
  }, transparent 70%)`;

  const spanClasses = isFiltered
    ? 'md:col-span-1'
    : project.span === 'featured'
    ? 'md:col-span-2 md:row-span-2'
    : 'md:col-span-1';

  return (
    <motion.article
      layout={!shouldReduceMotion}
      onPointerMove={handlePointerMove}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`Open project details: ${project.title}`}
      className={`group relative rounded-2xl overflow-hidden border transition-colors duration-200 cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${spanClasses} ${
        isDark
          ? 'bg-[#09090B] border-zinc-800 text-white hover:border-zinc-700'
          : 'bg-white border-zinc-200/90 text-[#09090B] hover:border-zinc-300'
      }`}
    >
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}

      {/* Interactive Product Preview */}
      <div className="p-5 pb-0 relative z-10">
        {project.interactiveDemo === 'canteen-system' && <CanteenSystemPreview />}
        {project.interactiveDemo === 'gravity-flip' && <GravityFlipPreview />}
        {project.interactiveDemo === 'clouds-decorators' && <CloudsDecoratorsPreview />}
      </div>

      {/* Editorial Card Copy */}
      <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between">
        <div>
          <div
            className={`flex items-center justify-between gap-3 text-xs font-mono ${
              isDark ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            <span>{project.kicker}</span>
            <span
              className={`inline-flex items-center gap-1 font-sans text-xs font-medium transition-colors ${
                isDark
                  ? 'text-zinc-300 group-hover:text-white'
                  : 'text-zinc-600 group-hover:text-[#2563EB]'
              }`}
            >
              <span>Inspect</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <h3
            className={`mt-2.5 font-display font-semibold tracking-tight ${
              project.span === 'featured' && !isFiltered
                ? 'text-2xl sm:text-[1.65rem]'
                : 'text-lg sm:text-xl'
            } ${isDark ? 'text-white' : 'text-[#09090B]'}`}
          >
            {project.title}
          </h3>

          <p
            className={`mt-2.5 text-sm leading-relaxed ${
              isDark ? 'text-zinc-300' : 'text-zinc-600'
            }`}
          >
            {project.summary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-current/10 flex flex-wrap items-center justify-between gap-3">
          <span
            className={`text-xs font-mono ${
              isDark ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            {project.stack.join(' · ')}
          </span>
          <span
            className={`text-xs font-mono tabular-nums ${
              isDark ? 'text-[#60A5FA]' : 'text-[#2563EB]'
            }`}
          >
            {project.impact}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsBento({ onSelectProject }: ProjectsBentoProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? RESUME_DATA.projects
      : RESUME_DATA.projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="text-xs font-mono text-zinc-500 mb-3">03. Selected Projects</div>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#09090B] text-balance max-w-xl">
                Interactive builds from Java databases to web experiences.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/65 rounded-xl self-start md:self-auto"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isActive
                        ? 'bg-white text-[#09090B] shadow-xs'
                        : 'text-zinc-600 hover:text-[#09090B]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <BentoCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
              isFiltered={activeFilter !== 'all'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
