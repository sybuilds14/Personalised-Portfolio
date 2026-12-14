import React from 'react';
import { ArrowUp, Command } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

interface FooterProps {
  onOpenCommandMenu: () => void;
  onOpenResume: () => void;
}

export function Footer({ onOpenCommandMenu, onOpenResume }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200/90 bg-[#FAFAFB]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="text-xs text-zinc-500">
          <span className="font-medium text-[#09090B]">{RESUME_DATA.profile.name}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span>{RESUME_DATA.profile.location}</span>
          <span aria-hidden="true" className="mx-2">·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-600">
          <button
            type="button"
            onClick={onOpenResume}
            className="hover:text-[#09090B] transition-colors cursor-pointer whitespace-nowrap"
          >
            Resume
          </button>
          <a
            href={RESUME_DATA.profile.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#09090B] transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={onOpenCommandMenu}
            className="inline-flex items-center gap-1 hover:text-[#09090B] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Command className="w-3 h-3" />
            <span>Quick Menu</span>
          </button>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-[#09090B] font-medium hover:text-[#2563EB] transition-colors whitespace-nowrap"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
