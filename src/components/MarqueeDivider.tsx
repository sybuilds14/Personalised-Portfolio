import React from 'react';

const ITEMS = [
  'Java & JDBC',
  'MySQL Databases',
  'Python & C',
  'College Canteen System',
  'Gravity Flip',
  'Clouds Decorators',
  'Codex & StackBlitz',
];

export function MarqueeDivider() {
  return (
    <div
      aria-hidden="true"
      className="my-12 sm:my-16 border-y border-zinc-200/80 bg-white/70 overflow-hidden select-none"
    >
      <div className="flex w-max animate-marquee py-3.5 text-xs font-mono tracking-wide text-zinc-500">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {ITEMS.map((item) => (
              <React.Fragment key={`${dup}-${item}`}>
                <span className="px-6 whitespace-nowrap">{item}</span>
                <span className="text-zinc-300">·</span>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
