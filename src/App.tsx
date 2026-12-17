import { useCallback, useEffect, useRef, useState } from 'react';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { StudioSection } from './components/StudioSection';
import { WorkSection } from './components/WorkSection';
import {
  PROJECTS,
  type ProjectCaseStudy,
  type ServiceChipName,
} from './data/agencyData';
import {
  BLOG_ARTICLES,
  type BlogArticle,
  type BlogCategoryId,
} from './data/blogData';
import {
  getSeoMetaForPath,
  parseLocationPath,
  type ActivePage,
  type ParsedRoute,
} from './lib/routeSeo';
import {
  loadCaseStudyModal,
  loadRouteViewsForPage,
  type RouteViewRegistry,
} from './lib/routeViews';
import { applyDocumentSeo } from './lib/seo';
import {
  fetchLiveBlogs,
  fetchLivePortfolio,
  mergeBlogArticles,
  mergePortfolioProjects,
} from './lib/wcOsApi';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem('webcosmos-theme') === 'dark';
  } catch {
    return false;
  }
}

export function getBrowserPath(): string {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash.startsWith('#/')) {
    return window.location.hash.slice(1);
  }
  return `${window.location.pathname}${window.location.search}`;
}

interface AppProps {
  initialPath?: string;
  initialViews?: RouteViewRegistry;
}

export function App({ initialPath, initialViews }: AppProps = {}) {
  const startUrl = initialPath ?? getBrowserPath();
  const initial = parseLocationPath(startUrl);

  const [views, setViews] = useState<RouteViewRegistry>(
    () => initialViews ?? {}
  );
  const viewsRef = useRef(views);
  viewsRef.current = views;
  const navTokenRef = useRef(0);

  const [isDark, setIsDark] = useState<boolean>(false);
  const themeInitializedRef = useRef(false);
  const [currentUrl, setCurrentUrl] = useState<string>(startUrl);
  const [activePage, setActivePage] = useState<ActivePage>(initial.page);
  const [archiveCategory, setArchiveCategory] = useState<BlogCategoryId>(
    initial.category
  );
  const [activeArticleSlug, setActiveArticleSlug] = useState<string>(
    initial.articleSlug
  );
  const [pendingWorkSlug, setPendingWorkSlug] = useState<string | null>(
    initial.workSlug ?? null
  );
  const [sourceParam, setSourceParam] = useState<string | null>(
    initial.sourceParam
  );
  const [portfolioProjects, setPortfolioProjects] =
    useState<ProjectCaseStudy[]>(PROJECTS);
  const [blogArticles, setBlogArticles] =
    useState<BlogArticle[]>(BLOG_ARTICLES);
  const [blogSearchQuery, setBlogSearchQuery] = useState<string>(
    initial.searchQueryParam ?? ''
  );
  const [readingProgress, setReadingProgress] = useState(24);
  const [selectedServices, setSelectedServices] = useState<ServiceChipName[]>(
    initial.serviceParam ? [initial.serviceParam] : []
  );
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(
    null
  );

  // Sync legacy hash routes (e.g. #/blog -> /blog) once in browser
  useEffect(() => {
    if (window.location.hash.startsWith('#/')) {
      const target = window.location.hash.slice(1);
      window.history.replaceState(null, '', target);
    }
  }, []);

  // Sync live portfolio and blogs from Web Cosmos OS API with static fallbacks
  useEffect(() => {
    let cancelled = false;

    async function syncLiveOsContent() {
      const [portfolioRes, blogsRes] = await Promise.allSettled([
        fetchLivePortfolio(),
        fetchLiveBlogs(),
      ]);
      if (cancelled) return;

      if (
        portfolioRes.status === 'fulfilled' &&
        portfolioRes.value.length > 0
      ) {
        setPortfolioProjects(
          mergePortfolioProjects(portfolioRes.value, PROJECTS)
        );
      }

      if (blogsRes.status === 'fulfilled' && blogsRes.value.length > 0) {
        setBlogArticles(mergeBlogArticles(blogsRes.value, BLOG_ARTICLES));
      }
    }

    void syncLiveOsContent();
    return () => {
      cancelled = true;
    };
  }, []);

  const openProjectModal = useCallback(async (project: ProjectCaseStudy) => {
    if (!viewsRef.current.CaseStudyModal) {
      const loaded = await loadCaseStudyModal();
      setViews((prev) => ({ ...prev, ...loaded }));
    }
    setActiveProject(project);
  }, []);

  useEffect(() => {
    if (!pendingWorkSlug) return;
    const match = portfolioProjects.find((p) => p.slug === pendingWorkSlug);
    if (match) {
      setPendingWorkSlug(null);
      void openProjectModal(match);
    }
  }, [pendingWorkSlug, portfolioProjects, openProjectModal]);

  useEffect(() => {
    setIsDark(getInitialTheme());
    themeInitializedRef.current = true;
  }, []);

  useEffect(() => {
    if (!themeInitializedRef.current) return;
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('webcosmos-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Apply dynamic document <title>, <meta name="description">, canonical, and JSON-LD
  useEffect(() => {
    applyDocumentSeo(getSeoMetaForPath(currentUrl, blogArticles));
  }, [currentUrl, blogArticles]);

  const applyParsedRouteState = useCallback((nextUrl: string, parsed: ParsedRoute) => {
    setCurrentUrl(nextUrl);
    setActivePage(parsed.page);
    setSourceParam(parsed.sourceParam);
    setPendingWorkSlug(parsed.workSlug ?? null);
    if (parsed.searchQueryParam !== null) {
      setBlogSearchQuery(parsed.searchQueryParam);
    }
    if (parsed.serviceParam) {
      setSelectedServices((prev) =>
        prev.includes(parsed.serviceParam!) ? prev : [...prev, parsed.serviceParam!]
      );
    }
    if (parsed.page === 'blog-category') {
      setArchiveCategory(parsed.category);
    } else if (parsed.page === 'blog-post') {
      setActiveArticleSlug(parsed.articleSlug);
    }
  }, []);

  const activateRoute = useCallback(
    async (
      nextUrl: string,
      options?: { pushHistory?: boolean; scrollSectionId?: string }
    ) => {
      const token = ++navTokenRef.current;
      const parsed = parseLocationPath(nextUrl);

      const loaded = await loadRouteViewsForPage(
        parsed.page,
        Boolean(parsed.workSlug)
      );
      if (token !== navTokenRef.current) return;

      if (Object.keys(loaded).length > 0) {
        setViews((prev) => ({ ...prev, ...loaded }));
      }
      applyParsedRouteState(nextUrl, parsed);

      if (typeof window !== 'undefined') {
        if (options?.pushHistory) {
          const fullTarget = options.scrollSectionId
            ? `${nextUrl}#${options.scrollSectionId}`
            : nextUrl;
          window.history.pushState(null, '', fullTarget);
        }
        requestAnimationFrame(() => {
          const sectionId = options?.scrollSectionId;
          if (sectionId && sectionId !== 'top') {
            const el = document.getElementById(sectionId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              return;
            }
          }
          if (options?.pushHistory || parsed.page !== 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        });
      }
    },
    [applyParsedRouteState]
  );

  useEffect(() => {
    const onPopState = () => {
      void activateRoute(getBrowserPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [activateRoute]);

  const navigateToPath = useCallback(
    (nextUrl: string, scrollSectionId?: string) => {
      void activateRoute(nextUrl, { pushHistory: true, scrollSectionId });
    },
    [activateRoute]
  );

  const navigateToHomeSection = useCallback(
    (sectionId?: string) => {
      navigateToPath('/', sectionId);
    },
    [navigateToPath]
  );

  const navigateToServices = useCallback(() => {
    navigateToPath('/services');
  }, [navigateToPath]);

  const navigateToPortfolio = useCallback(() => {
    navigateToPath('/portfolio');
  }, [navigateToPath]);

  const navigateToBlogHome = useCallback(() => {
    navigateToPath('/blog');
  }, [navigateToPath]);

  const navigateToBlogArchive = useCallback(
    (category: BlogCategoryId = 'marketing') => {
      navigateToPath(`/blog/category/${category}`);
    },
    [navigateToPath]
  );

  const navigateToBlogPost = useCallback(
    (slug: string) => {
      navigateToPath(`/blog/${slug}`);
    },
    [navigateToPath]
  );

  const handleToggleService = useCallback((service: ServiceChipName) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  }, []);

  const handleIncludeServiceInInquiry = useCallback(
    (service: ServiceChipName) => {
      setSelectedServices((prev) =>
        prev.includes(service) ? prev : [...prev, service]
      );
      setActiveProject(null);
      navigateToHomeSection('inquiry');
    },
    [navigateToHomeSection]
  );

  const handleRequestServiceToContact = useCallback(
    (service: ServiceChipName) => {
      setSelectedServices((prev) =>
        prev.includes(service) ? prev : [...prev, service]
      );
      navigateToPath(`/contact?service=${encodeURIComponent(service)}`);
    },
    [navigateToPath]
  );

  const handleStartProjectFromBlog = useCallback(() => {
    setSelectedServices((prev) =>
      prev.includes('Digital Marketing') ? prev : [...prev, 'Digital Marketing']
    );
    navigateToPath('/?source=blog', 'inquiry');
  }, [navigateToPath]);

  const activeArticle =
    blogArticles.find((a) => a.slug === activeArticleSlug) ?? blogArticles[0];

  const {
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
  } = views;

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activePage={activePage}
        isDark={isDark}
        readingProgress={readingProgress}
        searchQuery={blogSearchQuery}
        onSearchChange={setBlogSearchQuery}
        onSearchSubmit={() => {
          if (activePage !== 'blog-category') {
            navigateToBlogArchive('all');
          }
        }}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigateHomeSection={navigateToHomeSection}
        onNavigateServices={navigateToServices}
        onNavigatePortfolio={navigateToPortfolio}
        onNavigateBlog={navigateToBlogHome}
        onNavigateBlogArchive={() => navigateToBlogArchive('marketing')}
        onNavigatePath={(path) => navigateToPath(path)}
      />

      <main id="top" className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection
              onExploreWork={() => navigateToHomeSection('work')}
              onExploreServices={navigateToServices}
            />
            <WorkSection
              projects={portfolioProjects}
              onSelectProject={(proj) => void openProjectModal(proj)}
              onViewAllPortfolio={navigateToPortfolio}
              onStartSimilarProject={() => navigateToHomeSection('inquiry')}
            />
            <ServicesSection
              onIncludeInInquiry={handleIncludeServiceInInquiry}
              onExploreAllServices={navigateToServices}
            />
            <StudioSection />
            <ReviewsSection />
            <FaqSection onNavigateContact={() => navigateToPath('/contact')} />
            <InquirySection
              selectedServices={selectedServices}
              onToggleService={handleToggleService}
              sourceParam={sourceParam}
            />
          </>
        )}

        {activePage === 'services' && ServicesPage && (
          <ServicesPage
            onNavigate={(path) => navigateToPath(path)}
            onRequestService={handleRequestServiceToContact}
          />
        )}

        {activePage === 'portfolio' && PortfolioView && (
          <PortfolioView
            projects={portfolioProjects}
            onSelectProject={(proj) => void openProjectModal(proj)}
            onStartProject={() => navigateToHomeSection('inquiry')}
          />
        )}

        {activePage === 'blog' && BlogHomeView && (
          <BlogHomeView
            articles={blogArticles}
            searchQuery={blogSearchQuery}
            onClearSearch={() => setBlogSearchQuery('')}
            onOpenArticle={navigateToBlogPost}
            onOpenArchive={navigateToBlogArchive}
          />
        )}

        {activePage === 'blog-category' && BlogArchiveView && (
          <BlogArchiveView
            articles={blogArticles}
            activeCategory={archiveCategory}
            searchQuery={blogSearchQuery}
            onSearchChange={setBlogSearchQuery}
            onChangeCategory={(cat) => navigateToBlogArchive(cat)}
            onNavigateHome={() => navigateToHomeSection('top')}
            onNavigateBlogHome={navigateToBlogHome}
            onOpenArticle={navigateToBlogPost}
            onBookStrategyCall={handleStartProjectFromBlog}
          />
        )}

        {activePage === 'blog-post' && activeArticle && BlogPostView && (
          <BlogPostView
            article={activeArticle}
            articles={blogArticles}
            onProgressChange={setReadingProgress}
            onNavigateHome={() => navigateToHomeSection('top')}
            onNavigateBlogHome={navigateToBlogHome}
            onOpenArchive={(cat) => navigateToBlogArchive(cat)}
            onOpenArticle={navigateToBlogPost}
            onStartProjectFromBlog={handleStartProjectFromBlog}
          />
        )}

        {activePage === 'about' && AboutPage && (
          <AboutPage onNavigate={(path) => navigateToPath(path)} />
        )}

        {activePage === 'contact' && ContactPage && (
          <ContactPage
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            sourceParam={sourceParam}
            onNavigate={(path) => navigateToPath(path)}
          />
        )}

        {activePage === 'privacy-policy' && PrivacyPolicyPage && (
          <PrivacyPolicyPage onNavigate={(path) => navigateToPath(path)} />
        )}

        {activePage === 'terms' && TermsPage && (
          <TermsPage onNavigate={(path) => navigateToPath(path)} />
        )}

        {activePage === 'disclaimer' && DisclaimerPage && (
          <DisclaimerPage onNavigate={(path) => navigateToPath(path)} />
        )}
      </main>

      <Footer
        onNavigateHomeSection={navigateToHomeSection}
        onNavigateServices={navigateToServices}
        onNavigatePortfolio={navigateToPortfolio}
        onNavigateBlog={navigateToBlogHome}
        onNavigatePath={(path) => navigateToPath(path)}
      />

      {CaseStudyModal && (
        <CaseStudyModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onStartSimilar={handleIncludeServiceInInquiry}
        />
      )}
    </div>
  );
}

export default App;
