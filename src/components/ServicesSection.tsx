import React, { useState } from 'react';
import { SERVICES, type DisciplineId, type ServiceChipName } from '../data/agencyData';

interface ServicesSectionProps {
  onIncludeInInquiry: (chip: ServiceChipName) => void;
  onExploreAllServices?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onIncludeInInquiry,
  onExploreAllServices,
}) => {
  const [openId, setOpenId] = useState<DisciplineId | null>(null);

  return (
    <section
      id="services"
      className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-section-sm">
          <div className="lg:col-span-5 flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              OUR EXPERTISE
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              Four disciplines, built to work together.
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm items-start">
            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              Built in Lucknow for ambitious brands Pan-India—uniting website &amp; mobile app
              development, UI/UX, landing pages, e-commerce, branding, packaging &amp; merch
              design, Meta/Google Ads, SEO/GEO/SMM, and video editing.
            </p>
            {onExploreAllServices && (
              <a
                href="/services"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreAllServices();
                }}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
              >
                <span>View Full Pan-India Service Breakdown</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            )}
          </div>
        </div>

        <div
          className="border-t border-light-outline-variant dark:border-dark-outline-variant"
          id="service-accordion"
        >
          {SERVICES.map((service) => {
            const isOpen = openId === service.id;
            return (
              <div
                key={service.id}
                className="border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : service.id)}
                  className="w-full py-gutter-xl flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container px-gutter-sm md:px-gutter-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  <div className="flex items-center gap-gutter-md md:gap-gutter-lg">
                    <span
                      className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-state-change ${
                        isOpen
                          ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                          : 'bg-light-surface-container dark:bg-dark-surface-container text-light-primary dark:text-dark-primary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        {service.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                        {service.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[28px] transition-transform duration-panel-expand ease-panel-expand shrink-0 ${
                      isOpen
                        ? 'rotate-180 text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>

                {isOpen && (
                  <div className="px-gutter-sm md:px-gutter-md pb-gutter-xl pt-gutter-xs">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
                      <div className="md:col-span-8 flex flex-wrap gap-gutter-sm">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <div className="md:col-span-4 flex md:justify-end">
                        <button
                          type="button"
                          onClick={() => onIncludeInInquiry(service.chipName)}
                          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
                        >
                          <span>Include in Inquiry</span>
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
