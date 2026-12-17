import {
  AGENCY_FAQS,
  SERVICE_PILLARS_DETAIL,
  type ServiceChipName,
} from '../data/agencyData';
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogArticle,
  type BlogCategoryId,
} from '../data/blogData';
import {
  DEFAULT_OG_IMAGE,
  getArticleSchema,
  getBreadcrumbSchema,
  getFaqSchema,
  getOrganizationSchema,
  getWebSiteSchema,
  SITE_URL,
  type PageSeoMeta,
} from './seo';

export type ActivePage =
  | 'home'
  | 'services'
  | 'portfolio'
  | 'blog'
  | 'blog-category'
  | 'blog-post'
  | 'about'
  | 'contact'
  | 'privacy-policy'
  | 'terms'
  | 'disclaimer';

export interface ParsedRoute {
  page: ActivePage;
  category: BlogCategoryId;
  articleSlug: string;
  workSlug?: string;
  sourceParam: string | null;
  searchQueryParam: string | null;
  serviceParam: ServiceChipName | null;
}

const VALID_SERVICE_CHIPS: readonly ServiceChipName[] = [
  'Branding & Design',
  'Website & App Dev',
  'Digital Marketing',
  'Content & Video Editing',
  'Other',
];

function parseServiceChipParam(raw: string | null): ServiceChipName | null {
  if (!raw) return null;
  const match = VALID_SERVICE_CHIPS.find(
    (c) => c.toLowerCase() === raw.trim().toLowerCase()
  );
  return match ?? null;
}

export function parseLocationPath(fullPath: string): ParsedRoute {
  const [rawPathname, rawSearch = ''] = fullPath.split('?');
  const cleanPath =
    rawPathname.length > 1 ? rawPathname.replace(/\/+$/, '') : rawPathname || '/';
  const params = new URLSearchParams(rawSearch);
  const sourceParam = params.get('source');
  const searchQueryParam = params.get('q');
  const serviceParam = parseServiceChipParam(params.get('service'));

  const defaultSlug = BLOG_ARTICLES[1]?.slug ?? BLOG_ARTICLES[0]?.slug ?? '';

  if (cleanPath === '/services') {
    return {
      page: 'services',
      category: 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath === '/portfolio') {
    return {
      page: 'portfolio',
      category: 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath.startsWith('/work/')) {
    const workSlug = cleanPath.replace('/work/', '');
    return {
      page: 'portfolio',
      category: 'marketing',
      articleSlug: defaultSlug,
      workSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath === '/about') {
    return {
      page: 'about',
      category: 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath === '/contact') {
    return {
      page: 'contact',
      category: 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath === '/privacy-policy') {
    return {
      page: 'privacy-policy',
      category: 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath === '/terms') {
    return {
      page: 'terms',
      category: 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath === '/disclaimer') {
    return {
      page: 'disclaimer',
      category: 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath === '/blog') {
    return {
      page: 'blog',
      category: 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath.startsWith('/blog/category/')) {
    const rawCat = cleanPath.replace('/blog/category/', '') as BlogCategoryId;
    const validCats: BlogCategoryId[] = [
      'all',
      'marketing',
      'web-dev',
      'branding',
      'video',
    ];
    return {
      page: 'blog-category',
      category: validCats.includes(rawCat) ? rawCat : 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const found = BLOG_ARTICLES.find((a) => a.slug === slug);
    return {
      page: 'blog-post',
      category: found?.category ?? 'marketing',
      articleSlug: slug || defaultSlug,
      sourceParam,
      searchQueryParam,
      serviceParam,
    };
  }

  return {
    page: 'home',
    category: 'marketing',
    articleSlug: defaultSlug,
    sourceParam,
    searchQueryParam,
    serviceParam,
  };
}

function truncateAtWord(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen - 1);
  const lastSpace = slice.lastIndexOf(' ');
  const trimmed = lastSpace > 18 ? slice.slice(0, lastSpace) : slice;
  return `${trimmed.replace(/[,:;—–-]+$/, '')}…`;
}

function buildBlogArticlePageTitle(article: BlogArticle): string {
  const brandSuffix = ' | Web Cosmos';
  const maxBaseLen = 60 - brandSuffix.length;
  if (article.seoTitle) {
    return article.seoTitle.includes('Web Cosmos')
      ? truncateAtWord(article.seoTitle, 60)
      : `${truncateAtWord(article.seoTitle, maxBaseLen)}${brandSuffix}`;
  }
  const candidate =
    article.title.length <= maxBaseLen
      ? article.title
      : article.shortTitle && article.shortTitle.length < article.title.length
      ? article.shortTitle
      : article.title;
  return `${truncateAtWord(candidate, maxBaseLen)}${brandSuffix}`;
}

export function getSeoMetaForPath(
  fullPath: string,
  articles: BlogArticle[] = BLOG_ARTICLES
): PageSeoMeta {
  const parsed = parseLocationPath(fullPath);

  switch (parsed.page) {
    case 'services': {
      const title = 'Digital Agency Services in Lucknow & India | Web Cosmos';
      return {
        title,
        description:
          'Pan-India digital services from our Lucknow studio: website & mobile app development, UI/UX, landing pages, e-commerce, logo, packaging & merch design, Meta & Google Ads, SEO, GEO, SMM, Reels & motion graphics.',
        path: '/services',
        ogImage: DEFAULT_OG_IMAGE,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            getWebSiteSchema(),
            getOrganizationSchema(),
            {
              '@type': 'CollectionPage',
              '@id': `${SITE_URL}/services#webpage`,
              url: `${SITE_URL}/services`,
              name: title,
              description:
                'Full-service digital capabilities across web/app development, UI/UX, branding, packaging, merch, performance marketing, SEO, GEO, SMM, and video production.',
              isPartOf: { '@id': `${SITE_URL}/#website` },
              about: { '@id': `${SITE_URL}/#organization` },
              mainEntity: {
                '@type': 'ItemList',
                itemListElement: SERVICE_PILLARS_DETAIL.map((pillar, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  item: {
                    '@type': 'Service',
                    name: pillar.name,
                    description: pillar.summaryAnswer,
                    provider: { '@id': `${SITE_URL}/#organization` },
                    areaServed: 'India',
                  },
                })),
              },
            },
            getFaqSchema(AGENCY_FAQS),
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
            ]),
          ],
        },
      };
    }

    case 'portfolio': {
      const title = 'Portfolio & Case Studies | Web Cosmos Lucknow & India';
      return {
        title,
        description:
          'Explore Web Cosmos case studies across custom websites, mobile apps, UI/UX, D2C e-commerce, branding, Meta & Google Ads performance marketing, SEO, and launch video production.',
        path: '/portfolio',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            getWebSiteSchema(),
            {
              '@type': 'CollectionPage',
              '@id': `${SITE_URL}/portfolio#webpage`,
              name: title,
              url: `${SITE_URL}/portfolio`,
              description:
                'Client case studies in branding, web & mobile engineering, performance marketing, and video production.',
              isPartOf: { '@id': `${SITE_URL}/#website` },
              about: { '@id': `${SITE_URL}/#organization` },
            },
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Portfolio', path: '/portfolio' },
            ]),
          ],
        },
      };
    }

    case 'about': {
      const title = 'About Web Cosmos — Lucknow & Pan-India Digital Agency';
      return {
        title,
        description:
          'Headquartered in Vrindavan Colony, Lucknow, Web Cosmos unites web & mobile developers, UI/UX & packaging designers, Meta/Google Ads & SEO/GEO strategists, and video editors for clients Pan-India.',
        path: '/about',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            getWebSiteSchema(),
            getOrganizationSchema(),
            {
              '@type': 'AboutPage',
              '@id': `${SITE_URL}/about#webpage`,
              url: `${SITE_URL}/about`,
              name: title,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              mainEntity: { '@id': `${SITE_URL}/#organization` },
            },
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
            ]),
          ],
        },
      };
    }

    case 'contact': {
      const title = 'Contact Web Cosmos — Lucknow & Pan-India Agency';
      return {
        title,
        description:
          'Book a project consultation with Web Cosmos in Lucknow, India (serving Pan-India). Get a clear scope within 24 hours for websites, apps, branding, packaging, Meta/Google Ads, SEO/GEO, or video editing.',
        path: '/contact',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            getWebSiteSchema(),
            getOrganizationSchema(),
            {
              '@type': 'ContactPage',
              '@id': `${SITE_URL}/contact#webpage`,
              name: title,
              url: `${SITE_URL}/contact`,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              mainEntity: { '@id': `${SITE_URL}/#organization` },
            },
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Contact', path: '/contact' },
            ]),
          ],
        },
      };
    }

    case 'privacy-policy':
      return {
        title: 'Privacy Policy — Web Cosmos (webcosmos.co.in)',
        description:
          'Privacy Policy for Web Cosmos (webcosmos.co.in) detailing contact data usage, analytics, and Google AdSense / DoubleClick cookie disclosures.',
        path: '/privacy-policy',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: 'Privacy Policy — Web Cosmos',
              url: `${SITE_URL}/privacy-policy`,
              description:
                'Privacy Policy for Web Cosmos (webcosmos.co.in) detailing contact data usage, analytics, and Google AdSense / DoubleClick cookie disclosures.',
            },
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Privacy Policy', path: '/privacy-policy' },
            ]),
          ],
        },
      };

    case 'terms':
      return {
        title: 'Terms & Conditions — Web Cosmos',
        description:
          'Terms and Conditions governing use of webcosmos.co.in, editorial content licensing, and Web Cosmos agency engagements.',
        path: '/terms',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: 'Terms & Conditions — Web Cosmos',
              url: `${SITE_URL}/terms`,
              description:
                'Terms and Conditions governing use of webcosmos.co.in, editorial content licensing, and Web Cosmos agency engagements.',
            },
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Terms & Conditions', path: '/terms' },
            ]),
          ],
        },
      };

    case 'disclaimer':
      return {
        title: 'Disclaimer — Web Cosmos',
        description:
          'Editorial, performance metrics, external links, and Google AdSense advertising disclosures for Web Cosmos (webcosmos.co.in).',
        path: '/disclaimer',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              name: 'Disclaimer — Web Cosmos',
              url: `${SITE_URL}/disclaimer`,
              description:
                'Editorial, performance metrics, external links, and Google AdSense advertising disclosures for Web Cosmos (webcosmos.co.in).',
            },
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Disclaimer', path: '/disclaimer' },
            ]),
          ],
        },
      };

    case 'blog': {
      const title = 'Blog — Web, SEO, GEO & Growth Playbooks | Web Cosmos';
      return {
        title,
        description:
          'Actionable playbooks from Web Cosmos (Lucknow & Pan-India) on web & mobile engineering, technical SEO, GEO, Meta & Google Ads attribution, branding systems, and Reels/launch video.',
        path: '/blog',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            getWebSiteSchema(),
            {
              '@type': 'Blog',
              '@id': `${SITE_URL}/blog#blog`,
              name: title,
              url: `${SITE_URL}/blog`,
              inLanguage: 'en-IN',
              publisher: {
                '@id': `${SITE_URL}/#organization`,
              },
            },
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Editorial Blog', path: '/blog' },
            ]),
          ],
        },
      };
    }

    case 'blog-category': {
      const cat =
        BLOG_CATEGORIES.find((c) => c.id === parsed.category) ??
        BLOG_CATEGORIES[0];
      const title =
        cat.id === 'all'
          ? 'All Articles & Playbooks — Web Cosmos Blog'
          : `${cat.label} — Web Cosmos Blog`;
      return {
        title,
        description: cat.description,
        path: `/blog/category/${cat.id}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            getWebSiteSchema(),
            {
              '@type': 'CollectionPage',
              name: title,
              url: `${SITE_URL}/blog/category/${cat.id}`,
              description: cat.description,
              isPartOf: { '@id': `${SITE_URL}/#website` },
            },
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Editorial Blog', path: '/blog' },
              { name: cat.label, path: `/blog/category/${cat.id}` },
            ]),
          ],
        },
      };
    }

    case 'blog-post': {
      const article =
        articles.find((a) => a.slug === parsed.articleSlug) ?? articles[0];
      return {
        title: buildBlogArticlePageTitle(article),
        description: article.seoDescription || article.excerpt,
        path: `/blog/${article.slug}`,
        ogType: 'article',
        ogImage: article.coverImage,
        jsonLd: getArticleSchema(article),
      };
    }

    case 'home':
    default: {
      const title = 'Web Cosmos — Digital Agency in Lucknow Serving Pan-India';
      return {
        title,
        description:
          'Lucknow-based digital agency serving Pan-India: website & mobile app development, UI/UX, landing pages, e-commerce, branding, logo, packaging & merch design, Meta & Google Ads, SEO, GEO, SMM, and Reels video editing.',
        path: '/',
        ogImage: DEFAULT_OG_IMAGE,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            getWebSiteSchema(),
            getOrganizationSchema(),
            {
              '@type': 'WebPage',
              '@id': `${SITE_URL}/#webpage`,
              url: `${SITE_URL}/`,
              name: title,
              isPartOf: { '@id': `${SITE_URL}/#website` },
              about: { '@id': `${SITE_URL}/#organization` },
              inLanguage: 'en-IN',
            },
            getFaqSchema(AGENCY_FAQS),
          ],
        },
      };
    }
  }
}
