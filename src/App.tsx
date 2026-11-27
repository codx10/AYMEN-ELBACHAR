/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { IntroCurtain } from './components/IntroCurtain';
import { JourneySection } from './components/JourneySection';
import { Navbar, type SectionId } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { PORTFOLIO_CONTENT } from './data/portfolioData';
import {
  computeScrollProgress,
  getLanguageDirection,
  type LanguageCode,
} from './utils/portfolioHelpers';

const OBSERVED_SECTIONS: SectionId[] = [
  'about',
  'journey',
  'projects',
  'skills',
  'gallery',
  'contact',
];

export default function App() {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [activeSection, setActiveSection] = useState<SectionId>('about');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [langFading, setLangFading] = useState(false);

  const t = PORTFOLIO_CONTENT[lang];
  const dir = getLanguageDirection(lang);
  const langTimerRef = useRef<number | null>(null);

  // Sync HTML lang & RTL/LTR direction
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
  }, [lang, dir]);

  // Update cursor spotlight via CSS variables inside requestAnimationFrame (desktop hover only)
  useEffect(() => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafPending = false;
    let nextX = 0;
    let nextY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      nextX = e.clientX;
      nextY = e.clientY;
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--spot-x', `${nextX}px`);
        document.documentElement.style.setProperty('--spot-y', `${nextY}px`);
        rafPending = false;
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Top scroll progress bar ratio
  useEffect(() => {
    let rafPending = false;
    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(computeScrollProgress(window.scrollY, maxScroll));
        rafPending = false;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Track active navigation section
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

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

  const handleLanguageChange = (nextLang: LanguageCode) => {
    if (nextLang === lang) return;
    if (langTimerRef.current) {
      window.clearTimeout(langTimerRef.current);
    }
    setLangFading(true);
    langTimerRef.current = window.setTimeout(() => {
      setLang(nextLang);
      setLangFading(false);
    }, 110);
  };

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
      className="relative min-h-screen bg-[#08060A] text-[#F5EEF0] selection:bg-[#FF2D4B]/35 selection:text-white"
    >
      <IntroCurtain name={t.hero.name} skipLabel={t.controls.skipIntro} />

      {/* Mouse radial spotlight overlay (hidden on touch devices) */}
      <div
        aria-hidden="true"
        className="cursor-spotlight pointer-events-none fixed inset-0 z-30"
      />

      <Navbar
        t={t}
        lang={lang}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        showGalleryLink={true}
        onChangeLang={handleLanguageChange}
        onNavigate={scrollToSection}
      />

      <main
        className={`transition-opacity duration-150 ${
          langFading ? 'opacity-60' : 'opacity-100'
        }`}
      >
        <HeroSection
          t={t.hero}
          onViewProjects={() => scrollToSection('projects')}
        />

        <AboutSection t={t.about} />

        <JourneySection t={t.journey} />

        <ProjectsSection t={t.projects} />

        <SkillsSection t={t.skills} />

        <GallerySection t={t.gallery} lang={lang} dir={dir} />

        <ContactAndFooter t={t} lang={lang} />
      </main>
    </div>
  );
}
