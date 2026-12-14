import React, { useState, useRef } from 'react';
import { ArrowRight, FileText, Command } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { RESUME_DATA } from '../data/resume';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';

interface HeroProps {
  onOpenResume: () => void;
  onOpenCommandMenu: () => void;
}

export function Hero({ onOpenResume, onOpenCommandMenu }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const heroVisualRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroVisualRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <section id="top" className="pt-10 pb-6 sm:pt-14 lg:pt-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <Reveal immediate delay={0}>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-zinc-500 mb-6">
                  <span className="text-[#09090B]">{RESUME_DATA.profile.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{RESUME_DATA.profile.availability}</span>
                </div>
              </Reveal>

              <Reveal immediate delay={0.05}>
                <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.65rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#09090B] text-balance max-w-2xl">
                  {RESUME_DATA.profile.headline}
                </h1>
              </Reveal>

              <Reveal immediate delay={0.1}>
                <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-[1.65] max-w-xl">
                  {RESUME_DATA.profile.subheadline}
                </p>
              </Reveal>
            </div>

            <Reveal immediate delay={0.14}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-[#09090B] hover:bg-[#2563EB] rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#09090B] bg-white hover:bg-zinc-50 border border-zinc-200 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <FileText className="w-4 h-4 text-zinc-500" />
                  <span>View Resume</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCommandMenu}
                  aria-label="Open command navigation menu"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-mono text-zinc-500 hover:text-[#09090B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
                >
                  <Command className="w-3.5 h-3.5" />
                  <span>K</span>
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Matching Height Studio Showcase */}
          <div ref={heroVisualRef} className="lg:col-span-5 flex">
            <Reveal immediate delay={0.08} className="w-full flex">
              <div className="relative w-full min-h-[320px] sm:min-h-[380px] lg:min-h-[430px] rounded-2xl overflow-hidden border border-zinc-200/90 bg-zinc-900 shadow-sm">
                {!imgError ? (
                  <motion.img
                    src={RESUME_DATA.profile.heroImage}
                    alt={RESUME_DATA.profile.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    style={shouldReduceMotion ? undefined : { y: imageY, scale: 1.06 }}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col justify-end p-8 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 text-white">
                    <span className="font-mono text-xs text-zinc-400">
                      {RESUME_DATA.profile.role}
                    </span>
                    <span className="mt-2 font-display text-xl font-semibold">
                      {RESUME_DATA.profile.name}
                    </span>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <div className="text-xs font-mono text-zinc-300">
                    {RESUME_DATA.profile.badgeRole}
                  </div>
                  <div className="mt-1 text-sm text-zinc-100/95">
                    {RESUME_DATA.profile.education.institution}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Full-Width Key Statistics Row Below Hero Split */}
        <Reveal delay={0.16}>
          <div className="mt-12 lg:mt-16 rounded-2xl border border-zinc-200/90 bg-white overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80">
              {RESUME_DATA.statistics.map((stat) => (
                <div key={stat.label} className="p-6 sm:p-7 flex flex-col justify-between">
                  <div className="font-display text-3xl sm:text-[2rem] font-semibold tracking-tight text-[#09090B] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-3">
                    <div className="text-sm font-medium text-[#09090B]">{stat.label}</div>
                    <p className="mt-1 text-xs text-zinc-500 leading-relaxed">{stat.context}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
