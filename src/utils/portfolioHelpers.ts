/**
 * Pure utility functions for Aymen Elbachar's portfolio.
 */

export type LanguageCode = 'en' | 'fr' | 'ar';

/**
 * Returns text direction for the selected language.
 */
export function getLanguageDirection(lang: LanguageCode): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

/**
 * Computes next typewriter state for rotating hero phrases.
 * Pure step helper for deterministic testing.
 */
export interface TypewriterState {
  phraseIndex: number;
  charCount: number;
  deleting: boolean;
}

export function stepTypewriter(
  state: TypewriterState,
  phrases: readonly string[]
): TypewriterState {
  if (phrases.length === 0) return state;
  const current = phrases[state.phraseIndex % phrases.length] ?? '';

  if (!state.deleting) {
    if (state.charCount < current.length) {
      return { ...state, charCount: state.charCount + 1 };
    }
    return { ...state, deleting: true };
  }

  if (state.charCount > 0) {
    return { ...state, charCount: state.charCount - 1 };
  }

  return {
    phraseIndex: (state.phraseIndex + 1) % phrases.length,
    charCount: 0,
    deleting: false,
  };
}

/**
 * Clamps scroll progress ratio cleanly between 0 and 1.
 */
export function computeScrollProgress(scrollY: number, maxScroll: number): number {
  if (maxScroll <= 0) return 0;
  return Math.max(0, Math.min(1, scrollY / maxScroll));
}

/**
 * Wraps lightbox index cleanly across gallery boundaries.
 */
export function stepLightboxIndex(
  currentIndex: number,
  delta: 1 | -1,
  total: number
): number {
  if (total <= 0) return 0;
  return (currentIndex + delta + total) % total;
}

/**
 * Converts a dropped gallery filename (e.g. "03-atlas-climb.webp") into a clean fallback caption.
 */
export function formatFilenameCaption(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, '');
  const withoutPrefix = withoutExt.replace(/^(generated-|\d+[-_]+)/, '');
  const words = withoutPrefix
    .split(/[-_]+/)
    .map((w) => w.trim())
    .filter(Boolean);

  if (words.length === 0) return 'Marrakech';
  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
