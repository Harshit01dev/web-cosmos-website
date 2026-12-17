import React, { useMemo, useState } from 'react';
import {
  ARCHIVE_TOPIC_CHIPS,
  BLOG_ARTICLES,
  getBlogCategories,
  type BlogArticle,
  type BlogCategoryId,
  type BlogTopicId,
} from '../data/blogData';
import { AdBanner } from './AdBanner';

type SortMode = 'latest' | 'most-read' | 'quick';

export interface BlogArchiveViewProps {
  articles?: BlogArticle[];
  activeCategory: BlogCategoryId;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onChangeCategory: (category: BlogCategoryId) => void;
  onNavigateHome: () => void;
  onNavigateBlogHome: () => void;
  onOpenArticle: (slug: string) => void;
  onBookStrategyCall: () => void;
}

const PAGE_SIZE = 6;

export const BlogArchiveView: React.FC<BlogArchiveViewProps> = ({
  articles = BLOG_ARTICLES,
  activeCategory,
  searchQuery,
  onSearchChange,
  onChangeCategory,
  onNavigateHome,
  onNavigateBlogHome,
  onOpenArticle,
  onBookStrategyCall,
}) => {
  const [activeTopic, setActiveTopic] = useState<BlogTopicId>('all');
  const [sortMode, setSortMode] = useState<SortMode>('latest');
  const [currentPage, setCurrentPage] = useState(1);

  const categories = useMemo(() => getBlogCategories(articles), [articles]);
  const categoryMeta =
    categories.find((c) => c.id === activeCategory) ?? categories[1];

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = articles.filter((article) => {
      const catMatch =
        activeCategory === 'all' || article.category === activeCategory;
      const topicMatch =
        activeTopic === 'all' || article.topic === activeTopic;
      const quickMatch = sortMode !== 'quick' || article.readMinutes < 5;
      const textMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.topicLabel.toLowerCase().includes(q) ||
        article.categoryLabel.toLowerCase().includes(q) ||
        article.author.name.toLowerCase().includes(q);
      return catMatch && topicMatch && quickMatch && textMatch;
    });

    const sorted = [...list];
    if (sortMode === 'most-read') {
      sorted.sort((a, b) => b.reads - a.reads);
    } else {
      sorted.sort((a, b) => a.order - b.order);
    }
    return sorted;
  }, [articles, activeCategory, activeTopic, sortMode, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pageItems = filteredAndSorted.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const handleTopicChange = (topic: BlogTopicId) => {
    setActiveTopic(topic);
    setCurrentPage(1);
  };

  const handleCategorySwitch = (cat: BlogCategoryId) => {
    setActiveTopic('all');
    setCurrentPage(1);
    onChangeCategory(cat);
  };

  const firstFour = pageItems.slice(0, 4);
  const remaining = pageItems.slice(4);

  const renderRowCard = (article: (typeof BLOG_ARTICLES)[number]) => (
    <a
      key={article.id}
      href={`/blog/${article.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onOpenArticle(article.slug);
      }}
      className="archive-card rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col sm:flex-row gap-gutter-lg hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
    >
      <div className="sm:w-60 shrink-0 aspect-video sm:aspect-[4/3] overflow-hidden rounded bg-light-surface-container dark:bg-dark-surface-container-high">
        <img
          src={article.coverImage}
          alt={article.coverAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-col justify-between gap-gutter-sm flex-1 min-w-0">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
            {article.topicLabel}
          </span>
          <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            {article.title}
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty line-clamp-2">
            {article.excerpt}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          <span>{article.author.name}</span>
          <span aria-hidden="true">•</span>
          <span>{article.readMinutes} min read</span>
          <span aria-hidden="true">•</span>
          <span>{article.date}</span>
        </div>
      </div>
    </a>
  );

  return (
    <>
      {/* Compact Category Archive Header Banner */}
      <section className="bg-light-surface-container-low dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col gap-gutter-lg">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              Home
            </a>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigateBlogHome();
              }}
              className="hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              Blog
            </a>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-light-on-surface dark:text-dark-on-surface" aria-current="page">
              {categoryMeta.label}
            </span>
          </nav>

          {/* Category Title + Count + 1-Line Description */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h1 className="font-display text-display-md-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  {categoryMeta.label}
                </h1>
                <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-label-md tabular-nums">
                  {categoryMeta.count} Articles
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {categoryMeta.description}
              </p>
            </div>
          </div>

          {/* Embedded Search Bar + Instant Filter Tags */}
          <div className="flex flex-col gap-gutter-md">
            <div className="relative max-w-2xl">
              <span
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                id="archive-search-input"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setCurrentPage(1);
                }}
                aria-label={`Search within ${categoryMeta.label}`}
                placeholder="Search articles by keyword (e.g. attribution, Next.js SEO, ROAS, landing pages)..."
                className="w-full rounded-full bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant pl-11 pr-gutter-lg py-gutter-sm min-h-11 text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              />
            </div>

            {/* Instant Filter Tags */}
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Instant topic filters"
            >
              <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mr-gutter-xs">
                TOPICS:
              </span>
              {ARCHIVE_TOPIC_CHIPS.map((topic) => {
                const active = activeTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleTopicChange(topic.id)}
                    className={`px-gutter-md min-h-9 rounded-full border font-label text-label-md transition-colors duration-state-change ${
                      active
                        ? 'border-light-primary dark:border-dark-primary bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                        : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Content Area */}
      <section className="py-section-sm bg-light-surface dark:bg-dark-surface transition-colors duration-state-change">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] gap-gutter-xl items-start">
          {/* LEFT COLUMN: Sort Bar + Vertical Feed + Zero-CLS Ad + Pagination */}
          <div className="min-w-0 flex flex-col gap-gutter-lg">
            {/* Results Count & Sort Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
              <span
                id="results-summary"
                className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums"
              >
                Showing {pageItems.length} of {filteredAndSorted.length} matching articles in{' '}
                {categoryMeta.label}
              </span>

              <div className="flex items-center gap-gutter-sm">
                <label
                  htmlFor="sort-select"
                  className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap"
                >
                  SORT BY
                </label>
                <select
                  id="sort-select"
                  value={sortMode}
                  onChange={(e) => {
                    setSortMode(e.target.value as SortMode);
                    setCurrentPage(1);
                  }}
                  className="bg-none rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-xs min-h-10 text-body-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  <option value="latest">Latest</option>
                  <option value="most-read">Most Read</option>
                  <option value="quick">Quick Reads Under 5 Min</option>
                </select>
              </div>
            </div>

            {pageItems.length === 0 ? (
              <div className="rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex flex-col items-start gap-gutter-md">
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  No articles match those filters in {categoryMeta.label}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTopic('all');
                    setSortMode('latest');
                    onSearchChange('');
                    onChangeCategory('all');
                  }}
                  className="px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
                >
                  View All Insights
                </button>
              </div>
            ) : (
              <div id="archive-feed" className="flex flex-col gap-gutter-md">
                {firstFour.map(renderRowCard)}

                <AdBanner
                  format="in-article"
                  slot={import.meta.env.VITE_ADSENSE_SLOT_FEED}
                />

                {remaining.map(renderRowCard)}
              </div>
            )}

            {/* Numbered Pagination Controls */}
            <nav
              aria-label="Pagination"
              className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md"
            >
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md min-h-10 rounded-full border font-label text-label-md transition-colors duration-state-change ${
                  safePage <= 1
                    ? 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-not-allowed'
                    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>Previous</span>
              </button>

              <div className="flex items-center gap-gutter-xs">
                {Array.from({ length: totalPages }).map((_, i) => {
                  const pageNum = i + 1;
                  const active = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-full font-mono text-label-md tabular-nums transition-colors duration-state-change ${
                        active
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                          : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md min-h-10 rounded-full border font-label text-label-md transition-colors duration-state-change ${
                  safePage >= totalPages
                    ? 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-not-allowed'
                    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary'
                }`}
              >
                <span>Next</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </nav>
          </div>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            {/* 1. Popular Categories List with Post Counts */}
            <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                  POPULAR CATEGORIES
                </span>
                <span
                  className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                  aria-hidden="true"
                >
                  folder_open
                </span>
              </div>

              <ul className="flex flex-col gap-gutter-xs">
                {categories.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <li key={cat.id}>
                      <a
                        href={`/blog/category/${cat.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleCategorySwitch(cat.id);
                        }}
                        className={`w-full px-gutter-sm py-gutter-sm rounded flex items-center justify-between gap-gutter-sm text-left transition-colors duration-state-change ${
                          active
                            ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-md'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high hover:text-light-primary dark:hover:text-dark-primary font-body text-body-sm'
                        }`}
                      >
                        <span>{cat.label}</span>
                        <span className="font-mono tabular-nums">{cat.count}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 2. Zero-CLS Sidebar AdSense Unit */}
            <AdBanner
              format="sidebar"
              slot={import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR}
            />

            {/* 3. Book a 15-Min Strategy Call CTA Card */}
            <div
              id="strategy-call"
              className="scroll-mt-28 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                  GROWTH CONSULTATION
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  Book a 15-Min Strategy Call
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Get a focused audit of your SEO architecture, paid funnel, and attribution setup
                  from our senior team.
                </p>
              </div>
              <a
                href="/?source=blog#inquiry"
                onClick={(e) => {
                  e.preventDefault();
                  onBookStrategyCall();
                }}
                className="inline-flex items-center justify-center gap-gutter-xs w-full min-h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span>Book Strategy Call</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calendar_today
                </span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};
