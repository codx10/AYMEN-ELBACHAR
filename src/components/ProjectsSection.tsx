import { ChevronDown, ChevronUp, ExternalLink, Github } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import type { PortfolioTranslation } from '../data/portfolioData';

interface ProjectsSectionProps {
  t: PortfolioTranslation['projects'];
}

export function ProjectsSection({ t }: ProjectsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Subtle 3D tilt on desktop hover devices only (disabled on touch and reduced-motion)
  const handleCardMove = (e: MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = px * 6;
    const rotateX = -py * 6;
    el.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -2px, 0)`;
  };

  const handleCardLeave = (e: MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section
      id="projects"
      className="border-b border-[#FF2D4B]/15 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5EEF0] sm:text-4xl">
            {t.title}
          </h2>
          <p className="text-xs text-[#B9A9AF]">{t.hint}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {t.items.map((project) => {
            const isExpanded = expandedId === project.id;

            return (
              <article
                key={project.id}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                className={`rounded-2xl border bg-[#120B12]/90 p-5 transition-[transform,border-color,box-shadow] duration-200 ${
                  isExpanded
                    ? 'border-[#FF2D4B]/65 shadow-[0_0_28px_rgba(255,45,75,0.22)]'
                    : 'border-[#FF2D4B]/20 hover:border-[#FF2D4B]/50 hover:shadow-[0_0_22px_rgba(255,45,75,0.14)]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center rounded-full border border-[#FFB347]/40 bg-[#08060A] px-2.5 py-0.5 text-xs font-semibold text-[#FFB347]">
                    {project.status}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleProject(project.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`project-details-${project.id}`}
                    aria-label={`${isExpanded ? t.collapseLabel : t.expandLabel} — ${project.title}`}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#FF2D4B]/30 bg-[#08060A] px-2.5 py-1 text-xs font-semibold text-[#FF7A8E] transition-colors hover:border-[#FF2D4B] hover:text-[#F5EEF0] shrink-0"
                  >
                    <span>{isExpanded ? t.collapseLabel : t.expandLabel}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#F5EEF0]">
                  <button
                    type="button"
                    onClick={() => toggleProject(project.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`project-details-${project.id}`}
                    className="text-start transition-colors hover:text-[#FF7A8E]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#B9A9AF]">
                  {project.summary}
                </p>

                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} stack`}>
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-[#FF2D4B]/20 bg-[#08060A] px-2 py-0.5 font-mono text-xs text-[#F5EEF0]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                {isExpanded && (
                  <div
                    id={`project-details-${project.id}`}
                    className="mt-4 space-y-2 border-t border-[#FF2D4B]/20 pt-3.5 text-sm leading-relaxed text-[#F5EEF0]/90"
                  >
                    <p>{project.expandedLines[0]}</p>
                    <p className="text-[#B9A9AF]">{project.expandedLines[1]}</p>

                    {(project.githubUrl || project.demoUrl) && (
                      <div className="flex flex-wrap gap-3 pt-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#FF2D4B]/35 bg-[#08060A] px-3 py-1 text-xs font-semibold text-[#F5EEF0] hover:border-[#FF2D4B]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.githubLabel}</span>
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#FFB347]/40 bg-[#08060A] px-3 py-1 text-xs font-semibold text-[#FFB347] hover:border-[#FFB347]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.demoLabel}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
