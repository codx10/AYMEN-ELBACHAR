import type { PortfolioTranslation } from '../data/portfolioData';

interface AboutSectionProps {
  t: PortfolioTranslation['about'];
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="border-b border-[#FF2D4B]/15 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5EEF0] sm:text-4xl">
          {t.title}
        </h2>

        <div className="mt-5 max-w-[68ch] space-y-3 text-base leading-relaxed text-[#B9A9AF] sm:text-lg">
          <p>{t.sentences[0]}</p>
          <p>{t.sentences[1]}</p>
        </div>

        <ul className="mt-6 flex flex-wrap gap-3" aria-label={t.title}>
          {t.traits.map((trait, idx) => (
            <li
              key={trait}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-shadow duration-150 ${
                idx % 2 === 0
                  ? 'border-[#FF2D4B]/45 bg-[#120B12] text-[#F5EEF0] shadow-[0_0_14px_rgba(255,45,75,0.2)]'
                  : 'border-[#FFB347]/45 bg-[#120B12] text-[#FFB347] shadow-[0_0_14px_rgba(255,179,71,0.16)]'
              }`}
            >
              {trait}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
