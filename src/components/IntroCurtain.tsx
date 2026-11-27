import { useEffect, useState } from 'react';

interface IntroCurtainProps {
  name: string;
  skipLabel: string;
}

/**
 * Plays once per visit (under 1.1s), skips on click/key press,
 * and skips immediately on prefers-reduced-motion or ?autostart=1.
 * Rendered as an overlay above an already-mounted hero so first paint is never delayed.
 */
export function IntroCurtain({ name, skipLabel }: IntroCurtainProps) {
  const [phase, setPhase] = useState<'visible' | 'lifting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const params = new URLSearchParams(window.location.search);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyPlayed = window.sessionStorage.getItem('ae_intro_done') === '1';
    if (reduced || params.get('autostart') === '1' || alreadyPlayed) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const dismiss = () => {
      window.sessionStorage.setItem('ae_intro_done', '1');
      setPhase('lifting');
    };

    const liftTimer = window.setTimeout(dismiss, 620);
    const endTimer = window.setTimeout(() => setPhase('done'), 1080);

    const onKeyDown = () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(endTimer);
      window.sessionStorage.setItem('ae_intro_done', '1');
      setPhase('done');
    };

    window.addEventListener('keydown', onKeyDown, { once: true });
    return () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(endTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      role="presentation"
      onClick={() => {
        window.sessionStorage.setItem('ae_intro_done', '1');
        setPhase('done');
      }}
      aria-label={skipLabel}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08060A] px-6 transition-[opacity,transform] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
        phase === 'lifting' ? 'opacity-0 -translate-y-6 pointer-events-none' : 'opacity-100 translate-y-0'
      }`}
    >
      <p className="font-display text-3xl font-bold tracking-tight text-[#F5EEF0] sm:text-5xl hero-neon-name">
        {name}
      </p>
      <div className="mt-4 h-[2px] w-48 overflow-hidden bg-[#120B12]">
        <div className="h-full w-full bg-gradient-to-r from-[#FF2D4B] via-[#FFB347] to-[#FF2D4B] intro-line-draw" />
      </div>
    </div>
  );
}
