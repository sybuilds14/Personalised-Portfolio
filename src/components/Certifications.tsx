import React from 'react';
import { Compass } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { Reveal } from './Reveal';

export function Certifications() {
  return (
    <section id="strengths" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <div className="text-xs font-mono text-zinc-500 mb-3">05. Strengths &amp; Mindset</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B] text-balance">
                How I work and learn in a team.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 max-w-sm">
              Core personal strengths and bilingual communication readiness listed in my resume.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESUME_DATA.strengths.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <article className="h-full rounded-2xl border border-zinc-200/90 bg-white p-6 flex flex-col justify-between hover:border-zinc-300 transition-colors duration-150">
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-zinc-500">
                    <span>{item.category}</span>
                    <span className="tabular-nums">0{idx + 1}</span>
                  </div>

                  <h3 className="mt-3 font-display text-base font-semibold text-[#09090B] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>{RESUME_DATA.profile.location}</span>
                  <Compass className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
