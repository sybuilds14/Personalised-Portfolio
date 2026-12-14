import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { ProjectCaseStudy } from './data/resume';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeDivider } from './components/MarqueeDivider';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { ProjectsBento } from './components/ProjectsBento';
import { Skills } from './components/Skills';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';
import { CommandMenu } from './components/CommandMenu';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFB] text-[#09090B] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#09090B] focus:text-white focus:rounded-lg focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar onOpenContact={scrollToContact} />

        <main id="main-content" className="flex-1">
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            onOpenCommandMenu={() => setCommandOpen(true)}
          />
          <MarqueeDivider />
          <About />
          <Experience />
          <ProjectsBento onSelectProject={setSelectedProject} />
          <Skills />
          <Certifications />
          <Contact onOpenResume={() => setResumeOpen(true)} />
        </main>

        <Footer
          onOpenCommandMenu={() => setCommandOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <CommandMenu
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          onSelectProject={setSelectedProject}
          onOpenResume={() => setResumeOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}
