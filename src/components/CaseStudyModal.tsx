import React, { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ProjectCaseStudy } from '../data/resume';
import {
  CanteenSystemPreview,
  GravityFlipPreview,
  CloudsDecoratorsPreview,
} from './ProjectInteractivePreview';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-zinc-200 shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-white/90 backdrop-blur-md border-b border-zinc-200/80">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 min-w-0">
                <span className="truncate">{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.role}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 text-zinc-600 hover:text-[#09090B] hover:bg-zinc-100 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 lg:p-10">
              <h2
                id="case-study-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B] text-balance"
              >
                {project.title}
              </h2>
              <p className="mt-3 text-base text-zinc-600 leading-relaxed max-w-2xl">
                {project.summary}
              </p>

              {/* Interactive Live Preview */}
              <div className="mt-7 rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50 p-4">
                {project.interactiveDemo === 'canteen-system' && <CanteenSystemPreview />}
                {project.interactiveDemo === 'gravity-flip' && <GravityFlipPreview />}
                {project.interactiveDemo === 'clouds-decorators' && <CloudsDecoratorsPreview />}
              </div>

              {/* Outcomes Grid */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-zinc-200 py-6">
                {project.story.outcomes.map((outcome) => (
                  <div key={outcome.metric}>
                    <div className="font-display text-xl font-semibold text-[#09090B] tabular-nums">
                      {outcome.metric}
                    </div>
                    <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
                      {outcome.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Storytelling */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#09090B]">
                    Problem &amp; Goal
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                    {project.story.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#09090B]">
                    Implementation Approach
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                    {project.story.architecture}
                  </p>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="mt-8 pt-7 border-t border-zinc-200">
                <h3 className="font-display text-sm font-semibold text-[#09090B]">
                  Core Functionality
                </h3>
                <ul className="mt-4 space-y-3">
                  {project.story.decisions.map((decision, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-zinc-700 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs font-mono text-zinc-500">
                  {project.stack.join(' · ')}
                </div>
                <div className="text-xs font-mono text-[#2563EB]">{project.impact}</div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
