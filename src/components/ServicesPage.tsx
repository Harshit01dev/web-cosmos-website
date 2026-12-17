import React from 'react';
import {
  GMB_PROFILE,
  PAN_INDIA_HUBS,
  SERVICE_PILLARS_DETAIL,
  type ServiceChipName,
} from '../data/agencyData';
import { FaqSection } from './FaqSection';

export interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onRequestService: (serviceChip: ServiceChipName) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onRequestService,
}) => {
  return (
    <>
      {/* Services Hero */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-lg">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              Home
            </a>
            <span
              className="material-symbols-outlined text-[16px]"
              aria-hidden="true"
            >
              chevron_right
            </span>
            <span className="text-light-on-surface dark:text-dark-on-surface font-medium">
              Services
            </span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              LUCKNOW DIGITAL STUDIO • SERVING PAN-INDIA
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              5+ YEARS • 48+ LAUNCHES • {GMB_PROFILE.rating}★ GOOGLE RATING
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance max-w-4xl">
            Websites, mobile apps, branding, packaging, ads, SEO &amp; video under
            one Pan-India roof.
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-3xl text-pretty">
            Headquartered in Vrindavan Colony, Lucknow (Uttar Pradesh), Web
            Cosmos partners with ambitious founders, D2C brands, and growing
            enterprises across India for end-to-end digital execution—eliminating
            vendor handoff delays between design, engineering, growth, and video.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-state-change font-label text-label-lg"
            >
              <span>Request a Pan-India Proposal</span>
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                arrow_outward
              </span>
            </a>
            <a
              href="/portfolio"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/portfolio');
              }}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change font-label text-label-lg"
            >
              <span>View Shipped Case Studies</span>
            </a>
          </div>
        </div>
      </section>

      {/* Four Integrated Pan-India Service Pillars */}
      <section className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              CAPABILITY MATRIX
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              Everything required to launch, brand, rank, and scale.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            {SERVICE_PILLARS_DETAIL.map((pillar) => (
              <article
                key={pillar.id}
                id={`service-${pillar.id}`}
                className="h-full rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                      {pillar.shortTag}
                    </span>
                    <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {pillar.typicalSprint}
                    </span>
                  </div>

                  <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {pillar.name}
                  </h3>

                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {pillar.summaryAnswer}
                  </p>

                  <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                    {pillar.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <strong className="text-light-on-surface dark:text-dark-on-surface">
                      Ideal for:
                    </strong>{' '}
                    {pillar.idealFor}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRequestService(pillar.chipName)}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline shrink-0"
                  >
                    <span>Book This Scope</span>
                    <span
                      className="material-symbols-outlined text-[18px]"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lucknow HQ + Pan-India Footprint */}
      <section className="bg-dark-surface dark:bg-dark-surface-container-lowest text-dark-on-surface border-b border-dark-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-md text-dark-primary">
              GEOGRAPHIC COVERAGE
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">
              Rooted in Lucknow. Shipping Pan-India.
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Meet us in person in Vrindavan Colony, Lucknow, or collaborate via
              structured async Slack channels, Loom walkthroughs, and weekly
              sprint reviews from anywhere in India.
            </p>
            <p className="font-mono text-body-sm text-dark-on-surface-variant pt-gutter-xs">
              HQ: {GMB_PROFILE.address}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-wrap gap-gutter-sm">
            {PAN_INDIA_HUBS.map((city) => (
              <span
                key={city}
                className="px-gutter-md py-gutter-sm rounded-md bg-dark-surface-container border border-dark-outline-variant font-label text-label-lg text-dark-on-surface"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        surfaceVariant="low"
        onNavigateContact={() => onNavigate('/contact')}
      />
    </>
  );
};
