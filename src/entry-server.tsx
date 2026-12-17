import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { BlogArchiveView } from './components/BlogArchiveView';
import { BlogHomeView } from './components/BlogHomeView';
import { BlogPostView } from './components/BlogPostView';
import { CaseStudyModal } from './components/CaseStudyModal';
import { PortfolioView } from './components/PortfolioView';
import { ServicesPage } from './components/ServicesPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './components/TrustPages';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from './data/blogData';
import { getSeoMetaForPath } from './lib/routeSeo';
import type { RouteViewRegistry } from './lib/routeViews';

const SSR_ROUTE_VIEWS: RouteViewRegistry = {
  ServicesPage,
  PortfolioView,
  CaseStudyModal,
  BlogHomeView,
  BlogArchiveView,
  BlogPostView,
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
  DisclaimerPage,
};

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={url} initialViews={SSR_ROUTE_VIEWS} />
    </StrictMode>
  );
  const seo = getSeoMetaForPath(url);
  return { html, seo };
}

export function getAllStaticRoutes(): string[] {
  return [
    '/',
    '/services',
    '/portfolio',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    '/blog',
    ...BLOG_CATEGORIES.map((c) => `/blog/category/${c.id}`),
    ...BLOG_ARTICLES.map((a) => `/blog/${a.slug}`),
  ];
}
