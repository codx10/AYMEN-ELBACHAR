import { ChevronDown, ChevronUp, ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';
import type { PortfolioTranslation, ProjectItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  t: PortfolioTranslation['projects'];
}

function ProjectVisualAccent({ category }: { category: ProjectItem['category'] }) {
  if (category === 'hardware') {
    return (
      <svg
        viewBox="0 0 120 36"
        aria-hidden="true"
        className="h-8 w-24 text-[#C94E27]/75 dark:text-[#E4673E]/75"
        fill="none"
      >
        <path d="M4 18h20m16 0h20m16 0h20m16 0h4" stroke="currentColor" strokeWidth="1.5" />
        <rect x="24" y="10" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <rect x="60" y="10" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <rect x="96" y="10" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (category === 'ai-ml') {
    return (
      <svg
        viewBox="0 0 120 36"
        aria-hidden="true"
        className="h-8 w-24 text-[#C94E27]/75 dark:text-[#E4673E]/75"
        fill="none"
      >
        <path
          d="M6 28L26 22L44 25L64 14L84 17L112 7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="64" cy="14" r="2.5" fill="currentColor" />
        <circle cx="112" cy="7" r="2.5" fill="currentColor" />
      </svg>
    );
  }
  if (category === 'physics') {
    return (
      <svg
        viewBox="0 0 120 36"
        aria-hidden="true"
        className="h-8 w-24 text-[#C94E27]/75 dark:text-[#E4673E]/75"
        fill="none"
      >
        <path
          d="M8 18C20 6 32 6 44 18C56 30 68 30 80 18C92 6 104 6 114 18"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 120 36"
      aria-hidden="true"
      className="h-8 w-24 text-[#C94E27]/75 dark:text-[#E4673E]/75"
      fill="none"
    >
      <rect x="8" y="8" width="28" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <rect x="46" y="8" width="28" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <rect x="84" y="8" width="28" height="20" rx="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ProjectsSection({ t }: ProjectsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    '8bit-computer': true,
  });

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-16 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
            {t.eyebrow}
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-[#F2F4F8]">
              {t.title}
            </h2>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">{t.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.items.map((project, index) => {
              const isExpanded = Boolean(expandedIds[project.id]);
              const isFeatured = index === 0;

              return (
                <article
                  key={project.id}
                  className={`rounded-xl border border-slate-200 bg-white/85 p-6 transition-colors duration-150 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0D1729]/85 dark:hover:border-slate-700 ${
                    isFeatured ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      {/* Clean unboxed status & category metadata */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-semibold text-[#C94E27] dark:text-[#E4673E]">
                          {project.status}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.tech.slice(0, 3).join(' · ')}</span>
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-slate-950 sm:text-2xl dark:text-slate-50">
                        {project.title}
                      </h3>
                    </div>

                    <div className="hidden sm:block shrink-0">
                      <ProjectVisualAccent category={project.category} />
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                    {project.shortDescription}
                  </p>

                  {/* Expand / Collapse toggle button */}
                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {project.tech.join(' / ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => toggleProject(project.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`project-details-${project.id}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#C94E27] hover:text-[#C94E27] whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-[#08101E] dark:text-slate-200 dark:hover:border-[#E4673E] dark:hover:text-[#E4673E]"
                    >
                      <span>{isExpanded ? t.collapseLabel : t.expandLabel}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Expanded drawer content */}
                  {isExpanded && (
                    <div
                      id={`project-details-${project.id}`}
                      className="mt-4 space-y-4 border-t border-slate-200/80 pt-4 text-sm dark:border-slate-800/80"
                    >
                      <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                        {project.expandedDetails}
                      </p>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {t.architectureLabel}
                          </p>
                          <p className="mt-1 font-mono text-xs text-slate-800 dark:text-slate-200">
                            {project.architectureNote}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {t.toolsLabel}
                          </p>
                          <p className="mt-1 text-xs text-slate-800 dark:text-slate-200">
                            {project.tech.join(' · ')}
                          </p>
                        </div>
                      </div>

                      {/* Real links or clearly marked placeholders */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:text-slate-100"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{project.placeholderLinkLabel}</span>
                          </span>
                        )}

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-slate-400 dark:border-slate-700 dark:text-slate-100"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
