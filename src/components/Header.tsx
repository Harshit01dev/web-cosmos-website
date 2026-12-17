import React, { useRef, useState } from 'react';
import { BRAND_ASSETS } from '../data/agencyData';
import type { ActivePage } from '../lib/routeSeo';

export type { ActivePage };

interface HeaderProps {
  activePage: ActivePage;
  isDark: boolean;
  readingProgress?: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  onToggleTheme: () => void;
  onNavigateHomeSection: (sectionId?: string) => void;
  onNavigateServices?: () => void;
  onNavigatePortfolio: () => void;
  onNavigateBlog: () => void;
  onNavigateBlogArchive: () => void;
  onNavigatePath: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  isDark,
  readingProgress = 24,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onToggleTheme,
  onNavigateHomeSection,
  onNavigateServices,
  onNavigatePortfolio,
  onNavigateBlog,
  onNavigateBlogArchive,
  onNavigatePath,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const isBlogPage =
    activePage === 'blog' ||
    activePage === 'blog-category' ||
    activePage === 'blog-post';

  const handleHomeNav = (sectionId?: string) => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigateHomeSection(sectionId);
  };

  const handlePortfolioNav = () => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigatePortfolio();
  };

  const handleServicesNav = () => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    if (onNavigateServices) {
      onNavigateServices();
    } else {
      onNavigatePath('/services');
    }
  };

  const handleBlogNav = () => {
    setMobileMenuOpen(false);
    onNavigateBlog();
  };

  const handleBlogArchiveNav = () => {
    setMobileMenuOpen(false);
    onNavigateBlogArchive();
  };

  const handlePathNav = (path: string) => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    onNavigatePath(path);
  };

  const toggleSearchDrawer = () => {
    if (activePage === 'blog-category') {
      const archiveInput = document.getElementById('archive-search-input');
      if (archiveInput) {
        archiveInput.focus();
        archiveInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    const next = !searchOpen;
    setSearchOpen(next);
    if (next) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
      {activePage === 'blog-post' && (
        <div
          className="w-full h-1 bg-light-surface-container dark:bg-dark-surface-container"
          role="progressbar"
          aria-label="Article reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={readingProgress}
        >
          <div
            id="reading-progress"
            className="h-1 bg-light-primary dark:bg-dark-primary transition-all duration-state-change"
            style={{ width: `${readingProgress}%` }}
          />
        </div>
      )}

      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin h-16 md:h-20 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        {/* Brand Emblem + Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleHomeNav('top');
          }}
          className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded"
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="Web Cosmos logo"
            decoding="async"
            className="w-9 h-9 md:w-10 md:h-10 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-headline text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface leading-none whitespace-nowrap">
              Web Cosmos
            </span>
            <span className="hidden sm:block font-mono text-label-md text-light-primary dark:text-dark-primary whitespace-nowrap">
              Connect, Create, Thrive
            </span>
          </div>
        </a>

        {/* Desktop & Tablet Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-md lg:gap-gutter-xl"
        >
          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              if (activePage === 'portfolio') {
                const el = document.getElementById('portfolio-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                handlePortfolioNav();
              }
            }}
            className={`font-label text-label-lg transition-colors duration-state-change ${
              activePage === 'portfolio'
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            Work
          </a>
          <a
            href="/services"
            aria-current={activePage === 'services' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleServicesNav();
            }}
            className={`font-label text-label-lg transition-colors duration-state-change ${
              activePage === 'services'
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            Services
          </a>
          <a
            href={activePage === 'home' ? '#about' : '/about'}
            onClick={(e) => {
              e.preventDefault();
              if (activePage === 'home') {
                handleHomeNav('about');
              } else {
                handlePathNav('/about');
              }
            }}
            className={`font-label text-label-lg transition-colors duration-state-change ${
              activePage === 'about'
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            Studio
          </a>
          <a
            href="/#reviews"
            onClick={(e) => {
              e.preventDefault();
              handleHomeNav('reviews');
            }}
            className="hidden lg:inline-block font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            Reviews
          </a>
          <a
            href="/blog"
            aria-current={isBlogPage ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleBlogNav();
            }}
            className={`font-label text-label-lg transition-colors duration-state-change ${
              isBlogPage
                ? 'text-light-primary dark:text-dark-primary border-b-2 border-light-primary dark:border-dark-primary py-gutter-xs'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            Blog
          </a>
          <a
            href={activePage === 'home' ? '#inquiry' : '/contact'}
            onClick={(e) => {
              e.preventDefault();
              if (activePage === 'home') {
                handleHomeNav('inquiry');
              } else {
                handlePathNav('/contact');
              }
            }}
            className={`hidden lg:inline-block font-label text-label-lg transition-colors duration-state-change ${
              activePage === 'contact'
                ? 'text-light-primary dark:text-dark-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
          {!isBlogPage && (
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                handleBlogNav();
              }}
              className="md:hidden inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary"
            >
              <span>Blog</span>
            </a>
          )}

          {isBlogPage && (
            <button
              type="button"
              id="search-toggle"
              onClick={toggleSearchDrawer}
              aria-label="Search blog articles"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
                search
              </span>
            </button>
          )}

          <button
            type="button"
            id="theme-toggle"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
            className="inline-flex items-center justify-center w-10 h-10 md:w-11 md:h-11 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <a
            href="/#inquiry"
            onClick={(e) => {
              e.preventDefault();
              handleHomeNav('inquiry');
            }}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm min-h-10 md:min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 transition-[background-color,transform] duration-state-change ease-state-change whitespace-nowrap"
          >
            <span className="font-label text-label-md md:text-label-lg whitespace-nowrap">
              <span className="md:hidden">Inquire</span>
              <span className="hidden md:inline">Start a Project</span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Header Blog Search Drawer */}
      {isBlogPage && searchOpen && (
        <div
          id="search-drawer"
          className="border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit();
            }}
            className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-md flex items-center gap-gutter-md"
          >
            <span
              className="material-symbols-outlined text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
              aria-hidden="true"
            >
              search
            </span>
            <input
              ref={searchInputRef}
              type="search"
              id="blog-search-input"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search articles by topic, SEO, Next.js, branding..."
              className="w-full bg-transparent border-0 focus:outline-none focus:ring-0 text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant"
            />
            <button
              type="submit"
              className="shrink-0 px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-md py-gutter-md flex flex-col gap-gutter-xs"
        >
          <a
            href="/portfolio"
            onClick={(e) => {
              e.preventDefault();
              handlePortfolioNav();
            }}
            className="w-full text-left py-gutter-sm px-gutter-sm rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-lg text-light-on-surface dark:text-dark-on-surface flex items-center justify-between"
          >
            <span>Portfolio (All 6 Projects)</span>
            <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary" aria-hidden="true">
              arrow_outward
            </span>
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              handleBlogNav();
            }}
            className="w-full text-left py-gutter-sm px-gutter-sm rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-lg text-light-on-surface dark:text-dark-on-surface flex items-center justify-between"
          >
            <span>Editorial Blog</span>
            <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary" aria-hidden="true">
              article
            </span>
          </a>
          <a
            href="/blog/category/marketing"
            onClick={(e) => {
              e.preventDefault();
              handleBlogArchiveNav();
            }}
            className="w-full text-left py-gutter-sm px-gutter-sm rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            Blog Category Archive
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handlePathNav('/about');
            }}
            className="w-full text-left py-gutter-sm px-gutter-sm rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            About Studio
          </a>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault();
              handleServicesNav();
            }}
            className="w-full text-left py-gutter-sm px-gutter-sm rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            Services (Pan-India)
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handlePathNav('/contact');
            }}
            className="w-full text-left py-gutter-sm px-gutter-sm rounded hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container font-label text-label-lg text-light-primary dark:text-dark-primary"
          >
            Contact / Start a Project
          </a>
        </nav>
      )}
    </header>
  );
};
