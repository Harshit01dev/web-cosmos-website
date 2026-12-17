import type { ComponentType } from 'react';
import type { BlogArchiveViewProps } from '../components/BlogArchiveView';
import type { BlogHomeViewProps } from '../components/BlogHomeView';
import type { BlogPostViewProps } from '../components/BlogPostView';
import type { CaseStudyModalProps } from '../components/CaseStudyModal';
import type { PortfolioViewProps } from '../components/PortfolioView';
import type { ServicesPageProps } from '../components/ServicesPage';
import type { ContactPageProps, TrustPageNavProps } from '../components/TrustPages';
import type { ActivePage } from './routeSeo';

export interface RouteViewRegistry {
  ServicesPage?: ComponentType<ServicesPageProps>;
  PortfolioView?: ComponentType<PortfolioViewProps>;
  CaseStudyModal?: ComponentType<CaseStudyModalProps>;
  BlogHomeView?: ComponentType<BlogHomeViewProps>;
  BlogArchiveView?: ComponentType<BlogArchiveViewProps>;
  BlogPostView?: ComponentType<BlogPostViewProps>;
  AboutPage?: ComponentType<TrustPageNavProps>;
  ContactPage?: ComponentType<ContactPageProps>;
  PrivacyPolicyPage?: ComponentType<TrustPageNavProps>;
  TermsPage?: ComponentType<TrustPageNavProps>;
  DisclaimerPage?: ComponentType<TrustPageNavProps>;
}

const TRUST_PAGES: ReadonlySet<ActivePage> = new Set([
  'about',
  'contact',
  'privacy-policy',
  'terms',
  'disclaimer',
]);

let caseStudyModalPromise: Promise<Partial<RouteViewRegistry>> | null = null;

export function loadCaseStudyModal(): Promise<Partial<RouteViewRegistry>> {
  if (!caseStudyModalPromise) {
    caseStudyModalPromise = import('../components/CaseStudyModal').then((m) => ({
      CaseStudyModal: m.CaseStudyModal,
    }));
  }
  return caseStudyModalPromise;
}

export async function loadRouteViewsForPage(
  page: ActivePage,
  includeCaseStudyModal = false
): Promise<Partial<RouteViewRegistry>> {
  const loaders: Array<Promise<Partial<RouteViewRegistry>>> = [];

  if (page === 'services') {
    loaders.push(
      import('../components/ServicesPage').then((m) => ({
        ServicesPage: m.ServicesPage,
      }))
    );
  } else if (page === 'portfolio') {
    loaders.push(
      import('../components/PortfolioView').then((m) => ({
        PortfolioView: m.PortfolioView,
      }))
    );
  } else if (page === 'blog') {
    loaders.push(
      import('../components/BlogHomeView').then((m) => ({
        BlogHomeView: m.BlogHomeView,
      }))
    );
  } else if (page === 'blog-category') {
    loaders.push(
      import('../components/BlogArchiveView').then((m) => ({
        BlogArchiveView: m.BlogArchiveView,
      }))
    );
  } else if (page === 'blog-post') {
    loaders.push(
      import('../components/BlogPostView').then((m) => ({
        BlogPostView: m.BlogPostView,
      }))
    );
  } else if (TRUST_PAGES.has(page)) {
    loaders.push(
      import('../components/TrustPages').then((m) => ({
        AboutPage: m.AboutPage,
        ContactPage: m.ContactPage,
        PrivacyPolicyPage: m.PrivacyPolicyPage,
        TermsPage: m.TermsPage,
        DisclaimerPage: m.DisclaimerPage,
      }))
    );
  }

  if (includeCaseStudyModal) {
    loaders.push(loadCaseStudyModal());
  }

  if (loaders.length === 0) return {};
  const loadedParts = await Promise.all(loaders);
  return Object.assign({}, ...loadedParts);
}
