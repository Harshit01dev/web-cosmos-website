import React, { useEffect } from 'react';
import type { ProjectCaseStudy, ServiceChipName } from '../data/agencyData';

export interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onStartSimilar: (serviceChip: ServiceChipName) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onStartSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface-container-lowest/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
              {project.eyebrow}
            </span>
            <h2
              id="case-study-modal-title"
              className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface flex items-center justify-center hover:border-light-primary dark:hover:border-dark-primary text-light-on-surface dark:text-dark-on-surface shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-dark-surface-container">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface p-gutter-md flex flex-col gap-gutter-xs"
            >
              <span className="font-display text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                {metric.value}
              </span>
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
              THE CHALLENGE
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.challenge}
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
              EXECUTION &amp; OUTCOME
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.outcome}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            SHIPPED IN {project.timeline.toUpperCase()}
          </span>
          <div className="flex flex-wrap gap-gutter-sm">
            {project.deliverables.map((d) => (
              <span
                key={d}
                className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                {d}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Client: {project.client}
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
              >
                <span>Visit Live Project</span>
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={() => onStartSimilar(project.serviceChip)}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container transition-colors duration-state-change font-label text-label-lg"
          >
            <span>Start a Similar Project</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_outward
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
