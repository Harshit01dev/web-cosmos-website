import React, { useState } from 'react';
import {
  CONTACT_EMAIL,
  INQUIRY_CHIPS,
  SOCIAL_LINKS,
  type ServiceChipName,
} from '../data/agencyData';
import { submitLead } from '../lib/leads';

interface InquirySectionProps {
  selectedServices: ServiceChipName[];
  onToggleService: (service: ServiceChipName) => void;
  sourceParam?: string | null;
}

export const InquirySection: React.FC<InquirySectionProps> = ({
  selectedServices,
  onToggleService,
  sourceParam,
}) => {
  const [otherService, setOtherService] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [budget, setBudget] = useState('');
  const [goals, setGoals] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    services: string[];
  } | null>(null);

  const showOtherInput = selectedServices.includes('Other');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmittedSummary(null);

    const resolvedServices = selectedServices.map((s) =>
      s === 'Other' && otherService.trim() ? `Other (${otherService.trim()})` : s
    );

    setIsSubmitting(true);
    try {
      await submitLead({
        name: fullName,
        phone,
        email,
        company,
        budget,
        service: resolvedServices.join(', '),
        message: goals,
        sourceParam,
        requireEmail: true,
        requireMessage: true,
        honeypot,
      });

      setSubmittedSummary({
        name: fullName.trim() || 'there',
        email: email.trim(),
        services:
          resolvedServices.length > 0 ? resolvedServices : ['General Inquiry'],
      });
      setFullName('');
      setPhone('');
      setEmail('');
      setCompany('');
      setBudget('');
      setGoals('');
      setOtherService('');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to submit your inquiry right now. Please try again or email us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="inquiry"
      className="bg-light-surface dark:bg-dark-surface transition-colors duration-state-change"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                LET&apos;S TALK
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
                Ready to launch something remarkable?
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              Share your goals and timeline. A Web Cosmos partner will follow up within one
              business day with a clear scope.
            </p>

            <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex items-center gap-gutter-md">
                <span className="w-10 h-10 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-primary dark:text-dark-primary shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    mail
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-gutter-md">
                <span className="w-10 h-10 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-primary dark:text-dark-primary shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    schedule
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Response SLA
                  </span>
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    Within 24 hours (Mon–Fri)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-gutter-md">
                <span className="w-10 h-10 rounded bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-primary dark:text-dark-primary shrink-0">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Studio &amp; Reach
                  </span>
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    Lucknow, UP (Serving Pan-India)
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Follow Web Cosmos
                </span>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  {SOCIAL_LINKS.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Web Cosmos on ${link.label}`}
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary font-label text-label-md text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change"
                    >
                      <span>{link.label}</span>
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        arrow_outward
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
            <form id="inquiry-form" onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
              {sourceParam === 'blog' && (
                <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-label-md">
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    article
                  </span>
                  <span>Source: Editorial Blog</span>
                </div>
              )}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Services needed (select one or more)
                </span>
                <div className="flex flex-wrap gap-gutter-sm" id="inquiry-service-chips">
                  {INQUIRY_CHIPS.map((chip) => {
                    const selected = selectedServices.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => onToggleService(chip)}
                        className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full border transition-colors duration-state-change font-label text-label-md ${
                          selected
                            ? 'border-light-primary dark:border-dark-primary bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                            : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>

                {showOtherInput && (
                  <div className="pt-gutter-sm">
                    <label className="flex flex-col gap-gutter-xs w-full">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        Specify other service
                      </span>
                      <input
                        type="text"
                        value={otherService}
                        onChange={(e) => setOtherService(e.target.value)}
                        placeholder="e.g., Packaging & Merch Design, Landing Pages, E-commerce, SEO/GEO..."
                        className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="sr-only" aria-hidden="true">
                <label htmlFor="inquiry-website-url">Website URL</label>
                <input
                  id="inquiry-website-url"
                  type="text"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Full name
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Rony Stark"
                    className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Phone / WhatsApp
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[18px] text-light-outline dark:text-dark-outline absolute left-gutter-md pointer-events-none"
                    >
                      call
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      inputMode="tel"
                      className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant pl-10 pr-gutter-md py-gutter-sm text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Work email
                  </span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-[18px] text-light-outline dark:text-dark-outline absolute left-gutter-md pointer-events-none"
                    >
                      mail
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="avenger@marvelstudio"
                      inputMode="email"
                      className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant pl-10 pr-gutter-md py-gutter-sm text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Company / Startup &amp; City
                  </span>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g., Studio / Brand (Lucknow, Delhi NCR, Mumbai...)"
                    className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Estimated budget
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="font-headline text-body-md text-light-outline dark:text-dark-outline absolute left-gutter-md pointer-events-none select-none"
                  >
                    ₹
                  </span>
                  <input
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="25,000 – 1,00,000"
                    className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant pl-9 pr-gutter-md py-gutter-sm text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change tabular-nums"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Project goals &amp; timeline
                </span>
                <textarea
                  rows={3}
                  required
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  placeholder="Share your target launch date, key deliverables, or links to current products..."
                  className="w-full rounded bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-primary dark:focus:border-dark-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-xs">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 transition-[background-color,transform] duration-state-change ease-state-change"
                >
                  <span className="font-label text-label-lg">
                    {isSubmitting ? 'Sending Inquiry...' : 'Send Project Inquiry'}
                  </span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {isSubmitting ? 'hourglass_top' : 'arrow_outward'}
                  </span>
                </button>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  NDA available on request.
                </span>
              </div>

              {errorMessage && (
                <div
                  id="inquiry-error"
                  role="alert"
                  className="rounded border border-red-400/50 bg-red-500/10 text-light-on-surface dark:text-dark-on-surface px-gutter-md py-gutter-sm font-body text-body-md flex items-start gap-gutter-sm"
                >
                  <span className="material-symbols-outlined text-[20px] text-red-500 shrink-0 mt-0.5" aria-hidden="true">
                    error
                  </span>
                  <span>{errorMessage}</span>
                </div>
              )}

              {submittedSummary && (
                <div
                  id="inquiry-confirmation"
                  role="status"
                  className="rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container px-gutter-md py-gutter-sm font-body text-body-md flex items-start gap-gutter-sm"
                >
                  <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <span>
                    Thanks, {submittedSummary.name}. Your brief for{' '}
                    <strong>{submittedSummary.services.join(', ')}</strong> was logged — a Web
                    Cosmos partner will reply to <strong>{submittedSummary.email}</strong> within
                    24 hours.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
