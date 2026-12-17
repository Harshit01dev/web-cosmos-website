import React from 'react';
import { BRAND_ASSETS, CORE_VALUES, WHY_CHOOSE_US } from '../data/agencyData';

export const StudioSection: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-dark-surface dark:bg-dark-surface-container-lowest text-dark-on-surface border-b border-dark-outline-variant"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end mb-section-sm">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-dark-primary">THE STUDIO</span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-dark-on-surface text-balance">
              One senior collective. Zero agency bloat.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Based in Lucknow and collaborating seamlessly with startups and D2C brands Pan-India
              so you never have to stitch together four separate agencies.
            </p>
          </div>
        </div>

        <div className="mb-gutter-xl rounded-lg border border-dark-outline-variant bg-dark-surface-container p-gutter-sm">
          <div className="aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden rounded bg-dark-surface-container-high">
            <img
              src={BRAND_ASSETS.studioTeam}
              alt="Web Cosmos studio team collaborating around design and engineering work"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          {/* Our Core Values */}
          <div className="h-full bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <h3 className="font-headline text-headline-md text-dark-on-surface">
                Our Core Values
              </h3>
              <span className="material-symbols-outlined text-[22px] text-dark-primary" aria-hidden="true">
                verified
              </span>
            </div>
            <div className="flex flex-col gap-gutter-lg">
              {CORE_VALUES.map((item) => (
                <div key={item.title} className="flex items-start gap-gutter-md">
                  <span className="w-9 h-9 rounded bg-dark-secondary-container text-dark-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-title text-title-md text-dark-on-surface">
                      {item.title}
                    </h4>
                    <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="h-full bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-md border-b border-dark-outline-variant pb-gutter-md">
              <h3 className="font-headline text-headline-md text-dark-on-surface">
                Why Choose Us
              </h3>
              <span className="material-symbols-outlined text-[22px] text-dark-primary" aria-hidden="true">
                bolt
              </span>
            </div>
            <div className="flex flex-col gap-gutter-lg">
              {WHY_CHOOSE_US.map((item) => (
                <div key={item.title} className="flex items-start gap-gutter-md">
                  <span className="w-9 h-9 rounded bg-dark-surface-container-high text-dark-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <h4 className="font-title text-title-md text-dark-on-surface">
                      {item.title}
                    </h4>
                    <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
