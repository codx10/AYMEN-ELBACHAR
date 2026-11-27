import { ArrowDownRight, FileText } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { PROFILE_META, type PortfolioTranslation } from '../data/portfolioData';
import { stepTypewriter, type TypewriterState } from '../utils/portfolioHelpers';

interface HeroSectionProps {
  t: PortfolioTranslation['hero'];
  onViewProjects: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  gold: boolean;
}

export function HeroSection({ t, onViewProjects }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const [nameNearCursor, setNameNearCursor] = useState(false);

  // Typewriter state resets cleanly when language phrases change
  const [typeState, setTypeState] = useState<TypewriterState>({
    phraseIndex: 0,
    charCount: 0,
    deleting: false,
  });

  useEffect(() => {
    setTypeState({ phraseIndex: 0, charCount: t.roles[0]?.length ?? 0, deleting: false });
  }, [t.roles]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const currentPhrase = t.roles[typeState.phraseIndex % t.roles.length] ?? '';
    const atFullWord = !typeState.deleting && typeState.charCount === currentPhrase.length;
    const delay = atFullWord ? 1350 : typeState.deleting ? 42 : 78;

    const timer = window.setTimeout(() => {
      setTypeState((prev) => stepTypewriter(prev, t.roles));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [typeState, t.roles]);

  // Ember particles canvas (max 50 desktop, max 20 mobile, pauses on tab hidden, off on reduced-motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 20 : 50;

    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.25 - Math.random() * 0.55,
      size: 1.1 + Math.random() * 1.9,
      alpha: 0.25 + Math.random() * 0.55,
      gold: idx % 4 === 0,
    }));

    let rafId = 0;

    const tick = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;

          ctx.fillStyle = p.gold
            ? `rgba(255, 179, 71, ${p.alpha})`
            : `rgba(255, 45, 75, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onVisibilityChange = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Magnetic button transform (desktop hover devices only, never on touch)
  const handleMagneticMove = (e: MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMagneticLeave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'translate3d(0, 0, 0)';
  };

  const handleHeroPointerMove = (e: MouseEvent<HTMLElement>) => {
    if (!nameRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = nameRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    setNameNearCursor(dist < 260);
  };

  const activePhrase = t.roles[typeState.phraseIndex % t.roles.length] ?? '';
  const typedText = activePhrase.slice(0, typeState.charCount);

  return (
    <section
      id="top"
      onMouseMove={handleHeroPointerMove}
      onMouseLeave={() => setNameNearCursor(false)}
      className="relative overflow-hidden border-b border-[#FF2D4B]/15 py-14 sm:py-20 lg:py-24"
    >
      {/* Radial-gradient aurora (transform + opacity only, no heavy filter: blur) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="aurora-layer-red absolute -inset-24" />
        <div className="aurora-layer-gold absolute -inset-24" />
        <canvas
          ref={canvasRef}
          data-testid="ember-canvas"
          className="absolute inset-0 h-full w-full"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Crisp Neon Name + Typewriter Title + Magnetic CTAs */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#FF7A8E] sm:text-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#FF2D4B] shadow-[0_0_8px_#FF2D4B]"
              />
              <span>{t.locationLine}</span>
            </p>

            <h1
              ref={nameRef}
              className="hero-neon-name mt-4 font-display text-4xl font-bold tracking-[-0.025em] leading-[1.05] text-[#F5EEF0] [text-wrap:balance] sm:text-5xl lg:text-6xl transition-[text-shadow] duration-200"
              style={
                nameNearCursor
                  ? {
                      textShadow:
                        '0 0 22px rgba(255,45,75,0.68), 0 0 48px rgba(255,45,75,0.32)',
                    }
                  : undefined
              }
            >
              {t.name}
            </h1>

            {/* Rotating Typewriter Role */}
            <p
              aria-live="polite"
              className="mt-4 flex min-h-[2.25rem] items-center font-display text-xl font-semibold tracking-tight text-[#FFB347] sm:text-2xl"
            >
              <span aria-hidden="true" className="me-2 text-[#FF2D4B]/80">
                //
              </span>
              <span>{typedText}</span>
              <span
                aria-hidden="true"
                className="ms-1 inline-block h-5 w-0.5 align-middle bg-[#FF2D4B] shadow-[0_0_8px_#FF2D4B]"
              />
            </p>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-[#B9A9AF] sm:text-lg">
              {t.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onViewProjects}
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="btn-crimson-pulse inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#FF2D4B] px-6 py-3 text-sm font-semibold text-white transition-[transform,background-color,box-shadow] duration-150 hover:bg-[#FF4661] whitespace-nowrap shrink-0"
              >
                <span>{t.ctaProjects}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={PROFILE_META.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-[#FF2D4B]/45 bg-[#120B12]/90 px-5 py-3 text-sm font-semibold text-[#F5EEF0] transition-[transform,border-color,box-shadow] duration-150 hover:border-[#FFB347] hover:shadow-[0_0_20px_rgba(255,179,71,0.25)] whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4 text-[#FFB347]" aria-hidden="true" />
                <span>{t.ctaCv}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Floating Portrait in Spinning Gold-Red Ring + Orbiting Dots & Chips */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
              <div className="animate-portrait-float relative flex h-60 w-60 items-center justify-center sm:h-72 sm:w-72">
                {/* Outer spinning gold-red gradient ring */}
                <div
                  aria-hidden="true"
                  className="animate-ring-spin absolute inset-0 rounded-full p-[3px] shadow-[0_0_38px_rgba(255,45,75,0.4)]"
                  style={{
                    background:
                      'conic-gradient(from 0deg, #FF2D4B, #FFB347, rgba(255,45,75,0.2), #FF2D4B)',
                  }}
                >
                  <div className="h-full w-full rounded-full bg-[#08060A]" />
                </div>

                {/* Orbiting small dots */}
                <div aria-hidden="true" className="animate-ring-spin-reverse absolute -inset-4">
                  <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#FFB347] shadow-[0_0_12px_#FFB347]" />
                  <span className="absolute bottom-2 right-5 h-2 w-2 rounded-full bg-[#FF2D4B] shadow-[0_0_10px_#FF2D4B]" />
                </div>

                {/* Portrait image */}
                <div className="relative h-[calc(100%-12px)] w-[calc(100%-12px)] overflow-hidden rounded-full border border-[#FF2D4B]/30 bg-[#120B12]">
                  <img
                    src={PROFILE_META.photoUrl}
                    alt={t.photoAlt}
                    width={1000}
                    height={1000}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              {/* 4 Floating Orbit Chips */}
              {t.orbitChips[0] && (
                <span className="animate-chip-a pointer-events-none absolute start-0 top-6 rounded-full border border-[#FF2D4B]/45 bg-[#120B12]/95 px-3 py-1 text-xs font-semibold text-[#F5EEF0] shadow-[0_0_16px_rgba(255,45,75,0.3)]">
                  {t.orbitChips[0]}
                </span>
              )}
              {t.orbitChips[1] && (
                <span className="animate-chip-b pointer-events-none absolute end-0 top-12 rounded-full border border-[#FFB347]/50 bg-[#120B12]/95 px-3 py-1 text-xs font-semibold text-[#FFB347] shadow-[0_0_14px_rgba(255,179,71,0.25)]">
                  {t.orbitChips[1]}
                </span>
              )}
              {t.orbitChips[2] && (
                <span className="animate-chip-b pointer-events-none absolute bottom-10 start-2 rounded-full border border-[#FFB347]/50 bg-[#120B12]/95 px-3 py-1 text-xs font-semibold text-[#FFB347] shadow-[0_0_14px_rgba(255,179,71,0.25)]">
                  {t.orbitChips[2]}
                </span>
              )}
              {t.orbitChips[3] && (
                <span className="animate-chip-a pointer-events-none absolute bottom-4 end-1 rounded-full border border-[#FF2D4B]/45 bg-[#120B12]/95 px-3 py-1 text-xs font-semibold text-[#F5EEF0] shadow-[0_0_16px_rgba(255,45,75,0.3)]">
                  {t.orbitChips[3]}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
