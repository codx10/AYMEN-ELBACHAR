import type { PortfolioTranslation } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  t: PortfolioTranslation['about'];
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Narrative story */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-[#F2F4F8]">
              {t.title}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {t.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* "What drives me" architectural list */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white/85 p-6 dark:border-slate-800 dark:bg-[#0D1729]/85">
              <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-slate-50">
                {t.drivesHeading}
              </h3>

              <dl className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
                {t.drives.map((item, idx) => (
                  <div key={item.title} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#C94E27] dark:text-[#E4673E]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-sm font-semibold text-slate-950 dark:text-slate-100">
                        {item.title}
                      </span>
                    </dt>
                    <dd className="mt-1 ps-7 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
