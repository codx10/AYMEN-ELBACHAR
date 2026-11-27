import type { PortfolioTranslation } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface BeyondAndVisionSectionProps {
  beyond: PortfolioTranslation['beyond'];
  vision: PortfolioTranslation['vision'];
}

export function BeyondAndVisionSection({ beyond, vision }: BeyondAndVisionSectionProps) {
  return (
    <>
      {/* 06. Beyond Work */}
      <section
        id="beyond"
        className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
                {beyond.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-[#F2F4F8]">
                {beyond.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {beyond.paragraph}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-white/85 p-6 dark:border-slate-800 dark:bg-[#0D1729]/85">
                {/* Subtle Toubkal ridge SVG silhouette */}
                <svg
                  viewBox="0 0 320 72"
                  aria-hidden="true"
                  className="mb-5 h-16 w-full text-[#C94E27] dark:text-[#E4673E]"
                  fill="none"
                >
                  <path
                    d="M4 64L52 46L88 52L138 22L172 34L214 10L258 38L288 30L316 64"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="214" cy="10" r="3.5" fill="currentColor" />
                </svg>

                <dl className="divide-y divide-slate-200 dark:divide-slate-800">
                  {beyond.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="text-sm font-semibold text-slate-950 dark:text-slate-100">
                        {item.label}
                      </dt>
                      <dd className="text-xs text-end text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07. Goals & Vision */}
      <section
        id="vision"
        className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
              {vision.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-[#F2F4F8]">
              {vision.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700 sm:text-xl dark:text-slate-300">
              {vision.statement}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
