/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BeyondAndVisionSection } from './components/BeyondAndVisionSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { CvModal } from './components/CvModal';
import { HeroSection } from './components/HeroSection';
import { Navbar, type SectionId } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { PORTFOLIO_CONTENT } from './data/portfolioData';
import {
  getLanguageDirection,
  type LanguageCode,
  type ThemeMode,
} from './utils/portfolioHelpers';

const OBSERVED_SECTIONS: SectionId[] = [
  'about',
  'education',
  'experience',
  'projects',
  'skills',
  'contact',
];

export default function App() {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const t = PORTFOLIO_CONTENT[lang];
  const dir = getLanguageDirection(lang);

  // Sync HTML lang, dir (LTR/RTL), and Tailwind dark class
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [lang, dir, theme]);

  // Track active section in viewport for sticky navbar highlight
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      dir={dir}
      className="min-h-screen bg-[#F6F7FA] text-[#0E172A] transition-colors duration-200 dark:bg-[#08101E] dark:text-[#F2F4F8]"
    >
      <Navbar t={t} activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection
          t={t}
          lang={lang}
          theme={theme}
          onChangeLang={setLang}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onViewProjects={() => scrollToSection('projects')}
          onOpenCv={() => setCvModalOpen(true)}
          onContactMe={() => scrollToSection('contact')}
        />

        <AboutSection t={t.about} />

        <TimelineSection education={t.education} experience={t.experience} />

        <ProjectsSection t={t.projects} />

        <SkillsSection t={t.skills} />

        <BeyondAndVisionSection beyond={t.beyond} vision={t.vision} />

        <ContactAndFooter t={t} lang={lang} />
      </main>

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} t={t} />
    </div>
  );
}
