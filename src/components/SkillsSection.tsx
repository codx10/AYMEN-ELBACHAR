import type { PortfolioTranslation } from '../data/portfolioData';

interface SkillsSectionProps {
  t: PortfolioTranslation['skills'];
}

export function SkillsSection({ t }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="border-b border-[#FF2D4B]/15 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5EEF0] sm:text-4xl">
          {t.title}
        </h2>
      </div>

      {/* Glowing marquee strip: pauses on hover & keyboard focus; static wrapped list under prefers-reduced-motion */}
      <div className="marquee-wrapper relative mt-7 overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-0 z-10 w-12 bg-gradient-to-r from-[#08060A] to-transparent rtl:bg-gradient-to-l sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 end-0 z-10 w-12 bg-gradient-to-l from-[#08060A] to-transparent rtl:bg-gradient-to-r sm:w-24"
        />

        <div className="marquee-track">
          <ul className="marquee-list flex items-center gap-3 px-2" aria-label={t.title}>
            {t.items.map((skill, idx) => (
              <li key={skill} className="shrink-0">
                <span
                  tabIndex={0}
                  className={`inline-block rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-150 ${
                    idx % 3 === 0
                      ? 'border-[#FFB347]/45 bg-[#120B12] text-[#FFB347] shadow-[0_0_14px_rgba(255,179,71,0.16)] hover:border-[#FFB347]'
                      : 'border-[#FF2D4B]/40 bg-[#120B12] text-[#F5EEF0] shadow-[0_0_14px_rgba(255,45,75,0.18)] hover:border-[#FF2D4B]'
                  }`}
                >
                  {skill}
                </span>
              </li>
            ))}
          </ul>

          <ul
            aria-hidden="true"
            className="marquee-duplicate flex items-center gap-3 px-2"
          >
            {t.items.map((skill, idx) => (
              <li
                key={`dup-${skill}`}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold ${
                  idx % 3 === 0
                    ? 'border-[#FFB347]/45 bg-[#120B12] text-[#FFB347] shadow-[0_0_14px_rgba(255,179,71,0.16)]'
                    : 'border-[#FF2D4B]/40 bg-[#120B12] text-[#F5EEF0] shadow-[0_0_14px_rgba(255,45,75,0.18)]'
                }`}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
