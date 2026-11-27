import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROFILE_META, type PortfolioTranslation } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  t: PortfolioTranslation;
}

export function CvModal({ open, onClose, t }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadMarkdown = () => {
    const lines = [
      `# ${t.hero.name}`,
      t.hero.tagline,
      `${PROFILE_META.email} | ${PROFILE_META.linkedinUrl}`,
      '',
      `## ${t.education.title}`,
      ...t.education.items.map(
        (ed) => `- **${ed.institution}** — ${ed.degree} (${ed.period})`
      ),
      '',
      `## ${t.experience.title}`,
      ...t.experience.items.flatMap((exp) => [
        `- **${exp.role}**, ${exp.company} (${exp.period})`,
        ...exp.bullets.map((b) => `  - ${b}`),
      ]),
      '',
      `## ${t.projects.title}`,
      ...t.projects.items.map(
        (p) => `- **${p.title}** (${p.status}) — ${p.shortDescription}`
      ),
      '',
      `## ${t.skills.title}`,
      ...t.skills.groups.map(
        (g) => `- **${g.title}**: ${g.items.map((i) => i.name).join(', ')}`
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Aymen_Elbachar_CV_Summary.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl dark:border-slate-800 dark:bg-[#0D1729] dark:text-slate-100">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 id="cv-modal-title" className="font-display text-xl font-bold">
              {t.cvModal.title}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {PROFILE_META.email} · {t.hero.kicker}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cvModal.close}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Clearly marked placeholder notice if PDF is not yet attached */}
        {!PROFILE_META.cvPdfUrl && (
          <div className="mt-4 rounded-lg border border-dashed border-[#C94E27]/60 bg-[#C94E27]/5 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-[#E4673E]/50 dark:bg-[#E4673E]/10 dark:text-slate-300">
            {t.cvModal.placeholderNotice}
          </div>
        )}

        {/* Structured CV summary preview */}
        <div className="mt-5 space-y-5 text-sm">
          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
              {t.education.title}
            </h3>
            <ul className="mt-2 space-y-2">
              {t.education.items.map((item) => (
                <li key={item.id} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <strong className="font-semibold">{item.institution}</strong> — {item.degree}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {item.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
              {t.experience.title}
            </h3>
            <ul className="mt-2 space-y-2.5">
              {t.experience.items.map((item) => (
                <li key={item.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <span>
                      <strong className="font-semibold">{item.role}</strong> · {item.company}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                      {item.period}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
              {t.skills.title}
            </h3>
            <div className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {t.skills.groups.map((g) => (
                <p key={g.id}>
                  <strong className="font-semibold text-slate-900 dark:text-slate-100">
                    {g.title}:
                  </strong>{' '}
                  {g.items.map((i) => i.name).join(' · ')}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          {PROFILE_META.cvPdfUrl && (
            <a
              href={PROFILE_META.cvPdfUrl}
              download
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#C94E27] px-4 py-2 text-xs font-semibold text-white dark:bg-[#E4673E] dark:text-[#08101E]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>PDF</span>
            </a>
          )}
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.cvModal.downloadTextSummary}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#C94E27] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B2421E] dark:bg-[#E4673E] dark:text-[#08101E] dark:hover:bg-[#F07A54]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{t.cvModal.printPdf}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
