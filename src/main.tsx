import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import { App, getBrowserPath } from './App';
import { parseLocationPath } from './lib/routeSeo';
import { loadRouteViewsForPage } from './lib/routeViews';

async function bootstrap() {
  const startUrl = getBrowserPath();
  const parsed = parseLocationPath(startUrl);
  const initialViews = await loadRouteViewsForPage(
    parsed.page,
    Boolean(parsed.workSlug)
  );

  const rootEl = document.getElementById('root')!;
  const ssrRoute = rootEl.getAttribute('data-ssr-route');
  const rawPath = startUrl.split('?')[0] || '/';
  const normalizedPath =
    rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath || '/';
  const hasQueryOverrides = Boolean(
    parsed.searchQueryParam ||
      parsed.serviceParam ||
      parsed.sourceParam === 'blog'
  );
  const shouldHydrate =
    rootEl.hasChildNodes() &&
    !hasQueryOverrides &&
    (ssrRoute === null || ssrRoute === normalizedPath);

  const app = (
    <StrictMode>
      <App initialViews={initialViews} />
    </StrictMode>
  );

  if (shouldHydrate) {
    hydrateRoot(rootEl, app);
  } else {
    createRoot(rootEl).render(app);
  }
}

void bootstrap();
