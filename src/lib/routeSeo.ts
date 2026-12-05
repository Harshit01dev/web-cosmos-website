import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  type BlogArticle,
  type BlogCategoryId,
} from '../data/blogData';
import {
  DEFAULT_OG_IMAGE,
  getArticleSchema,
  getOrganizationSchema,
  SITE_URL,
  type PageSeoMeta,
} from './seo';

export type ActivePage =
  | 'home'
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
}

export function parseLocationPath(fullPath: string): ParsedRoute {
  const [rawPathname, rawSearch = ''] = fullPath.split('?');
  const cleanPath =
    rawPathname.length > 1 ? rawPathname.replace(/\/+$/, '') : rawPathname || '/';
  const params = new URLSearchParams(rawSearch);
  const sourceParam = params.get('source');

  const defaultSlug = BLOG_ARTICLES[1]?.slug ?? BLOG_ARTICLES[0]?.slug ?? '';

  if (cleanPath === '/portfolio') {
    return { page: 'portfolio', category: 'marketing', articleSlug: defaultSlug, sourceParam };
  }
  if (cleanPath.startsWith('/work/')) {
    const workSlug = cleanPath.replace('/work/', '');
    return {
      page: 'portfolio',
      category: 'marketing',
      articleSlug: defaultSlug,
      workSlug,
      sourceParam,
    };
  }
  if (cleanPath === '/about') {
    return { page: 'about', category: 'marketing', articleSlug: defaultSlug, sourceParam };
  }
  if (cleanPath === '/contact') {
    return { page: 'contact', category: 'marketing', articleSlug: defaultSlug, sourceParam };
  }
  if (cleanPath === '/privacy-policy') {
    return { page: 'privacy-policy', category: 'marketing', articleSlug: defaultSlug, sourceParam };
  }
  if (cleanPath === '/terms') {
    return { page: 'terms', category: 'marketing', articleSlug: defaultSlug, sourceParam };
  }
  if (cleanPath === '/disclaimer') {
    return { page: 'disclaimer', category: 'marketing', articleSlug: defaultSlug, sourceParam };
  }
  if (cleanPath === '/blog') {
    return { page: 'blog', category: 'marketing', articleSlug: defaultSlug, sourceParam };
  }
  if (cleanPath.startsWith('/blog/category/')) {
    const rawCat = cleanPath.replace('/blog/category/', '') as BlogCategoryId;
    const validCats: BlogCategoryId[] = ['all', 'marketing', 'web-dev', 'branding', 'video'];
    return {
      page: 'blog-category',
      category: validCats.includes(rawCat) ? rawCat : 'marketing',
      articleSlug: defaultSlug,
      sourceParam,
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
    };
  }

  return {
    page: 'home',
    category: 'marketing',
    articleSlug: defaultSlug,
    sourceParam,
  };
}

export function getSeoMetaForPath(
  fullPath: string,
  articles: BlogArticle[] = BLOG_ARTICLES
): PageSeoMeta {
  const parsed = parseLocationPath(fullPath);

  switch (parsed.page) {
    case 'portfolio':
      return {
        title: 'Selected Work & Case Studies — Web Cosmos',
        description:
          'Explore selected Web Cosmos client transformations across branding, Next.js web & app engineering, paid growth, and launch video production.',
        path: '/portfolio',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Web Cosmos Portfolio',
          url: `${SITE_URL}/portfolio`,
          description:
            'Client case studies in branding, web engineering, digital marketing, and video production.',
        },
      };

    case 'about':
      return {
        title: 'About Web Cosmos — Digital Agency in Lucknow, India',
        description:
          'Learn about Web Cosmos, a full-service digital agency in Lucknow, India uniting branding, web & app engineering, digital marketing, and video editing.',
        path: '/about',
        jsonLd: getOrganizationSchema(),
      };

    case 'contact':
      return {
        title: 'Contact Web Cosmos — Start a Project',
        description:
          'Start a project or book a consultation with Web Cosmos in Lucknow, India. Expect a detailed response within 24 hours (Mon–Fri).',
        path: '/contact',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Web Cosmos',
          url: `${SITE_URL}/contact`,
        },
      };

    case 'privacy-policy':
      return {
        title: 'Privacy Policy — Web Cosmos (webcosmos.co.in)',
        description:
          'Privacy Policy for Web Cosmos (webcosmos.co.in) detailing contact data usage, analytics, and Google AdSense / DoubleClick cookie disclosures.',
        path: '/privacy-policy',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy — Web Cosmos',
          url: `${SITE_URL}/privacy-policy`,
          description:
            'Privacy Policy for Web Cosmos (webcosmos.co.in) detailing contact data usage, analytics, and Google AdSense / DoubleClick cookie disclosures.',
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
          '@type': 'WebPage',
          name: 'Terms & Conditions — Web Cosmos',
          url: `${SITE_URL}/terms`,
          description:
            'Terms and Conditions governing use of webcosmos.co.in, editorial content licensing, and Web Cosmos agency engagements.',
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
          '@type': 'WebPage',
          name: 'Disclaimer — Web Cosmos',
          url: `${SITE_URL}/disclaimer`,
          description:
            'Editorial, performance metrics, external links, and Google AdSense advertising disclosures for Web Cosmos (webcosmos.co.in).',
        },
      };

    case 'blog':
      return {
        title: 'Editorial Blog — Web Engineering, SEO & Growth | Web Cosmos',
        description:
          'Actionable playbooks from Web Cosmos on Next.js architecture, server-side paid attribution, design systems, technical SEO, and launch video.',
        path: '/blog',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Web Cosmos Editorial Blog',
          url: `${SITE_URL}/blog`,
          publisher: {
            '@type': 'Organization',
            name: 'Web Cosmos',
            url: SITE_URL,
          },
        },
      };

    case 'blog-category': {
      const cat =
        BLOG_CATEGORIES.find((c) => c.id === parsed.category) ??
        BLOG_CATEGORIES[0];
      return {
        title: `${cat.label} Articles — Web Cosmos Blog`,
        description: cat.description,
        path: `/blog/category/${cat.id}`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `${cat.label} — Web Cosmos Blog`,
          url: `${SITE_URL}/blog/category/${cat.id}`,
          description: cat.description,
        },
      };
    }

    case 'blog-post': {
      const article =
        articles.find((a) => a.slug === parsed.articleSlug) ?? articles[0];
      return {
        title: article.seoTitle
          ? `${article.seoTitle} — Web Cosmos`
          : `${article.title} — Web Cosmos`,
        description: article.seoDescription || article.excerpt,
        path: `/blog/${article.slug}`,
        ogType: 'article',
        ogImage: article.coverImage,
        jsonLd: getArticleSchema(article),
      };
    }

    case 'home':
    default:
      return {
        title: 'Web Cosmos — Editorial Digital Agency | Connect, Create, Thrive',
        description:
          'Connect, Create, Thrive. Web Cosmos unites branding, website and app development, digital marketing, and video editing for ambitious founders.',
        path: '/',
        ogImage: DEFAULT_OG_IMAGE,
        jsonLd: getOrganizationSchema(),
      };
  }
}
