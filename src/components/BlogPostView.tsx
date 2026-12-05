import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  BLOG_ARTICLES,
  slugifyHeading,
  type BlogArticle,
  type BlogCategoryId,
} from '../data/blogData';
import { submitLead } from '../lib/leads';
import { AdBanner } from './AdBanner';

export interface BlogPostViewProps {
  article: BlogArticle;
  articles?: BlogArticle[];
  onProgressChange: (pct: number) => void;
  onNavigateHome: () => void;
  onNavigateBlogHome: () => void;
  onOpenArchive: (category: BlogCategoryId) => void;
  onOpenArticle: (slug: string) => void;
  onStartProjectFromBlog: () => void;
}

function getPlainNodeText(children: React.ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(getPlainNodeText).join('');
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return getPlainNodeText(children.props.children);
  }
  return '';
}

export const BlogPostView: React.FC<BlogPostViewProps> = ({
  article,
  articles = BLOG_ARTICLES,
  onProgressChange,
  onNavigateHome,
  onNavigateBlogHome,
  onOpenArchive,
  onOpenArticle,
  onStartProjectFromBlog,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(
    article.headings[0]?.id ?? ''
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadService, setLeadService] = useState('Digital Marketing & SEO');
  const [leadHoneypot, setLeadHoneypot] = useState('');
  const [isSubmittingCallback, setIsSubmittingCallback] = useState(false);
  const [callbackError, setCallbackError] = useState<string | null>(null);
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  useEffect(() => {
    setActiveSectionId(article.headings[0]?.id ?? '');
    setCallbackSubmitted(false);
    setCallbackError(null);
    onProgressChange(24);
  }, [article, onProgressChange]);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const pct = Math.min(
          100,
          Math.max(10, Math.round((window.scrollY / docHeight) * 100))
        );
        onProgressChange(pct);
      }
      let currentId = article.headings[0]?.id ?? '';
      for (const h of article.headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          currentId = h.id;
        }
      }
      if (currentId) setActiveSectionId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article, onProgressChange]);

  const currentIdx = articles.findIndex((a) => a.slug === article.slug);
  const prevArticle =
    currentIdx > 0
      ? articles[currentIdx - 1]
      : articles[articles.length - 1];
  const nextArticle =
    currentIdx >= 0 && currentIdx < articles.length - 1
      ? articles[currentIdx + 1]
      : articles[0];

  const relatedArticles = articles.filter(
    (a) => a.slug !== article.slug
  ).slice(0, 3);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // ignore clipboard restrictions
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleTocClick = (id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCallbackError(null);
    setCallbackSubmitted(false);
    setIsSubmittingCallback(true);
    try {
      await submitLead({
        name: leadName,
        phone: leadPhone,
        service: leadService,
        message: `Blog callback request from article: ${article.title}`,
        sourceParam: 'blog',
        honeypot: leadHoneypot,
      });
      setCallbackSubmitted(true);
      setLeadName('');
      setLeadPhone('');
    } catch (err) {
      setCallbackError(
        err instanceof Error
          ? err.message
          : 'Unable to submit callback request right now.'
      );
    } finally {
      setIsSubmittingCallback(false);
    }
  };

  const encodedTitle = encodeURIComponent(article.title);

  return (
    <>
      {/* Breadcrumb & Article Header */}
      <section className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin pt-gutter-lg pb-gutter-xl flex flex-col gap-gutter-lg">
          {/* Breadcrumb Navigation */}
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
              href={`/blog/category/${article.category}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenArchive(article.category);
              }}
              className="hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
            >
              {article.categoryLabel}
            </a>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-light-on-surface dark:text-dark-on-surface font-medium" aria-current="page">
              {article.title}
            </span>
          </nav>

          {/* Article Header */}
          <div className="max-w-4xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="px-gutter-sm py-gutter-xs rounded bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-mono text-label-md">
                {article.categoryLabel}
              </span>
              <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {article.playbookBadge ?? `PLAYBOOK • ${article.date.toUpperCase()}`}
              </span>
            </div>

            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface dark:text-dark-on-surface text-balance">
              {article.title}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {article.excerpt}
            </p>
          </div>

          {/* Author Metadata & Social Share Bar */}
          <div className="pt-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-12 h-12 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
              />
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {article.author.name}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    • {article.author.role}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  <span>{article.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{article.readMinutes} min read</span>
                </div>
              </div>
            </div>

            {/* Social Share Buttons */}
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant mr-gutter-xs">
                SHARE
              </span>
              <a
                href={`https://wa.me/?text=${encodedTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md min-h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp</span>
              </a>
              <a
                href="https://www.linkedin.com/sharing/share-offsite/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md min-h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  work
                </span>
                <span>LinkedIn</span>
              </a>
              <a
                href={`https://x.com/intent/tweet?text=${encodedTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md min-h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  share
                </span>
                <span>X</span>
              </a>
              <button
                type="button"
                id="copy-link-btn"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-gutter-xs px-gutter-md min-h-10 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  link
                </span>
                <span id="copy-link-label">
                  {copiedLink ? 'Copied!' : 'Copy Link'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main 2-Column Reader Layout */}
      <section className="py-section-sm bg-light-surface dark:bg-dark-surface transition-colors duration-state-change">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] gap-gutter-xl items-start">
          {/* LEFT 70% MAIN READING COLUMN */}
          <article id="article-body" className="min-w-0 flex flex-col gap-gutter-xl">
            {/* Wide 16:9 Featured Cover Image */}
            <figure className="flex flex-col gap-gutter-sm">
              <div className="aspect-video w-full overflow-hidden rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-dark-surface-container">
                <img
                  src={article.coverImage}
                  alt={article.coverAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {article.coverCaption}
              </figcaption>
            </figure>

            {/* Zero-CLS Top-of-Article AdSense Slot */}
            <AdBanner
              format="in-article"
              slot={import.meta.env.VITE_ADSENSE_SLOT_ARTICLE}
            />

            {/* Markdown Article Body */}
            <div className="flex flex-col gap-gutter-md max-w-prose">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h2: ({ children }) => {
                    const id = slugifyHeading(getPlainNodeText(children));
                    return (
                      <h2
                        id={id}
                        className="scroll-mt-28 pt-gutter-md font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance"
                      >
                        {children}
                      </h2>
                    );
                  },
                  h3: ({ children }) => (
                    <h3 className="scroll-mt-28 pt-gutter-xs font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty leading-relaxed">
                      {children}
                    </p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc pl-gutter-lg flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal pl-gutter-lg flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {children}
                    </ol>
                  ),
                  strong: ({ children }) => (
                    <strong className="text-light-on-surface dark:text-dark-on-surface font-semibold">
                      {children}
                    </strong>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="my-gutter-xs rounded-md bg-light-secondary-container/40 dark:bg-dark-secondary-container/30 border border-light-primary/30 dark:border-dark-primary/30 p-gutter-lg flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-gutter-xs text-light-primary dark:text-dark-primary">
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          lightbulb
                        </span>
                        <span className="font-mono text-label-md">KEY INSIGHT</span>
                      </div>
                      <div className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty [&>p]:text-light-on-surface [&>p]:dark:text-dark-on-surface">
                        {children}
                      </div>
                    </blockquote>
                  ),
                  pre: ({ children }) => (
                    <div className="my-gutter-xs rounded-md bg-dark-surface dark:bg-dark-surface-container-lowest border border-dark-outline-variant overflow-hidden">
                      <div className="px-gutter-md py-gutter-sm border-b border-dark-outline-variant flex items-center justify-between">
                        <span className="font-mono text-label-md text-dark-primary">
                          IMPLEMENTATION SNIPPET
                        </span>
                        <span className="font-mono text-label-md text-dark-on-surface-variant">
                          WEB COSMOS
                        </span>
                      </div>
                      <pre className="p-gutter-md overflow-x-auto font-mono text-mono-md text-dark-on-surface leading-relaxed">
                        {children}
                      </pre>
                    </div>
                  ),
                  code: ({ className, children }) => {
                    const isBlock = Boolean(className?.includes('language-'));
                    if (isBlock) {
                      return <code className={className}>{children}</code>;
                    }
                    return (
                      <code className="px-1.5 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container font-mono text-[0.9em] text-light-primary dark:text-dark-primary">
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {article.content}
              </ReactMarkdown>
            </div>

            {/* Clean First-Party In-Article CTA Banner (?source=blog) */}
            <aside
              aria-label="Work with Web Cosmos"
              className="w-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-primary/40 dark:border-dark-primary/40 p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                  WEB COSMOS GROWTH SPRINT
                </span>
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  Want our senior engineering &amp; growth pod to implement this for your team?
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Get a clear architecture scope and launch timeline within 24 hours.
                </span>
              </div>
              <a
                href="/?source=blog#inquiry"
                onClick={(e) => {
                  e.preventDefault();
                  onStartProjectFromBlog();
                }}
                className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-lg min-h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Start a Project</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </aside>

            {/* Bottom-of-Article AdSense Slot */}
            <AdBanner
              format="in-article"
              slot={import.meta.env.VITE_ADSENSE_SLOT_ARTICLE_BOTTOM}
            />

            {/* Bottom of Article: Author Bio Card */}
            <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center gap-gutter-lg">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-16 h-16 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs flex-1">
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {article.author.name}
                    </h3>
                    <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                      {article.author.role}
                    </span>
                  </div>
                  <a
                    href="/blog"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateBlogHome();
                    }}
                    className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
                  >
                    View all posts →
                  </a>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {article.author.bio}
                </p>
              </div>
            </div>

            {/* Previous / Next Article Navigation */}
            <nav
              aria-label="Article navigation"
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch"
            >
              <a
                href={`/blog/${prevArticle.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(prevArticle.slug);
                }}
                className="h-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change text-left"
              >
                <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_back
                  </span>
                  <span>PREVIOUS ARTICLE</span>
                </span>
                <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface text-balance">
                  {prevArticle.title}
                </span>
              </a>

              <a
                href={`/blog/${nextArticle.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(nextArticle.slug);
                }}
                className="h-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col items-start sm:items-end text-left sm:text-right gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change"
              >
                <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center gap-gutter-xs">
                  <span>NEXT ARTICLE</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
                <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface text-balance">
                  {nextArticle.title}
                </span>
              </a>
            </nav>
          </article>

          {/* RIGHT 30% STICKY SIDEBAR */}
          <aside className="lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            {/* 1. Interactive Table of Contents Card */}
            {article.headings.length > 0 && (
              <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                    TABLE OF CONTENTS
                  </span>
                  <span
                    className="material-symbols-outlined text-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                    aria-hidden="true"
                  >
                    toc
                  </span>
                </div>
                <nav aria-label="Table of contents" className="flex flex-col gap-gutter-xs">
                  {article.headings.map((heading) => {
                    const active = activeSectionId === heading.id;
                    return (
                      <button
                        key={heading.id}
                        type="button"
                        onClick={() => handleTocClick(heading.id)}
                        className={`text-left px-gutter-sm py-gutter-xs rounded text-body-sm transition-colors duration-state-change ${
                          active
                            ? 'font-semibold bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                        }`}
                      >
                        {heading.text}
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}

            {/* 2. Zero-CLS Sidebar AdSense Unit */}
            <AdBanner
              format="sidebar"
              slot={import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR}
            />

            {/* 3. Compact "Need Help With This?" Agency Lead Capture Card */}
            <div
              id="lead-capture"
              className="scroll-mt-28 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                  FREE STRATEGY CALL
                </span>
                <h2 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  Need Help With This?
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  Talk directly with a Web Cosmos strategist about your tracking or campaign setup.
                </p>
              </div>

              <form id="callback-form" onSubmit={handleCallbackSubmit} className="flex flex-col gap-gutter-sm">
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="callback-website-url">Website URL</label>
                  <input
                    id="callback-website-url"
                    type="text"
                    name="website_url"
                    tabIndex={-1}
                    autoComplete="off"
                    value={leadHoneypot}
                    onChange={(e) => setLeadHoneypot(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="lead-name"
                    className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Name
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={leadName}
                    onChange={(e) => setLeadName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm min-h-10 text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="lead-phone"
                    className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm min-h-10 text-body-sm text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="lead-service"
                    className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Service
                  </label>
                  <select
                    id="lead-service"
                    value={leadService}
                    onChange={(e) => setLeadService(e.target.value)}
                    className="bg-none w-full rounded bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant px-gutter-md py-gutter-sm min-h-10 text-body-sm text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                  >
                    <option value="Digital Marketing & SEO">Digital Marketing &amp; SEO</option>
                    <option value="Web & App Development">Web &amp; App Development</option>
                    <option value="UI/UX & Branding">UI/UX &amp; Branding</option>
                    <option value="Video & Content">Video &amp; Content</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmittingCallback}
                  className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-xs w-full min-h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary transition-colors duration-state-change"
                >
                  <span>
                    {isSubmittingCallback ? 'Sending...' : 'Request Callback'}
                  </span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {isSubmittingCallback ? 'hourglass_top' : 'call'}
                  </span>
                </button>
              </form>
              {callbackError && (
                <p
                  id="callback-error"
                  role="alert"
                  className="font-body text-body-sm text-red-500"
                >
                  {callbackError}
                </p>
              )}
              {callbackSubmitted && (
                <p
                  id="callback-confirmation"
                  role="status"
                  className="font-label text-label-md text-light-primary dark:text-dark-primary"
                >
                  Callback requested! A strategist will message you within 2 business hours.
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>

      {/* 3-Card Related Articles Grid */}
      <section className="py-section-sm bg-light-surface-container-low dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Related Articles
            </h2>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigateBlogHome();
              }}
              className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
            >
              All Articles →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {relatedArticles.map((rel) => (
              <a
                key={rel.id}
                href={`/blog/${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenArticle(rel.slug);
                }}
                className="h-full rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col hover:border-light-primary dark:hover:border-dark-primary transition-colors duration-state-change text-left"
              >
                <div className="aspect-video w-full overflow-hidden bg-light-surface-container dark:bg-dark-surface-container-high">
                  <img
                    src={rel.coverImage}
                    alt={rel.coverAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between w-full">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-md text-light-primary dark:text-dark-primary">
                      {rel.categoryLabel}
                    </span>
                    <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                      {rel.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {rel.excerpt}
                    </p>
                  </div>
                  <span className="font-mono text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {rel.author.name} • {rel.readMinutes} min read
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
