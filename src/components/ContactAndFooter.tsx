import { ArrowUp, Check, Copy, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Reveal } from './Reveal';
import { PROFILE_META, type PortfolioTranslation } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type LanguageCode,
} from '../utils/portfolioHelpers';

interface ContactAndFooterProps {
  t: PortfolioTranslation;
  lang: LanguageCode;
}

export function ContactAndFooter({ t, lang }: ContactAndFooterProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const cityText = PROFILE_META.city[lang];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is blocked
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values, t.contact.form.validation);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedHref(null);
      return;
    }

    const href = buildMailtoHref(PROFILE_META.email, values);
    setSubmittedHref(href);

    // Attempt to open visitor's email client via anchor click
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.click();
  };

  const updateField = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <>
      <section id="contact" className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left column: Direct coordinates */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#C94E27] dark:text-[#E4673E]">
                {t.contact.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl dark:text-[#F2F4F8]">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {t.contact.subtitle}
              </p>

              <dl className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white/85 p-5 dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0D1729]/85">
                <div className="flex items-center justify-between gap-3 py-3 first:pt-0">
                  <div>
                    <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t.contact.emailLabel}
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${PROFILE_META.email}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-[#C94E27] dark:text-slate-100 dark:hover:text-[#E4673E]"
                      >
                        <Mail className="h-4 w-4 text-[#C94E27] dark:text-[#E4673E]" aria-hidden="true" />
                        <span>{PROFILE_META.email}</span>
                      </a>
                    </dd>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copied ? t.contact.copiedEmail : t.contact.copyEmail}</span>
                  </button>
                </div>

                <div className="py-3">
                  <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.contact.linkedinLabel}
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={PROFILE_META.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-[#C94E27] dark:text-slate-100 dark:hover:text-[#E4673E]"
                    >
                      <span>linkedin.com/in/elbachar-aymen</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </dd>
                </div>

                <div className="py-3 last:pb-0">
                  <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.contact.cityLabel}
                  </dt>
                  <dd className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    <MapPin className="h-4 w-4 text-[#C94E27] dark:text-[#E4673E]" aria-hidden="true" />
                    <span>{cityText}</span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right column: Mailto form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-200 bg-white/85 p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D1729]/85"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder={t.contact.form.namePlaceholder}
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#C94E27] focus:outline-none dark:border-slate-700 dark:bg-[#08101E] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#E4673E]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      {t.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder={t.contact.form.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#C94E27] focus:outline-none dark:border-slate-700 dark:bg-[#08101E] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#E4673E]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t.contact.form.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder={t.contact.form.subjectPlaceholder}
                    aria-invalid={Boolean(errors.subject)}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#C94E27] focus:outline-none dark:border-slate-700 dark:bg-[#08101E] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#E4673E]"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder={t.contact.form.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#C94E27] focus:outline-none dark:border-slate-700 dark:bg-[#08101E] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#E4673E]"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#C94E27] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B2421E] whitespace-nowrap shrink-0 dark:bg-[#E4673E] dark:text-[#08101E] dark:hover:bg-[#F07A54]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.form.submitButton}</span>
                  </button>
                </div>

                {submittedHref && (
                  <div
                    role="status"
                    className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#08101E] dark:text-slate-300"
                  >
                    <p>{t.contact.form.submittedNote}</p>
                    <a
                      href={submittedHref}
                      className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#C94E27] underline underline-offset-4 dark:text-[#E4673E]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.contact.form.openMailClientAgain}</span>
                    </a>
                  </div>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 py-8 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-600 sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-900 dark:text-slate-200">
              © {new Date().getFullYear()} {t.footer.copyright}
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.footer.builtIn}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${PROFILE_META.email}`}
              className="hover:text-slate-950 dark:hover:text-white"
            >
              {PROFILE_META.email}
            </a>
            <a
              href={PROFILE_META.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-950 dark:hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 font-medium text-[#C94E27] hover:underline dark:text-[#E4673E]"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
