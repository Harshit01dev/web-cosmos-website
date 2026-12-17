import React from 'react';
import { PROJECTS, type ProjectCaseStudy } from '../data/agencyData';

interface WorkSectionProps {
  projects?: ProjectCaseStudy[];
  onSelectProject: (project: ProjectCaseStudy) => void;
  onViewAllPortfolio: () => void;
  onStartSimilarProject: () => void;
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  projects = PROJECTS,
  onSelectProject,
  onViewAllPortfolio,
  onStartSimilarProject,
}) => {
  const featuredList = projects.filter((p) => p.featuredOnHome).slice(0, 4);
  const leftProjects = featuredList.filter((_, idx) => idx % 2 === 0);
  const rightProjects = featuredList.filter((_, idx) => idx % 2 === 1);

  const renderCard = (project: ProjectCaseStudy) => (
    <button
      key={project.id}
      type="button"
      onClick={() => onSelectProject(project)}
      className="group flex flex-col gap-gutter-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded-md"
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-panel-expand ease-panel-expand group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-start justify-between gap-gutter-md pt-gutter-xs w-full">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
            {project.eyebrow}
          </span>
          <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change">
            {project.title}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {project.summary}
          </p>
        </div>
        <span className="w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant group-hover:border-light-primary dark:group-hover:border-dark-primary group-hover:bg-light-primary dark:group-hover:bg-dark-primary group-hover:text-light-on-primary dark:group-hover:text-dark-on-primary flex items-center justify-center shrink-0 transition-colors duration-state-change">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_outward
          </span>
        </span>
      </div>
    </button>
  );

  return (
    <section
      id="work"
      className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-section-sm">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              OUR WORK
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              Selected launches &amp; brand transformations.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md self-start md:self-auto">
            <button
              type="button"
              onClick={onViewAllPortfolio}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              <span>All Portfolio ({projects.length})</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                grid_view
              </span>
            </button>
            <button
              type="button"
              onClick={onStartSimilarProject}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
            >
              <span>Start a Similar Project</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_outward
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-section-sm items-start">
          <div className="flex flex-col gap-section-sm">
            {leftProjects.map(renderCard)}
          </div>
          <div className="flex flex-col gap-section-sm md:mt-16">
            {rightProjects.map(renderCard)}
          </div>
        </div>
      </div>
    </section>
  );
};
