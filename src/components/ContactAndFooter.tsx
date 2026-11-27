import { ArrowUp, Check, Copy, ExternalLink, FileText, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PROFILE_META, type PortfolioTranslation } from '../data/portfolioData';
import type { LanguageCode } from '../utils/portfolioHelpers';

interface ContactAndFooterProps {
  t: PortfolioTranslation;
  lang: LanguageCode;
}

export function ContactAndFooter({ t, lang }: ContactAndFooterProps) {
  const [copied, setCopied] = useState(false);
  const cityText = PROFILE_META.city[lang];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard access is unavailable
    }
  };

  return (
    <>
      <section id="contact" className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#FF2D4B]/25 bg-[#120B12]/90 p-6 sm:p-10 shadow-[0_0_40px_rgba(255,45,75,0.12)]">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#F5EEF0] sm:text-4xl">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#B9A9AF]">
                  {t.contact.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE_META.email}`}
                    className="btn-crimson-pulse inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF2D4B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF4661]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{PROFILE_META.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FF2D4B]/35 bg-[#08060A] px-4 py-2.5 text-sm font-semibold text-[#F5EEF0] transition-colors hover:border-[#FF2D4B]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#FFB347]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#FF7A8E]" aria-hidden="true" />
                    )}
                    <span>{copied ? t.contact.copiedEmail : t.contact.copyEmail}</span>
                  </button>

                  <a
                    href={PROFILE_META.cvPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFB347]/45 bg-[#08060A] px-4 py-2.5 text-sm font-semibold text-[#FFB347] transition-colors hover:border-[#FFB347]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.downloadCv}</span>
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-4 rounded-xl border border-[#FF2D4B]/20 bg-[#08060A]/80 p-5 sm:grid-cols-2 lg:min-w-[320px] lg:grid-cols-1">
                <div>
                  <dt className="text-xs font-semibold text-[#FF7A8E]">
                    {t.contact.linkedinLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE_META.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5EEF0] transition-colors hover:text-[#FFB347]"
                    >
                      <span>linkedin.com/in/elbachar-aymen</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold text-[#FF7A8E]">
                    {t.contact.locationLabel}
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#F5EEF0]">
                    <MapPin className="h-4 w-4 text-[#FFB347]" aria-hidden="true" />
                    <span>{cityText}</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#FF2D4B]/15 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 text-xs text-[#B9A9AF] sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-[#F5EEF0]">
              © {new Date().getFullYear()} {t.footer.copyright}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.city}</span>
          </div>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 font-semibold text-[#FF7A8E] transition-colors hover:text-[#FFB347]"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
