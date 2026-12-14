import React from 'react';
import { RESUME_DATA } from '../data/resume';
import { Reveal } from './Reveal';

export function About() {
  const { about, profile } = RESUME_DATA;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative Left Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="text-xs font-mono text-zinc-500 mb-3">01. Profile</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B] text-balance">
                {about.title}
              </h2>
              <p className="mt-4 text-base text-[#09090B] font-medium leading-relaxed">
                {about.lead}
              </p>

              <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-zinc-600 leading-[1.7]">
                {about.narrative.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Clean Education & Languages Block */}
              <div className="mt-8 pt-6 border-t border-zinc-200/90 space-y-4">
                <div>
                  <div className="text-xs font-mono text-zinc-500">Education</div>
                  <div className="mt-1.5 text-sm font-semibold text-[#09090B]">
                    {profile.education.degree}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-600">
                    {profile.education.institution} · {profile.education.location}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-mono text-zinc-500">Languages Known</div>
                  <div className="mt-1 text-sm text-[#09090B]">
                    {profile.languagesKnown.join(' · ')}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Areas of Interest Right Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="text-xs font-mono text-zinc-500 mb-4">Areas of Interest</div>
              <div className="border-t border-zinc-200/90">
                {about.principles.map((principle) => (
                  <div
                    key={principle.index}
                    className="py-7 sm:py-8 border-b border-zinc-200/90 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                  >
                    <div className="sm:col-span-2 font-mono text-xs text-zinc-400 tabular-nums">
                      {principle.index}
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-lg font-semibold text-[#09090B]">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-[15px] text-zinc-600 leading-relaxed max-w-xl">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
