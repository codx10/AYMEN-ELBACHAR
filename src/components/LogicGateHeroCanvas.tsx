import { RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { PortfolioTranslation } from '../data/portfolioData';
import {
  computeEightBitAddition,
  numberToEightBits,
  type ThemeMode,
} from '../utils/portfolioHelpers';

interface LogicGateHeroCanvasProps {
  t: PortfolioTranslation['hero'];
  theme: ThemeMode;
}

const INITIAL_A = numberToEightBits(42);
const INITIAL_B = numberToEightBits(27);

export function LogicGateHeroCanvas({ t, theme }: LogicGateHeroCanvasProps) {
  const [bitsA, setBitsA] = useState<(0 | 1)[]>(INITIAL_A);
  const [bitsB, setBitsB] = useState<(0 | 1)[]>(INITIAL_B);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const addition = useMemo(() => computeEightBitAddition(bitsA, bitsB), [bitsA, bitsB]);

  const toggleBitA = (index: number) => {
    setBitsA((prev) => prev.map((bit, i) => (i === index ? (bit === 1 ? 0 : 1) : bit)));
  };

  const toggleBitB = (index: number) => {
    setBitsB((prev) => prev.map((bit, i) => (i === index ? (bit === 1 ? 0 : 1) : bit)));
  };

  const handleReset = () => {
    setBitsA(INITIAL_A);
    setBitsB(INITIAL_B);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let time = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';
      const baseTrace = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.1)';
      const activeTrace = isDark ? 'rgba(228, 103, 62, 0.65)' : 'rgba(201, 78, 39, 0.6)';
      const nodeMuted = isDark ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 23, 42, 0.24)';
      const textMuted = isDark ? 'rgba(203, 213, 225, 0.45)' : 'rgba(30, 41, 59, 0.45)';
      const textHot = isDark ? 'rgba(248, 250, 252, 0.92)' : 'rgba(15, 23, 42, 0.9)';

      const cols = 8;
      const padX = 24;
      const stepX = (width - padX * 2) / (cols - 1);
      const topY = height * 0.24;
      const midY = height * 0.52;
      const botY = height * 0.8;

      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      // Draw carry-chain horizontal bus across the 8 Full Adders
      for (let i = 0; i < cols - 1; i++) {
        const x1 = padX + i * stepX;
        const x2 = padX + (i + 1) * stepX;
        const carryActive = addition.stages[i + 1]?.carryOut === 1;
        ctx.strokeStyle = carryActive ? activeTrace : baseTrace;
        ctx.lineWidth = carryActive ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(x2, midY);
        ctx.lineTo(x1, midY);
        ctx.stroke();

        // Ripple pulse dot along active carry path
        if (carryActive && !prefersReducedMotion) {
          const t = (time * 0.9 + i * 0.2) % 1;
          const pulseX = x2 - (x2 - x1) * t;
          ctx.fillStyle = isDark ? '#E4673E' : '#C94E27';
          ctx.beginPath();
          ctx.arc(pulseX, midY, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw vertical logic columns (FA7 down to FA0)
      for (let i = 0; i < cols; i++) {
        const x = padX + i * stepX;
        const stage = addition.stages[i];
        const dist = pointerRef.current.active
          ? Math.hypot(px - x, py - midY)
          : 9999;
        const proximity = Math.max(0, 1 - dist / 140);

        const isHot = stage.sum === 1 || stage.carryOut === 1 || proximity > 0.35;

        // Vertical trace A/B -> FA -> Sum
        ctx.strokeStyle = isHot ? activeTrace : baseTrace;
        ctx.lineWidth = 1 + proximity * 1.2;
        ctx.beginPath();
        ctx.moveTo(x, topY);
        ctx.lineTo(x, botY);
        ctx.stroke();

        // Gate box node at midY
        const boxW = 28;
        const boxH = 22;
        const radius = 5;
        ctx.fillStyle = isDark ? '#0D1729' : '#FFFFFF';
        ctx.strokeStyle =
          proximity > 0.25 || stage.sum === 1
            ? isDark
              ? '#E4673E'
              : '#C94E27'
            : nodeMuted;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(x - boxW / 2, midY - boxH / 2, boxW, boxH, radius);
        ctx.fill();
        ctx.stroke();

        // Gate label (FA + bit index)
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = proximity > 0.25 || stage.sum === 1 ? textHot : textMuted;
        ctx.fillText(`FA${7 - i}`, x, midY);

        // Input A/B terminal node at topY
        ctx.fillStyle =
          stage.a ^ stage.b
            ? isDark
              ? '#E4673E'
              : '#C94E27'
            : nodeMuted;
        ctx.beginPath();
        ctx.arc(x, topY, 3 + proximity * 2, 0, Math.PI * 2);
        ctx.fill();

        // Output bit label at botY
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = stage.sum === 1 ? (isDark ? '#E4673E' : '#C94E27') : textMuted;
        ctx.fillText(String(stage.sum), x, botY + 11);
      }

      ctx.restore();

      if (!prefersReducedMotion) {
        time += 0.016;
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    const handleResize = () => {
      if (prefersReducedMotion) draw();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [addition, theme]);

  return (
    <div
      className="rounded-xl border border-slate-200 bg-white/85 p-4 dark:border-slate-800 dark:bg-[#0D1729]/90"
      data-testid="logic-gate-widget"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-[#C94E27] dark:text-[#E4673E]">
            {t.circuitTitle}
          </p>
          <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{t.circuitHint}</p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.resetCircuit}</span>
        </button>
      </div>

      {/* Mouse-reactive 8-bit schematic canvas */}
      <div
        className="relative mt-3 h-36 w-full overflow-hidden rounded-lg border border-slate-200/80 bg-[#F6F7FA] dark:border-slate-800 dark:bg-[#08101E]"
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: (e.clientX - rect.left) / Math.max(1, rect.width),
            y: (e.clientY - rect.top) / Math.max(1, rect.height),
            active: true,
          };
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
        }}
      >
        <canvas
          ref={canvasRef}
          data-testid="logic-gate-canvas"
          aria-hidden="true"
          className="h-full w-full block"
        />
      </div>

      {/* Interactive 8-bit operands + live Sum output */}
      <div className="mt-3 space-y-2 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-slate-600 dark:text-slate-400">
            {t.operandA} <span className="tabular-nums font-semibold text-slate-900 dark:text-slate-100">({addition.aDecimal})</span>
          </span>
          <div dir="ltr" className="grid grid-cols-8 gap-1" role="group" aria-label={t.operandA}>
            {bitsA.map((bit, idx) => (
              <button
                key={`a-${idx}`}
                type="button"
                onClick={() => toggleBitA(idx)}
                aria-label={`${t.operandA} bit ${7 - idx}: ${bit}`}
                aria-pressed={bit === 1}
                className={`h-8 w-7 rounded border text-center tabular-nums font-semibold transition-colors duration-150 ${
                  bit === 1
                    ? 'border-[#C94E27] bg-[#C94E27]/15 text-[#C94E27] dark:border-[#E4673E] dark:bg-[#E4673E]/20 dark:text-[#E4673E]'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-[#08101E] dark:text-slate-400 dark:hover:border-slate-700'
                }`}
              >
                {bit}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-slate-600 dark:text-slate-400">
            {t.operandB} <span className="tabular-nums font-semibold text-slate-900 dark:text-slate-100">({addition.bDecimal})</span>
          </span>
          <div dir="ltr" className="grid grid-cols-8 gap-1" role="group" aria-label={t.operandB}>
            {bitsB.map((bit, idx) => (
              <button
                key={`b-${idx}`}
                type="button"
                onClick={() => toggleBitB(idx)}
                aria-label={`${t.operandB} bit ${7 - idx}: ${bit}`}
                aria-pressed={bit === 1}
                className={`h-8 w-7 rounded border text-center tabular-nums font-semibold transition-colors duration-150 ${
                  bit === 1
                    ? 'border-[#C94E27] bg-[#C94E27]/15 text-[#C94E27] dark:border-[#E4673E] dark:bg-[#E4673E]/20 dark:text-[#E4673E]'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-[#08101E] dark:text-slate-400 dark:hover:border-slate-700'
                }`}
              >
                {bit}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <span className="text-slate-700 dark:text-slate-300">
              {t.sumLabel}:{' '}
              <strong className="tabular-nums text-slate-950 dark:text-white" data-testid="circuit-sum-decimal">
                {addition.sumDecimal}
              </strong>
            </span>
            <span className="text-slate-500 dark:text-slate-400">·</span>
            <span className="text-slate-600 dark:text-slate-400">
              {t.carryLabel}:{' '}
              <span className="tabular-nums font-semibold text-[#C94E27] dark:text-[#E4673E]">
                {addition.carryOut}
              </span>
            </span>
          </div>
          <div dir="ltr" className="tabular-nums tracking-wider text-slate-900 dark:text-slate-100" data-testid="circuit-sum-binary">
            {addition.sumBits.join('')}
          </div>
        </div>
      </div>
    </div>
  );
}
