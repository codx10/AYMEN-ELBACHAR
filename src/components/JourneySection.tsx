import { Briefcase, GraduationCap } from 'lucide-react';
import type { PortfolioTranslation } from '../data/portfolioData';

interface JourneySectionProps {
  t: PortfolioTranslation['journey'];
}

export function JourneySection({ t }: JourneySectionProps) {
  return (
    <section
      id="journey"
      className="border-b border-[#FF2D4B]/15 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5EEF0] sm:text-4xl">
          {t.title}
        </h2>

        <ol className="relative mt-8 space-y-4 border-s border-[#FF2D4B]/35 ps-6">
          {t.items.map((item) => {
            const isEducation = item.kind === 'education';
            return (
              <li
                key={item.id}
                className="group relative flex flex-col justify-between gap-2 rounded-xl border border-[#FF2D4B]/18 bg-[#120B12]/90 px-4 py-3.5 transition-colors duration-150 hover:border-[#FF2D4B]/50 sm:flex-row sm:items-center"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -start-[30px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full ${
                    isEducation
                      ? 'bg-[#FF2D4B] shadow-[0_0_10px_rgba(255,45,75,0.85)]'
                      : 'bg-[#FFB347] shadow-[0_0_10px_rgba(255,179,71,0.85)]'
                  }`}
                />

                <div className="flex min-w-0 items-center gap-3">
                  {isEducation ? (
                    <GraduationCap
                      className="h-4 w-4 shrink-0 text-[#FF7A8E]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Briefcase
                      className="h-4 w-4 shrink-0 text-[#FFB347]"
                      aria-hidden="true"
                    />
                  )}
                  <p className="text-sm font-semibold leading-snug text-[#F5EEF0] sm:text-base">
                    <span>{item.title}</span>
                    <span className="mx-2 text-[#B9A9AF]/60" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-normal text-[#B9A9AF]">{item.place}</span>
                  </p>
                </div>

                <span className="shrink-0 font-mono text-xs font-semibold text-[#FFB347]">
                  {item.period}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
