import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { PortfolioTranslation } from '../data/portfolioData';
import type { LanguageCode } from '../utils/portfolioHelpers';

export type SectionId = 'about' | 'journey' | 'projects' | 'skills' | 'gallery' | 'contact';

interface NavbarProps {
  t: PortfolioTranslation;
  lang: LanguageCode;
  activeSection: SectionId;
  scrollProgress: number;
  showGalleryLink: boolean;
  onChangeLang: (lang: LanguageCode) => void;
  onNavigate: (id: SectionId) => void;
}

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
];

export function Navbar({
  t,
  lang,
  activeSection,
  scrollProgress,
  showGalleryLink,
  onChangeLang,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'about', label: t.nav.about },
    { id: 'journey', label: t.nav.journey },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    ...(showGalleryLink ? [{ id: 'gallery' as SectionId, label: t.nav.gallery }] : []),
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (id: SectionId) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#FF2D4B]/15 bg-[#08060A]/85 backdrop-blur-md">
      {/* Glowing top scroll progress bar */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-[#120B12]"
      >
        <div
          className="h-full origin-left rtl:origin-right bg-gradient-to-r from-[#FF2D4B] to-[#FFB347] shadow-[0_0_12px_rgba(255,45,75,0.85)] transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 font-display text-[15px] font-bold tracking-tight text-[#F5EEF0] whitespace-nowrap shrink-0 transition-colors hover:text-[#FF7A8E] sm:text-lg"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-gradient-to-tr from-[#FF2D4B] to-[#FFB347] shadow-[0_0_10px_rgba(255,45,75,0.85)]"
          />
          <span>{t.hero.name}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#FF7A8E]'
                    : 'text-[#B9A9AF] hover:text-[#F5EEF0]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#FF2D4B] shadow-[0_0_8px_rgba(255,45,75,0.9)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0 sm:gap-2.5">
          <div
            role="group"
            aria-label={t.controls.languageLabel}
            className="inline-flex items-center rounded-lg border border-[#FF2D4B]/25 bg-[#120B12] p-0.5"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  aria-pressed={active}
                  className={`min-h-[30px] rounded-md px-2 text-[11px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 sm:min-h-[32px] sm:px-2.5 sm:text-xs ${
                    active
                      ? 'bg-[#FF2D4B] text-white shadow-[0_0_12px_rgba(255,45,75,0.55)]'
                      : 'text-[#B9A9AF] hover:text-[#F5EEF0]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.controls.closeMenu : t.controls.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF2D4B]/25 bg-[#120B12] text-[#F5EEF0] transition-colors hover:border-[#FF2D4B] sm:h-10 sm:w-10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#FF2D4B]/20 bg-[#08060A] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FF2D4B]/15 text-[#FF7A8E]'
                      : 'text-[#B9A9AF] hover:bg-[#120B12] hover:text-[#F5EEF0]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
