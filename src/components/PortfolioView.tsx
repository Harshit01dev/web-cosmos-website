import React, { useState } from 'react';
import {
  PORTFOLIO_FILTERS,
  PROJECTS,
  type DisciplineId,
  type ProjectCaseStudy,
} from '../data/agencyData';

export interface PortfolioViewProps {
  projects?: ProjectCaseStudy[];
  onSelectProject: (project: ProjectCaseStudy) => void;
  onStartProject: () => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  projects = PROJECTS,
  onSelectProject,
  onStartProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | DisciplineId>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.discipline === activeFilter);

  return (
    <>
      {/* Portfolio Hero + Category Filters */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              COMPANY PORTFOLIO • 48+ LAUNCHES
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              5+ YEARS • 4 CORE DISCIPLINES
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance max-w-4xl">
            Work built to connect, create &amp; thrive.
          </h1>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
            Explore selected client transformations across branding, website and app engineering,
            digital marketing, and video production.
          </p>

          {/* Filter Chips */}
          <div
            className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs"
            id="portfolio-filters"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full border font-label text-label-md transition-colors duration-state-change ${
                    active
                      ? 'border-light-primary dark:border-dark-primary bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                      : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section
        id="portfolio-grid"
        className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg md:gap-gutter-xl items-stretch">
            {visibleProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group flex flex-col gap-gutter-md rounded-lg p-gutter-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-md bg-dark-surface-container">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-panel-expand ease-panel-expand group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-gutter-md w-full">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-md text-light-primary dark:text-dark-primary tabular-nums">
                      {project.eyebrow}
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change">
                      {project.title}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {project.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface group-hover:bg-light-primary dark:group-hover:bg-dark-primary group-hover:text-light-on-primary dark:group-hover:text-dark-on-primary transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio CTA */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low transition-colors duration-state-change">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              HAVE A BRIEF IN MIND?
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface">
              Let&apos;s build your next launch.
            </h2>
          </div>
          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-state-change font-label text-label-lg self-start md:self-auto"
          >
            <span>Start a Project</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_outward
            </span>
          </button>
        </div>
      </section>
    </>
  );
};
