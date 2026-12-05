import { useCallback, useEffect, useState } from 'react';
import { BlogArchiveView } from './components/BlogArchiveView';
import { BlogHomeView } from './components/BlogHomeView';
import { BlogPostView } from './components/BlogPostView';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { PortfolioView } from './components/PortfolioView';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { StudioSection } from './components/StudioSection';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './components/TrustPages';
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
} from './lib/routeSeo';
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

function getBrowserPath(): string {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash.startsWith('#/')) {
    return window.location.hash.slice(1);
  }
  return `${window.location.pathname}${window.location.search}`;
}

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps = {}) {
  const startUrl = initialPath ?? getBrowserPath();
  const initial = parseLocationPath(startUrl);

  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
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
  const [blogSearchQuery, setBlogSearchQuery] = useState('');
  const [readingProgress, setReadingProgress] = useState(24);
  const [selectedServices, setSelectedServices] = useState<ServiceChipName[]>([
    'Website & App Dev',
  ]);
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

  useEffect(() => {
    if (!pendingWorkSlug) return;
    const match = portfolioProjects.find((p) => p.slug === pendingWorkSlug);
    if (match) {
      setActiveProject(match);
      setPendingWorkSlug(null);
    }
  }, [pendingWorkSlug, portfolioProjects]);

  useEffect(() => {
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

  useEffect(() => {
    const onPopState = () => {
      const nextUrl = getBrowserPath();
      const parsed = parseLocationPath(nextUrl);
      setCurrentUrl(nextUrl);
      setActivePage(parsed.page);
      setSourceParam(parsed.sourceParam);
      setPendingWorkSlug(parsed.workSlug ?? null);
      if (parsed.page === 'blog-category') {
        setArchiveCategory(parsed.category);
      } else if (parsed.page === 'blog-post') {
        setActiveArticleSlug(parsed.articleSlug);
      }
      if (parsed.page !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToPath = useCallback((nextUrl: string, scrollSectionId?: string) => {
    const parsed = parseLocationPath(nextUrl);
    setCurrentUrl(nextUrl);
    setActivePage(parsed.page);
    setSourceParam(parsed.sourceParam);
    setPendingWorkSlug(parsed.workSlug ?? null);
    if (parsed.page === 'blog-category') {
      setArchiveCategory(parsed.category);
    } else if (parsed.page === 'blog-post') {
      setActiveArticleSlug(parsed.articleSlug);
    }

    if (typeof window !== 'undefined') {
      const fullTarget = scrollSectionId ? `${nextUrl}#${scrollSectionId}` : nextUrl;
      window.history.pushState(null, '', fullTarget);
      requestAnimationFrame(() => {
        if (scrollSectionId && scrollSectionId !== 'top') {
          const el = document.getElementById(scrollSectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }, []);

  const navigateToHomeSection = useCallback(
    (sectionId?: string) => {
      navigateToPath('/', sectionId);
    },
    [navigateToPath]
  );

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

  const handleStartProjectFromBlog = useCallback(() => {
    setSelectedServices((prev) =>
      prev.includes('Digital Marketing') ? prev : [...prev, 'Digital Marketing']
    );
    navigateToPath('/?source=blog', 'inquiry');
  }, [navigateToPath]);

  const activeArticle =
    blogArticles.find((a) => a.slug === activeArticleSlug) ?? blogArticles[0];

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
        onNavigatePortfolio={navigateToPortfolio}
        onNavigateBlog={navigateToBlogHome}
        onNavigateBlogArchive={() => navigateToBlogArchive('marketing')}
        onNavigatePath={(path) => navigateToPath(path)}
      />

      <main id="top" className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection onExploreWork={() => navigateToHomeSection('work')} />
            <WorkSection
              projects={portfolioProjects}
              onSelectProject={(proj) => setActiveProject(proj)}
              onViewAllPortfolio={navigateToPortfolio}
              onStartSimilarProject={() => navigateToHomeSection('inquiry')}
            />
            <ServicesSection onIncludeInInquiry={handleIncludeServiceInInquiry} />
            <StudioSection />
            <ReviewsSection />
            <InquirySection
              selectedServices={selectedServices}
              onToggleService={handleToggleService}
              sourceParam={sourceParam}
            />
          </>
        )}

        {activePage === 'portfolio' && (
          <PortfolioView
            projects={portfolioProjects}
            onSelectProject={(proj) => setActiveProject(proj)}
            onStartProject={() => navigateToHomeSection('inquiry')}
          />
        )}

        {activePage === 'blog' && (
          <BlogHomeView
            articles={blogArticles}
            searchQuery={blogSearchQuery}
            onClearSearch={() => setBlogSearchQuery('')}
            onOpenArticle={navigateToBlogPost}
            onOpenArchive={navigateToBlogArchive}
          />
        )}

        {activePage === 'blog-category' && (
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

        {activePage === 'blog-post' && activeArticle && (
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

        {activePage === 'about' && (
          <AboutPage onNavigate={(path) => navigateToPath(path)} />
        )}

        {activePage === 'contact' && (
          <ContactPage
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            sourceParam={sourceParam}
            onNavigate={(path) => navigateToPath(path)}
          />
        )}

        {activePage === 'privacy-policy' && (
          <PrivacyPolicyPage onNavigate={(path) => navigateToPath(path)} />
        )}

        {activePage === 'terms' && (
          <TermsPage onNavigate={(path) => navigateToPath(path)} />
        )}

        {activePage === 'disclaimer' && (
          <DisclaimerPage onNavigate={(path) => navigateToPath(path)} />
        )}
      </main>

      <Footer
        onNavigateHomeSection={navigateToHomeSection}
        onNavigatePortfolio={navigateToPortfolio}
        onNavigateBlog={navigateToBlogHome}
        onNavigatePath={(path) => navigateToPath(path)}
      />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onStartSimilar={handleIncludeServiceInInquiry}
      />
    </div>
  );
}

export default App;
