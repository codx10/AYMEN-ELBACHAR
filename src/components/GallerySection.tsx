import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type TouchEvent,
} from 'react';
import { getGalleryItems, type GalleryCardSpec } from '../assets/gallery/gallery';
import type { PortfolioTranslation } from '../data/portfolioData';
import { stepLightboxIndex, type LanguageCode } from '../utils/portfolioHelpers';

interface GallerySectionProps {
  t: PortfolioTranslation['gallery'];
  lang: LanguageCode;
  dir: 'ltr' | 'rtl';
}

const SIZE_CLASSES: Record<GalleryCardSpec['size'], string> = {
  lg: 'md:col-span-4 aspect-[4/5]',
  md: 'md:col-span-4 aspect-[4/3]',
  sm: 'md:col-span-4 aspect-square',
};

const STAGGER_OFFSET_CLASSES = [
  'md:translate-y-0',
  'md:translate-y-6',
  'md:-translate-y-3',
  'md:translate-y-4',
  'md:-translate-y-4',
  'md:translate-y-5',
  'md:-translate-y-2',
  'md:translate-y-3',
];

export function GallerySection({ t, lang, dir }: GallerySectionProps) {
  const items = useMemo(() => getGalleryItems(), []);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  const activeItem = activeIndex !== null ? items[activeIndex] ?? null : null;

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : stepLightboxIndex(prev, -1, items.length)
    );
  }, [items.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : stepLightboxIndex(prev, 1, items.length)
    );
  }, [items.length]);

  // Body scroll lock, initial focus, Escape/Arrow keys, and focus trap while Lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (dir === 'rtl') {
          goNext();
        } else {
          goPrev();
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (dir === 'rtl') {
          goPrev();
        } else {
          goNext();
        }
        return;
      }

      if (e.key === 'Tab' && lightboxRef.current) {
        const focusables = Array.from(
          lightboxRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, dir, goNext, goPrev]);

  // Desktop mouse parallax via CSS variables inside requestAnimationFrame
  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !stageRef.current
    ) {
      return;
    }

    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = window.requestAnimationFrame(() => {
      stageRef.current?.style.setProperty('--parallax-x', nx.toFixed(3));
      stageRef.current?.style.setProperty('--parallax-y', ny.toFixed(3));
    });
  };

  const handleStageMouseLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
    }
    stageRef.current?.style.setProperty('--parallax-x', '0');
    stageRef.current?.style.setProperty('--parallax-y', '0');
    setHoveredId(null);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) < 40) return;

    if (deltaX > 0) {
      if (dir === 'rtl') goNext();
      else goPrev();
    } else {
      if (dir === 'rtl') goPrev();
      else goNext();
    }
  };

  if (items.length === 0) return null;

  return (
    <section
      id="gallery"
      className="border-b border-[#FF2D4B]/15 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5EEF0] sm:text-4xl">
            {t.title}
          </h2>
          <p className="max-w-md text-sm text-[#B9A9AF]">{t.subtitle}</p>
        </div>

        {/* Mobile horizontal swipe strip */}
        <div
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:hidden"
          aria-label={t.title}
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => openLightbox(idx, e.currentTarget)}
              aria-label={`${item.caption[lang]} — ${item.alt[lang]}`}
              className="group relative h-72 w-56 shrink-0 snap-center overflow-hidden rounded-2xl border border-[#FF2D4B]/25 bg-[#120B12] text-start shadow-[0_12px_30px_rgba(0,0,0,0.5)] transition-all duration-200 focus-visible:border-[#FF2D4B]"
            >
              <img
                src={item.src}
                alt={item.alt[lang]}
                loading="lazy"
                className="h-full w-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08060A]/95 via-[#08060A]/60 to-transparent px-3.5 py-3">
                <span className="text-xs font-semibold text-[#F5EEF0]">
                  {item.caption[lang]}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Desktop floating scattered gravity-free canvas */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          style={{ ['--parallax-x' as string]: '0', ['--parallax-y' as string]: '0' }}
          className="mt-10 hidden grid-cols-12 items-center gap-7 py-6 md:grid"
        >
          {items.map((item, idx) => {
            const isHovered = hoveredId === item.id;
            const staggerClass =
              STAGGER_OFFSET_CLASSES[idx % STAGGER_OFFSET_CLASSES.length];
            const floatClass =
              item.floatVariant === 'a'
                ? 'gallery-float-a'
                : item.floatVariant === 'b'
                ? 'gallery-float-b'
                : 'gallery-float-c';

            return (
              <div
                key={item.id}
                className={`${SIZE_CLASSES[item.size]} ${staggerClass} relative transition-transform duration-200 ease-out`}
                style={{
                  transform: `translate3d(calc(var(--parallax-x) * ${item.parallaxFactor}px), calc(var(--parallax-y) * ${item.parallaxFactor}px), 0)`,
                }}
              >
                <button
                  type="button"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={`${item.caption[lang]} — ${item.alt[lang]}`}
                  className={`group relative block h-full w-full rounded-2xl text-start focus-visible:outline-none ${
                    isHovered ? 'z-20' : 'z-10'
                  }`}
                >
                  <div className={`${floatClass} h-full w-full group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused]`}>
                    <div
                      style={{
                        transform: isHovered
                          ? 'rotate(0deg) scale(1.04)'
                          : `rotate(${item.angle}deg) scale(1)`,
                      }}
                      className={`relative h-full w-full overflow-hidden rounded-2xl border bg-[#120B12] transition-[transform,border-color,box-shadow] duration-300 ease-out ${
                        isHovered
                          ? 'border-[#FF2D4B] shadow-[0_0_32px_rgba(255,45,75,0.45)]'
                          : 'border-[#FF2D4B]/25 shadow-[0_14px_34px_rgba(0,0,0,0.55)]'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt[lang]}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_20%]"
                      />
                      <div
                        className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08060A]/95 via-[#08060A]/70 to-transparent px-4 py-3 transition-opacity duration-200 ${
                          isHovered ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
                        }`}
                      >
                        <span className="text-sm font-semibold text-[#F5EEF0]">
                          {item.caption[lang]}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption[lang]}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08060A]/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="flex w-full max-w-5xl items-center justify-between gap-4 pb-3">
            <span className="font-mono text-xs font-semibold text-[#FFB347]">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label={t.closeLightbox}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF2D4B]/40 bg-[#120B12] text-[#F5EEF0] transition-colors hover:border-[#FF2D4B] hover:text-[#FF7A8E]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex w-full max-w-5xl flex-1 items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={dir === 'rtl' ? goNext : goPrev}
              aria-label={t.prevPhoto}
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FF2D4B]/35 bg-[#120B12]/90 text-[#F5EEF0] transition-colors hover:border-[#FF2D4B] sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <figure className="flex max-h-[80vh] flex-col items-center justify-center">
              <img
                src={activeItem.src}
                alt={activeItem.alt[lang]}
                className="max-h-[72vh] w-auto max-w-full rounded-xl border border-[#FF2D4B]/30 object-contain shadow-[0_0_40px_rgba(255,45,75,0.2)]"
              />
              <figcaption className="mt-4 text-center text-sm font-semibold text-[#F5EEF0] sm:text-base">
                {activeItem.caption[lang]}
              </figcaption>
            </figure>

            <button
              type="button"
              onClick={dir === 'rtl' ? goPrev : goNext}
              aria-label={t.nextPhoto}
              className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FF2D4B]/35 bg-[#120B12]/90 text-[#F5EEF0] transition-colors hover:border-[#FF2D4B] sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile prev/next controls */}
          <div className="mt-3 flex items-center gap-4 sm:hidden">
            <button
              type="button"
              onClick={dir === 'rtl' ? goNext : goPrev}
              aria-label={t.prevPhoto}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FF2D4B]/35 bg-[#120B12] text-[#F5EEF0]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={dir === 'rtl' ? goPrev : goNext}
              aria-label={t.nextPhoto}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FF2D4B]/35 bg-[#120B12] text-[#F5EEF0]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
