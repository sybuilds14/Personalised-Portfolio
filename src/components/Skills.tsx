import React, { useState } from 'react';
import { RESUME_DATA } from '../data/resume';
import { Reveal } from './Reveal';

export function Skills() {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleDomains =
    selectedDomain === 'all'
      ? RESUME_DATA.skills
      : RESUME_DATA.skills.filter((d) => d.id === selectedDomain);

  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-zinc-200/80 bg-white">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="text-xs font-mono text-zinc-500 mb-3">04. Technical Skills</div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#09090B] text-balance max-w-lg">
                Programming, databases, and rapid web tooling.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter technical skills"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-xl self-start md:self-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedDomain('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  selectedDomain === 'all'
                    ? 'bg-white text-[#09090B] shadow-xs'
                    : 'text-zinc-600 hover:text-[#09090B]'
                }`}
              >
                All Skills
              </button>
              {RESUME_DATA.skills.map((domain) => (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedDomain(domain.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    selectedDomain === domain.id
                      ? 'bg-white text-[#09090B] shadow-xs'
                      : 'text-zinc-600 hover:text-[#09090B]'
                  }`}
                >
                  {domain.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div
          className={`grid grid-cols-1 ${
            visibleDomains.length === 1 ? 'md:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
          } gap-8 lg:gap-10`}
        >
          {visibleDomains.map((domain, idx) => (
            <Reveal key={domain.id} delay={idx * 0.05}>
              <div className="rounded-2xl border border-zinc-200/90 bg-[#FAFAFB] p-6 sm:p-8 h-full">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-zinc-200/80">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#09090B]">
                      {domain.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-500">{domain.summary}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-400 tabular-nums shrink-0">
                    0{RESUME_DATA.skills.findIndex((s) => s.id === domain.id) + 1}
                  </span>
                </div>

                <dl className="mt-5 divide-y divide-zinc-200/70">
                  {domain.items.map((item) => (
                    <div
                      key={item.name}
                      className="py-3.5 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                    >
                      <dt className="text-sm font-medium text-[#09090B] whitespace-nowrap">
                        {item.name}
                      </dt>
                      <dd className="text-xs sm:text-[13px] text-zinc-600 sm:text-right leading-relaxed">
                        {item.context}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
