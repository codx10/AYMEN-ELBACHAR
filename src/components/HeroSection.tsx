import { ArrowDownRight, Download, Mail, Moon, Sun, User } from 'lucide-react';
import { PROFILE_META, type PortfolioTranslation } from '../data/portfolioData';
import type { LanguageCode, ThemeMode } from '../utils/portfolioHelpers';
import { LogicGateHeroCanvas } from './LogicGateHeroCanvas';

interface HeroSectionProps {
  t: PortfolioTranslation;
  lang: LanguageCode;
  theme: ThemeMode;
  onChangeLang: (lang: LanguageCode) => void;
  onToggleTheme: () => void;
  onViewProjects: () => void;
  onOpenCv: () => void;
  onContactMe: () => void;
}

const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
];

export function HeroSection({
  t,
  lang,
  theme,
  onChangeLang,
  onToggleTheme,
  onViewProjects,
  onOpenCv,
  onContactMe,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 pb-16 pt-6 sm:pb-24 sm:pt-8 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Toolbar inside Hero (kept out of <header> per Top Bar Contract) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-medium tracking-wide text-slate-600 dark:text-slate-400">
            {t.hero.kicker}
          </p>

          <div className="flex items-center gap-3">
            {/* One-click Language Switcher: EN / FR / AR */}
            <div
              role="group"
              aria-label={t.controls.languageLabel}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0D1729]"
            >
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLang(item.code)}
                    aria-pressed={active}
                    className={`min-h-[32px] rounded-md px-2.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C94E27] text-white dark:bg-[#E4673E] dark:text-[#08101E]'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.controls.themeToLight : t.controls.themeToDark}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors duration-150 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-800 dark:bg-[#0D1729] dark:text-slate-200 dark:hover:bg-slate-800/80"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#E4673E]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[#C94E27]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {theme === 'dark' ? t.controls.themeLightLabel : t.controls.themeDarkLabel}
              </span>
            </button>
          </div>
        </div>

        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Identity, Tagline, Intro, CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7 lg:pt-4">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl lg:text-6xl dark:text-[#F2F4F8]">
                {t.hero.name}
              </h1>

              <p className="mt-4 font-display text-lg font-medium text-[#C94E27] sm:text-xl dark:text-[#E4673E]">
                {t.hero.tagline}
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
                {t.hero.intro}
              </p>
            </div>

            {/* Action buttons: 1 dominant primary CTA + 2 clean secondary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onViewProjects}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C94E27] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B2421E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C94E27] dark:bg-[#E4673E] dark:text-[#08101E] dark:hover:bg-[#F07A54] dark:focus-visible:outline-[#E4673E]"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#0D1729] dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800/70"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaCv}</span>
              </button>

              <button
                type="button"
                onClick={onContactMe}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-transparent px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-[#C94E27] hover:text-[#C94E27] whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-200 dark:hover:border-[#E4673E] dark:hover:text-[#E4673E]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.ctaContact}</span>
              </button>
            </div>
          </div>

          {/* Right Column: [PHOTO] Frame + Interactive 8-Bit Adder */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* Portrait Slot ([PHOTO] placeholder or actual portrait image) */}
            <div className="relative flex items-center gap-4 rounded-xl border border-slate-200 bg-white/85 p-4 dark:border-slate-800 dark:bg-[#0D1729]/90">
              {PROFILE_META.photoUrl ? (
                <img
                  src={PROFILE_META.photoUrl}
                  alt={t.hero.name}
                  referrerPolicy="no-referrer"
                  className="h-24 w-24 rounded-lg object-cover shrink-0 border border-slate-200 dark:border-slate-700"
                />
              ) : (
                <div
                  aria-label={t.hero.photoPlaceholderLabel}
                  className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-lg border border-dashed border-[#C94E27]/60 bg-[#C94E27]/5 px-2 text-center text-[#C94E27] dark:border-[#E4673E]/60 dark:bg-[#E4673E]/10 dark:text-[#E4673E]"
                >
                  <User className="h-6 w-6 mb-1" aria-hidden="true" />
                  <span className="font-mono text-[11px] leading-tight font-semibold">
                    {t.hero.photoPlaceholderLabel}
                  </span>
                </div>
              )}
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {t.hero.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {PROFILE_META.photoUrl ? t.hero.kicker : t.hero.photoPlaceholderHint}
                </p>
              </div>
            </div>

            {/* Interactive 8-Bit Logic-Gate Canvas & Adder */}
            <LogicGateHeroCanvas t={t.hero} theme={theme} />
          </div>
        </div>
      </div>
    </section>
  );
}
