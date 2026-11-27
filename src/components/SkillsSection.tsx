import { Calculator, Cpu, Globe, Wrench } from 'lucide-react';
import { useState } from 'react';
import type { PortfolioTranslation, SkillGroup } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface SkillsSectionProps {
  t: PortfolioTranslation['skills'];
}

function DomainIcon({ id }: { id: SkillGroup['id'] }) {
  switch (id) {
    case 'technical':
      return <Cpu className="h-5 w-5 text-[#C94E27] dark:text-[#E4673E]" aria-hidden="true" />;
    case 'finance':
      return <Calculator className="h-5 w-5 text-[#C94E27] dark:text-[#E4673E]" aria-hidden="true" />;
    case 'tools':
      return <Wrench className="h-5 w-5 text-[#C94E27] dark:text-[#E4673E]" aria-hidden="true" />;
    case 'languages':
      return <Globe className="h-5 w-5 text-[#C94E27] dark:text-[#E4673E]" aria-hidden="true" />;
  }
}

export function SkillsSection({ t }: SkillsSectionProps) {
  const [selectedGroup, setSelectedGroup] = useState<'all' | SkillGroup['id']>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? t.groups
      : t.groups.filter((group) => group.id === selectedGroup);

  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
            {t.eyebrow}
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-[#F2F4F8]">
                {t.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
            </div>

            {/* Interactive domain filter buttons */}
            <div
              role="group"
              aria-label={t.title}
              className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#0D1729]"
            >
              <button
                type="button"
                onClick={() => setSelectedGroup('all')}
                aria-pressed={selectedGroup === 'all'}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedGroup === 'all'
                    ? 'bg-[#C94E27] text-white dark:bg-[#E4673E] dark:text-[#08101E]'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {t.allTab}
              </button>
              {t.groups.map((group) => {
                const active = selectedGroup === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setSelectedGroup(group.id)}
                    aria-pressed={active}
                    className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C94E27] text-white dark:bg-[#E4673E] dark:text-[#08101E]'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {group.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleGroups.map((group) => (
              <section
                key={group.id}
                aria-labelledby={`skill-group-${group.id}`}
                className="rounded-xl border border-slate-200 bg-white/85 p-6 dark:border-slate-800 dark:bg-[#0D1729]/85"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      id={`skill-group-${group.id}`}
                      className="font-display text-xl font-bold text-slate-950 dark:text-slate-50"
                    >
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>
                  <DomainIcon id={group.id} />
                </div>

                <dl className="mt-5 divide-y divide-slate-200/80 dark:divide-slate-800/80">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="text-sm font-semibold text-slate-900 dark:text-slate-100 shrink-0">
                        {item.name}
                      </dt>
                      <dd className="text-xs text-slate-600 sm:text-end dark:text-slate-400">
                        {item.context}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
