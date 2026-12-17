import React, { useMemo, useState } from 'react';
import {
  BLOG_ARTICLES,
  getBlogCategories,
  type BlogArticle,
  type BlogCategoryId,
} from '../data/blogData';
import { AdBanner } from './AdBanner';

export interface BlogHomeViewProps {
  articles?: BlogArticle[];
  searchQuery: string;
  onClearSearch: () => void;
  onOpenArticle: (slug: string) => void;
  onOpenArchive: (category?: BlogCategoryId) => void;
}

export const BlogHomeView: React.FC<BlogHomeViewProps> = ({
  articles = BLOG_ARTICLES,
  searchQuery,
  onClearSearch,
  onOpenArticle,
  onOpenArchive,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategoryId>('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const categories = useMemo(() => getBlogCategories(articles), [articles]);
  const featuredArticle =
    articles.find((a) => a.featured) ?? articles[0];
  const trendingArticles = articles.filter((a) => a.trending).slice(0, 3);

  const gridCandidates = articles.filter((a) => a.id !== featuredArticle?.id);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredArticles = gridCandidates.filter((article) => {
    const categoryMatch =
      selectedCategory === 'all' || article.category === selectedCategory;
    const queryMatch =
      !normalizedQuery ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      article.topicLabel.toLowerCase().includes(normalizedQuery) ||
      article.author.name.toLowerCase().includes(normalizedQuery);
    return categoryMatch && queryMatch;
  });

  const firstRow = filteredArticles.slice(0, 3);
  const restRows = filteredArticles.slice(3);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  const renderArticleCard = (article: BlogArticle) => (
    <a
      key={article.id}
      href={`/blog/${article.slug}`}
      onClick={(e) => {
        e.preventDefault();
        onOpenArticle(article.slug);
      }}
      className="blog-card group rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary overflow-hidden flex flex-col justify-between text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container dark:bg-dark-surface-container-high">
        <img
          src={article.coverImage}
          alt={article.coverAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-gutter-md flex flex-col gap-gutter-sm flex-1 justify-between w-full">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
            {article.categoryLabel}
          </span>
          <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface group-hover:text-light-primary dark:group-hover:text-dark-primary transition-colors duration-state-change">
            {article.title}
          </h3>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
            {article.excerpt}
          </p>
        </div>
        <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant w-full">
          {article.author.name} • {article.readMinutes} min • {article.date}
        </span>
      </div>
    </a>
  );

  return (
    <>
      {/* Zero-CLS Leaderboard AdSense Slot (collapses cleanly when no ad is loaded) */}
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin empty:hidden pt-gutter-md">
        <AdBanner
          format="leaderboard"
          slot={import.meta.env.VITE_ADSENSE_SLOT_LEADERBOARD}
        />
      </div>

      {/* Hero Section: Featured Article + 3 Trending Insights */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-gutter-xl md:py-section-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            {/* Large Featured Article Card (8 cols) */}
            <article className="lg:col-span-8 group rounded-lg bg-light-surface dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col justify-between">
              <a
                href={`/blog/${featuredArticle.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(featuredArticle.slug);
                }}
                className="aspect-[16/9] w-full overflow-hidden bg-dark-surface-container text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
              >
                <img
                  src={featuredArticle.coverImage}
                  alt={featuredArticle.coverAlt}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </a>
              <div className="p-gutter-md md:p-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                  <span className="px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-label-md">
                    {featuredArticle.categoryLabel}
                  </span>
                  <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    FEATURED • {featuredArticle.date.toUpperCase()}
                  </span>
                </div>

                <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                  <a
                    href={`/blog/${featuredArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenArticle(featuredArticle.slug);
                    }}
                    className="text-left hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
                  >
                    {featuredArticle.title}
                  </a>
                </h1>

                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2 max-w-prose">
                  {featuredArticle.excerpt}
                </p>

                <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <img
                      src={featuredArticle.author.avatar}
                      alt={featuredArticle.author.name}
                      className="w-9 h-9 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant"
                    />
                    <div className="flex flex-col">
                      <span className="font-title text-label-lg text-light-on-surface dark:text-dark-on-surface">
                        {featuredArticle.author.name}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {featuredArticle.readMinutes} min read • {featuredArticle.date}
                      </span>
                    </div>
                  </div>
                  <a
                    href={`/blog/${featuredArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenArticle(featuredArticle.slug);
                    }}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
                  >
                    <span>Read Article</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            </article>

            {/* Vertical List of 3 Trending Insights Mini-Cards (4 cols) */}
            <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-sm">
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                  TRENDING INSIGHTS
                </span>
                <span
                  className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                >
                  trending_up
                </span>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {trendingArticles.map((item) => (
                  <a
                    key={item.id}
                    href={`/blog/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenArticle(item.slug);
                    }}
                    className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary flex flex-col gap-gutter-xs text-left transition-colors duration-state-change"
                  >
                    <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                      {item.categoryLabel}
                    </span>
                    <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                      {item.shortTitle ?? item.title}
                    </h2>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {item.author.name} • {item.readMinutes} min read
                    </span>
                  </a>
                ))}
              </div>

              <a
                href="/blog/category/all"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArchive('all');
                }}
                className="mt-auto p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface-container border border-dashed border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary flex items-center justify-between gap-gutter-sm font-label text-label-md text-light-primary dark:text-dark-primary transition-colors duration-state-change"
              >
                <span>Explore Full Insights Archive ({articles.length})</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </aside>
          </div>
        </div>
      </section>

      {/* Interactive Category Filter Pills + 3-Col Article Grid */}
      <section
        id="article-grid"
        className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <h2 className="font-display text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Latest Editorial
              </h2>
              <a
                href="/blog/category/marketing"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArchive('marketing');
                }}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline"
              >
                <span>Browse Category Archive</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div
                className="flex flex-wrap items-center gap-gutter-xs sm:gap-gutter-sm"
                role="group"
                aria-label="Filter blog posts by category"
              >
                {categories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-gutter-sm sm:px-gutter-md py-gutter-xs rounded-full border font-label text-label-md transition-colors duration-state-change ${
                        active
                          ? 'border-light-primary dark:border-dark-primary bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                          : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary'
                      }`}
                    >
                      {cat.shortLabel}
                    </button>
                  );
                })}
              </div>

              {normalizedQuery && (
                <div className="flex items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span>
                    Search: <strong>&ldquo;{searchQuery}&rdquo;</strong>
                  </span>
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className="text-light-primary dark:text-dark-primary font-label text-label-md hover:underline"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex flex-col items-start gap-gutter-md">
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No articles matched your current filter or search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  onClearSearch();
                }}
                className="px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <>
              {/* 3-Column Grid Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {firstRow.map(renderArticleCard)}
              </div>

              {/* Zero-CLS Inline AdSense Slot */}
              <AdBanner
                format="in-article"
                slot={import.meta.env.VITE_ADSENSE_SLOT_FEED}
              />

              {/* Remaining Editorial Rows */}
              {restRows.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                  {restRows.map(renderArticleCard)}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter Subscription Banner */}
      <section
        id="newsletter"
        className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-lg">
          <div className="rounded-lg bg-light-surface dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary">
                WEEKLY DISPATCH
              </span>
              <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Get weekly growth &amp; web insights
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                One actionable breakdown every Tuesday on branding, Next.js performance, SEO, and
                video creative. No fluff.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm w-full lg:w-auto">
              <form
                id="newsletter-form"
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm w-full lg:w-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@company.io"
                  aria-label="Email address"
                  className="min-w-[260px] rounded-full bg-light-surface-container-lowest dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-lg py-gutter-sm min-h-[44px] text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm min-h-[44px] rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>Subscribe</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>
              {newsletterSubscribed && (
                <span
                  id="newsletter-confirmation"
                  role="status"
                  className="font-label text-label-md text-light-primary dark:text-dark-primary"
                >
                  Subscribed! Check your inbox Tuesday.
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
