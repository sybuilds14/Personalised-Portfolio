import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { RESUME_DATA } from '../data/resume';
import { Reveal } from './Reveal';

export function Experience() {
  const [expandedId, setExpandedId] = useState<string>(RESUME_DATA.journey[0].id);
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setExpandedId((current) => (current === id ? '' : id));
  };

  return (
    <section id="education" className="py-16 sm:py-24 border-t border-zinc-200/80 bg-white">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <Reveal>
              <div className="text-xs font-mono text-zinc-500 mb-3">02. Education &amp; Practice</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B] text-balance">
                Academic foundations paired with hands-on building.
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                Combining formal Information Technology coursework in Chennai with practical database
                applications, web prototyping, and interactive game builds.
              </p>
              <div className="mt-6 text-xs font-mono text-zinc-400">
                Chennai, Tamil Nadu · Open to 2-Week Internship
              </div>
            </Reveal>
          </div>

          {/* Right Chronological Ledger */}
          <div className="lg:col-span-8">
            <div className="border-t border-zinc-200">
              {RESUME_DATA.journey.map((item, idx) => {
                const isOpen = expandedId === item.id;
                return (
                  <Reveal key={item.id} delay={idx * 0.04}>
                    <div className="border-b border-zinc-200 py-6 sm:py-7">
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left flex items-start justify-between gap-4 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-500">
                            <span className="font-medium text-[#09090B]">{item.organization}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.location}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">{item.period}</span>
                          </div>

                          <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold text-[#09090B] group-hover:text-[#2563EB] transition-colors">
                            {item.role}
                          </h3>

                          <div className="mt-2 text-xs font-mono text-[#2563EB]">
                            {item.tag}
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 w-8 h-8 rounded-lg border border-zinc-200 flex items-center justify-center shrink-0 text-zinc-500 group-hover:border-zinc-300 group-hover:text-[#09090B] transition-all duration-200 ${
                            isOpen ? 'rotate-180 bg-zinc-50' : ''
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                            className="mt-4 pt-4 border-t border-zinc-100"
                          >
                            <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                              {item.summary}
                            </p>

                            <ul className="mt-4 space-y-2.5">
                              {item.highlights.map((highlight, hIdx) => (
                                <li
                                  key={hIdx}
                                  className="flex items-start gap-3 text-sm text-zinc-700 leading-relaxed"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="font-mono text-xs text-zinc-400 mt-0.5 tabular-nums"
                                  >
                                    0{hIdx + 1}
                                  </span>
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-5 text-xs font-mono text-zinc-500">
                              {item.stack.join(' · ')}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
