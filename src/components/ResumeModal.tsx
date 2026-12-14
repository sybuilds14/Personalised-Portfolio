import React, { useEffect } from 'react';
import { X, Printer, Download } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { RESUME_DATA } from '../data/resume';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  const { profile, projects, skills, strengths } = RESUME_DATA;

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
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
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-zinc-200 shadow-2xl"
          >
            {/* Top Controls */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-md border-b border-zinc-200">
              <span className="font-mono text-xs text-zinc-500">
                Resume · {profile.name}
              </span>

              <div className="flex items-center gap-2">
                <a
                  href={profile.resumePdfPath}
                  download="R_Sri_Yunesh_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#09090B] bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Original PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#09090B] hover:bg-[#2563EB] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 text-zinc-600 hover:text-[#09090B] hover:bg-zinc-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Sheet */}
            <div id="printable-resume-sheet" className="p-6 sm:p-10 text-[#09090B]">
              <header className="pb-5 border-b border-zinc-200">
                <h2 id="resume-modal-title" className="font-display text-2xl font-bold tracking-tight">
                  {profile.name}
                </h2>
                <div className="mt-1 text-sm text-zinc-600">
                  {profile.badgeRole}
                </div>
                <div className="mt-2 text-xs font-mono text-zinc-500">
                  {profile.location} · {profile.phone} · {profile.email}
                </div>
                <p className="mt-3 text-xs sm:text-sm text-zinc-700 leading-relaxed">
                  {profile.subheadline}
                </p>
              </header>

              <section className="mt-6">
                <h3 className="font-mono text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Education
                </h3>
                <div className="mt-2 text-xs sm:text-sm">
                  <div className="font-semibold">{profile.education.degree}</div>
                  <div className="text-zinc-600">
                    {profile.education.institution} · {profile.education.location}
                  </div>
                </div>
              </section>

              <section className="mt-6 pt-5 border-t border-zinc-200">
                <h3 className="font-mono text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Projects
                </h3>
                <div className="mt-3 space-y-4">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="text-sm font-semibold">{proj.title}</div>
                        <div className="font-mono text-xs text-zinc-500">
                          {proj.stack.join(' · ')}
                        </div>
                      </div>
                      <ul className="mt-1.5 space-y-1 text-xs text-zinc-700 leading-relaxed list-disc pl-4">
                        {proj.story.decisions.map((d, i) => (
                          <li key={i}>{d}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-6 pt-5 border-t border-zinc-200">
                <h3 className="font-mono text-xs font-medium text-zinc-500 uppercase tracking-wider">
                  Technical Skills &amp; Proficiency
                </h3>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {skills.map((domain) => (
                    <div key={domain.id}>
                      <span className="font-semibold text-[#09090B]">{domain.title}: </span>
                      <span className="text-zinc-600">
                        {domain.items.map((item) => item.name).join(', ')}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs text-zinc-600">
                  Proficiency: Basic to Intermediate in C, Python, Java, and MySQL.
                </p>
              </section>

              <section className="mt-6 pt-5 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div>
                  <h3 className="font-mono text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Strengths
                  </h3>
                  <div className="mt-2 text-zinc-700">
                    {strengths
                      .slice(0, 5)
                      .map((s) => s.title)
                      .join(' · ')}
                  </div>
                </div>
                <div>
                  <h3 className="font-mono text-xs font-medium text-zinc-500 uppercase tracking-wider">
                    Languages Known
                  </h3>
                  <div className="mt-2 text-zinc-700">
                    {profile.languagesKnown.join(' · ')}
                  </div>
                </div>
              </section>

              <footer className="mt-6 pt-5 border-t border-zinc-200 text-xs text-zinc-600">
                <p>{profile.declaration}</p>
                <div className="mt-3 flex items-center justify-between font-medium text-[#09090B]">
                  <span>Place: Chennai</span>
                  <span>Signature: {profile.name}</span>
                </div>
              </footer>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
