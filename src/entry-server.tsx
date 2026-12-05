import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from './data/blogData';
import { getSeoMetaForPath } from './lib/routeSeo';

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={url} />
    </StrictMode>
  );
  const seo = getSeoMetaForPath(url);
  return { html, seo };
}

export function getAllStaticRoutes(): string[] {
  return [
    '/',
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
