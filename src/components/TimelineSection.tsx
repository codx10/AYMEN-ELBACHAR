import type { PortfolioTranslation } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface TimelineSectionProps {
  education: PortfolioTranslation['education'];
  experience: PortfolioTranslation['experience'];
}

export function TimelineSection({ education, experience }: TimelineSectionProps) {
  return (
    <>
      {/* 02. Education */}
      <section
        id="education"
        className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
              {education.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-[#F2F4F8]">
              {education.title}
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {education.items.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white/85 p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0D1729]/85 dark:hover:border-slate-700"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono font-medium tabular-nums text-[#C94E27] dark:text-[#E4673E]">
                        {item.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-slate-50">
                      {item.institution}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {item.degree}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.highlight}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03. Experience */}
      <section
        id="experience"
        className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
              {experience.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-[#F2F4F8]">
              {experience.title}
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {experience.items.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white/85 p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0D1729]/85 dark:hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#C94E27] dark:text-[#E4673E]">
                      {item.period}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {item.location}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-slate-50">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {item.company}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-xs bg-[#C94E27] dark:bg-[#E4673E]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
