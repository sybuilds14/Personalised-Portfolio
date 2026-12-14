import React, { useEffect, useState, useMemo } from 'react';
import { Search, ArrowRight, FileText, Copy, Check, Layers } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { RESUME_DATA, ProjectCaseStudy } from '../data/resume';

interface CommandMenuProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onOpenResume: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: string;
  hint?: string;
  icon: 'nav' | 'project' | 'resume' | 'copy';
  run: () => void;
}

export function CommandMenu({
  open,
  onClose,
  onSelectProject,
  onOpenResume,
}: CommandMenuProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const actions: CommandAction[] = useMemo(() => {
    const jump = (id: string) => {
      onClose();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    const navActions: CommandAction[] = [
      { id: 'nav-about', label: 'Jump to Profile & Interests', group: 'Navigation', hint: '01', icon: 'nav', run: () => jump('about') },
      { id: 'nav-edu', label: 'Jump to Education & Practice', group: 'Navigation', hint: '02', icon: 'nav', run: () => jump('education') },
      { id: 'nav-projects', label: 'Jump to Selected Projects', group: 'Navigation', hint: '03', icon: 'nav', run: () => jump('projects') },
      { id: 'nav-skills', label: 'Jump to Technical Skills', group: 'Navigation', hint: '04', icon: 'nav', run: () => jump('skills') },
      { id: 'nav-strengths', label: 'Jump to Strengths & Mindset', group: 'Navigation', hint: '05', icon: 'nav', run: () => jump('strengths') },
      { id: 'nav-contact', label: 'Jump to Contact', group: 'Navigation', hint: '06', icon: 'nav', run: () => jump('contact') },
    ];

    const projectActions: CommandAction[] = RESUME_DATA.projects.map((proj) => ({
      id: `proj-${proj.id}`,
      label: proj.title,
      group: 'Projects',
      hint: proj.categoryLabel,
      icon: 'project',
      run: () => {
        onClose();
        onSelectProject(proj);
      },
    }));

    const utilityActions: CommandAction[] = [
      {
        id: 'util-resume',
        label: 'View Resume & Download PDF',
        group: 'Actions',
        hint: 'CV',
        icon: 'resume',
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'util-email',
        label: `Copy Email (${RESUME_DATA.profile.email})`,
        group: 'Actions',
        hint: copied ? 'Copied' : 'Clipboard',
        icon: 'copy',
        run: async () => {
          try {
            await navigator.clipboard.writeText(RESUME_DATA.profile.email);
          } catch {
            // Clipboard fallback handled visually
          }
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
    ];

    return [...utilityActions, ...projectActions, ...navActions];
  }, [copied, onClose, onOpenResume, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command menu"
          className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white border border-zinc-200 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, open project, or copy email..."
                aria-label="Search commands"
                className="w-full text-sm text-[#09090B] placeholder:text-zinc-400 bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[11px] text-zinc-400 hover:text-zinc-700 px-1.5 py-0.5 border border-zinc-200 rounded-md cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-zinc-500">
                  No matching navigation or project found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                        isActive ? 'bg-zinc-100 text-[#09090B]' : 'text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        {item.icon === 'project' && (
                          <Layers className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                        )}
                        {item.icon === 'resume' && (
                          <FileText className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                        )}
                        {item.icon === 'copy' &&
                          (copied ? (
                            <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                          ))}
                        {item.icon === 'nav' && (
                          <ArrowRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                        )}
                        <span className="truncate font-medium">{item.label}</span>
                      </span>

                      {item.hint && (
                        <span className="font-mono text-[11px] text-zinc-400 whitespace-nowrap shrink-0">
                          {item.hint}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
