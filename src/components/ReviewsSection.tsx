import React, { useState } from 'react';
import { GMB_PROFILE, REVIEWS } from '../data/agencyData';

interface ReviewAvatarProps {
  author: string;
  src?: string;
}

const ReviewAvatar: React.FC<ReviewAvatarProps> = ({ author, src }) => {
  const [failed, setFailed] = useState(false);
  const initial = author.trim().charAt(0).toUpperCase() || 'W';

  if (!src || failed) {
    return (
      <span
        aria-hidden="true"
        className="w-10 h-10 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center font-headline text-title-md shrink-0"
      >
        {initial}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={`${author} Google review profile`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-10 h-10 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
    />
  );
};

export const ReviewsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? REVIEWS : REVIEWS.slice(0, 3);

  return (
    <section
      id="reviews"
      className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-section-sm">
          <div className="flex flex-col gap-gutter-xs max-w-prose">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              GOOGLE BUSINESS REVIEWS
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              Rated {GMB_PROFILE.rating}/5 by clients on Google.
            </h2>
          </div>

          <a
            href={GMB_PROFILE.shareUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Web Cosmos on Google Business Profile"
            className="group bg-light-surface dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary rounded-md px-gutter-lg py-gutter-md flex items-center gap-gutter-md self-start md:self-auto transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span className="w-9 h-9 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center font-headline text-title-lg text-light-primary dark:text-dark-primary shrink-0">
              G
            </span>
            <div className="flex flex-col">
              <div className="flex items-center gap-gutter-xs">
                <span className="font-display text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {GMB_PROFILE.rating}
                </span>
                <div
                  className="flex items-center text-light-tertiary dark:text-dark-tertiary"
                  aria-label={`${GMB_PROFILE.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined material-symbols-filled text-[18px]"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant group-hover:text-light-primary dark:group-hover:text-dark-primary tabular-nums transition-colors duration-state-change">
                Based on {GMB_PROFILE.reviewCount} verified Google reviews
              </span>
            </div>
            <span
              className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change"
              aria-hidden="true"
            >
              arrow_outward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="h-full bg-light-surface dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md hover:-translate-y-0.5 transition-transform duration-state-change"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div
                    className="flex items-center text-light-tertiary dark:text-dark-tertiary"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined material-symbols-filled text-[18px]"
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {review.date}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <footer className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <ReviewAvatar author={review.author} src={review.avatar} />
                  <div className="flex flex-col">
                    <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface leading-tight">
                      {review.author}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {review.badge}
                    </span>
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary"
                  title="Verified Google Review"
                  aria-hidden="true"
                >
                  verified
                </span>
              </footer>
            </article>
          ))}
        </div>

        {REVIEWS.length > 3 && (
          <div className="mt-gutter-xl flex flex-wrap items-center justify-between gap-gutter-md">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              <span>
                {showAll
                  ? 'Show featured reviews'
                  : `Show all ${REVIEWS.length} Google reviews`}
              </span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {showAll ? 'expand_less' : 'expand_more'}
              </span>
            </button>

            <a
              href={GMB_PROFILE.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
            >
              <span>Read all on Google Maps</span>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
