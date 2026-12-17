import React, { useState } from 'react';
import { AGENCY_FAQS } from '../data/agencyData';

export interface FaqSectionProps {
  onNavigateContact?: () => void;
  surfaceVariant?: 'low' | 'base';
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  onNavigateContact,
  surfaceVariant = 'low',
}) => {
  const [openIds, setOpenIds] = useState<string[]>([
    AGENCY_FAQS[0]?.id ?? 'lucknow-pan-india',
    AGENCY_FAQS[1]?.id ?? 'full-service-scope',
  ]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === AGENCY_FAQS.length;

  const sectionBg =
    surfaceVariant === 'base'
      ? 'bg-light-surface dark:bg-dark-surface'
      : 'bg-light-surface-container-low dark:bg-dark-surface-container-low';

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={`${sectionBg} border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change`}
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end mb-section-sm">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              ANSWERS &amp; SCOPE CLARITY
            </span>
            <h2
              id="faq-heading"
              className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance"
            >
              Frequently asked questions across Lucknow &amp; Pan-India teams.
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={() =>
                setOpenIds(allExpanded ? [] : AGENCY_FAQS.map((f) => f.id))
              }
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary font-label text-label-md text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change"
            >
              <span>{allExpanded ? 'Collapse All' : 'Expand All Answers'}</span>
            </button>
            {onNavigateContact && (
              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
              >
                <span>Ask Your Question</span>
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  arrow_outward
                </span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-start">
          {AGENCY_FAQS.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <article
                key={faq.id}
                className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-gutter-lg flex items-start justify-between gap-gutter-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-md"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                      {faq.topic}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                      {faq.question}
                    </h3>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[22px] shrink-0 mt-1 transition-transform duration-panel-expand ease-panel-expand ${
                      isOpen
                        ? 'rotate-180 text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>

                {/* Keep full AEO answer in static SSR HTML even when collapsed */}
                <div
                  id={`faq-answer-${faq.id}`}
                  className={
                    isOpen
                      ? 'px-gutter-lg pb-gutter-lg pt-0 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60'
                      : 'hidden'
                  }
                >
                  <p className="pt-gutter-md font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {faq.answer}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
