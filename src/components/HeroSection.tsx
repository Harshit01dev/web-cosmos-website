import React, { useEffect, useState } from 'react';
import {
  BRAND_ASSETS,
  GMB_PROFILE,
  SHOWREEL_MEDIA,
  TRUST_PARTNERS,
} from '../data/agencyData';

const HERO_WORDS = ['Innovate', 'Resonate', 'Inspire', 'Connect'] as const;

interface HeroSectionProps {
  onExploreWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreWork }) => {
  const [playingLandscape, setPlayingLandscape] = useState(false);
  const [playingPortrait, setPlayingPortrait] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState<number>(HERO_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = HERO_WORDS[wordIndex];
    let delay = isDeleting ? 48 : 85;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = 1400;
    } else if (isDeleting && charIndex === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentWord.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex]);

  const typedWord = HERO_WORDS[wordIndex].slice(0, charIndex);

  return (
    <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin pt-gutter-xl pb-gutter-xl md:pt-section-lg md:pb-section-lg">
        <div className="flex flex-col gap-gutter-md md:gap-gutter-lg mb-gutter-xl md:mb-section-sm">
          <div className="animate-hero-in flex flex-wrap items-center justify-between gap-gutter-sm md:gap-gutter-md">
            <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
              FULL SERVICE DIGITAL AGENCY
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              5+ YEARS EXPERIENCE • 48+ LAUNCHES • {GMB_PROFILE.rating} GOOGLE RATING
            </span>
          </div>

          <h1 className="animate-hero-in font-display text-display-lg-mobile md:text-display-md lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance max-w-4xl">
            Shaping Digital Moments That{' '}
            <span className="sr-only">Innovate, Resonate, Inspire, and Connect</span>
            <span
              aria-hidden="true"
              className="block text-light-primary dark:text-dark-primary min-h-[1.15em]"
            >
              <span>{typedWord}</span>
              <span className="animate-caret inline-block w-[3px] h-[0.78em] ml-1 align-middle bg-light-primary dark:bg-dark-primary rounded-full" />
            </span>
          </h1>

          <div className="animate-hero-in-delay-1 grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-end">
            <p className="md:col-span-7 font-body text-body-md md:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              Connect, Create, Thrive. Web Cosmos unites branding, website and app development,
              digital marketing, and video editing for founders who refuse to blend in.
            </p>
            <div className="md:col-span-5 flex flex-wrap md:justify-end items-center gap-gutter-md">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 transition-[background-color,transform] duration-state-change ease-state-change"
              >
                <span className="font-label text-label-lg">Explore Selected Work</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_downward
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Adaptive Showreel: Landscape (16:9) on Desktop/Tablet, Portrait (9:16) on Mobile */}
        <div className="animate-hero-in-delay-2">
          {/* Landscape Showreel (md and up) */}
          <div className="hidden md:flex rounded-lg bg-dark-surface text-dark-on-surface p-gutter-md border border-dark-outline-variant flex-col justify-between">
            <div className="aspect-[16/9] w-full overflow-hidden rounded bg-dark-surface-container">
              {playingLandscape ? (
                <iframe
                  src={SHOWREEL_MEDIA.landscapeEmbedUrl}
                  title="Web Cosmos landscape showreel"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayingLandscape(true)}
                  aria-label="Preview Showreel"
                  className="group relative w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
                >
                  <img
                    src={BRAND_ASSETS.showreelLandscape}
                    alt="Web Cosmos landscape showreel featuring web and brand design"
                    className="w-full h-full object-cover transition-transform duration-panel-expand ease-panel-expand group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-gutter-md right-gutter-md inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface/90 border border-dark-outline-variant text-dark-on-surface font-label text-label-md group-hover:border-dark-primary group-hover:text-dark-primary transition-colors duration-state-change">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      play_circle
                    </span>
                    <span>Preview Showreel</span>
                  </span>
                </button>
              )}
            </div>
            <div className="pt-gutter-md px-gutter-xs flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <span className="font-mono text-mono-md text-dark-primary">
                  AGENCY SHOWREEL • 16:9
                </span>
                <span className="font-body text-body-sm text-dark-on-surface-variant">
                  Branding, Web Engineering &amp; Motion
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPlayingLandscape(true)}
                className="animate-float-slow inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-md hover:opacity-90 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  play_circle
                </span>
                <span>3.2x Avg. Conversion Lift</span>
              </button>
            </div>
          </div>

          {/* Portrait Showreel (mobile) */}
          <div className="flex md:hidden rounded-lg bg-dark-surface text-dark-on-surface p-gutter-sm border border-dark-outline-variant flex-col justify-between">
            {playingPortrait ? (
              <div className="aspect-[9/16] w-full max-w-[380px] mx-auto overflow-hidden rounded bg-dark-surface-container">
                <iframe
                  src={SHOWREEL_MEDIA.portraitEmbedUrl}
                  title="Web Cosmos portrait showreel"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPlayingPortrait(true)}
                aria-label="Preview Showreel"
                className="group relative aspect-[3/4] w-full overflow-hidden rounded bg-dark-surface-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
              >
                <img
                  src={BRAND_ASSETS.showreelPortrait}
                  alt="Web Cosmos portrait showreel featuring mobile apps and vertical video reels"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-gutter-sm right-gutter-sm inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-dark-surface/90 border border-dark-outline-variant text-dark-on-surface font-label text-label-md group-hover:border-dark-primary group-hover:text-dark-primary transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    play_circle
                  </span>
                  <span>Preview Showreel</span>
                </span>
              </button>
            )}
            <div className="pt-gutter-sm px-gutter-xs flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-label-md text-dark-primary">
                PORTRAIT REEL • 9:16
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant">
                Mobile &amp; Social Video
              </span>
            </div>
          </div>
        </div>

        {/* Client Trust Strip */}
        <div className="mt-gutter-xl pt-gutter-xl border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <span className="font-mono text-mono-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            PARTNERING WITH TEAMS AT
          </span>
          <div className="flex flex-wrap items-center gap-x-gutter-xl gap-y-gutter-md text-light-on-surface dark:text-dark-on-surface">
            {TRUST_PARTNERS.map((partner) => (
              <span key={partner} className="font-headline text-title-lg tracking-tight">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
