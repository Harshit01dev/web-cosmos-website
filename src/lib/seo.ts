import {
  CONTACT_EMAIL,
  GMB_PROFILE,
  PAN_INDIA_HUBS,
  REVIEWS,
  SERVICE_PILLARS_DETAIL,
  type AgencyFaqItem,
} from '../data/agencyData';

export const SITE_URL = 'https://webcosmos.co.in';
export const SITE_NAME = 'Web Cosmos';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/showreel-landscape.jpg`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function buildCanonicalUrl(path: string): string {
  const clean = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${SITE_URL}${clean}`;
}

export function getWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    alternateName: ['webcosmos.co.in', 'Web Cosmos Lucknow'],
    description:
      'Lucknow-based full-service digital agency serving Pan-India across websites, mobile apps, UI/UX, branding, packaging, merch, performance marketing, SEO, GEO, and video editing.',
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/blog/category/all?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getOrganizationSchema() {
  const areaServed = [
    { '@type': 'Country', name: 'India' },
    { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
    ...PAN_INDIA_HUBS.map((hub) => ({
      '@type': 'City',
      name: hub.replace(/\s*\(Studio HQ\)$/, ''),
    })),
  ];

  const offerCatalogItems = SERVICE_PILLARS_DETAIL.map((pillar) => ({
    '@type': 'OfferCatalog',
    name: pillar.name,
    itemListElement: pillar.capabilities.map((cap) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: cap,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: 'India',
      },
    })),
  }));

  const verifiedReviews = REVIEWS.slice(0, 5).map((r) => ({
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: r.author,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: String(r.rating),
      bestRating: '5',
      worstRating: '1',
    },
    reviewBody: r.quote,
  }));

  return {
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Web Cosmos Digital Agency Lucknow',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/images/logo.png`,
    },
    image: DEFAULT_OG_IMAGE,
    email: CONTACT_EMAIL,
    telephone: '+91-70074-01458',
    priceRange: '$$',
    slogan: 'Connect, Create, Thrive',
    foundingLocation: {
      '@type': 'Place',
      name: 'Lucknow, Uttar Pradesh, India',
    },
    description:
      'Web Cosmos is a Lucknow-based full-service digital agency serving startups, D2C brands, and enterprises Pan-India across website & mobile app development, UI/UX, landing pages, e-commerce, branding, logo, graphic, packaging & merch design, Meta & Google Ads, SEO, GEO, SMM, and video editing.',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Maheshwari Enclave, near Vrindavan 6 Post Office, Vrindavan Yojna-1, Gopeshkunj, Sector 6C, Vrindavan Colony',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      postalCode: '226002',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 26.7810444,
      longitude: 80.9593503,
    },
    hasMap: GMB_PROFILE.mapsUrl,
    areaServed,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: CONTACT_EMAIL,
        telephone: '+91-70074-01458',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    knowsAbout: [
      'Website Design and Development',
      'Mobile App Design and Development',
      'UI/UX Design',
      'Landing Page Design',
      'E-commerce Website Development',
      'Brand Identity Design',
      'Logo Design',
      'Graphic Design',
      'Packaging Design',
      'Merchandise Design',
      'Performance Marketing',
      'Meta Ads',
      'Google Ads',
      'Search Engine Optimization (SEO)',
      'Generative Engine Optimization (GEO)',
      'Answer Engine Optimization (AEO)',
      'AI Optimization (AIO)',
      'Search Experience Optimization (SXO)',
      'Social Media Marketing (SMM)',
      'Video Editing',
      'Instagram Reels Editing',
      'YouTube Shorts Editing',
      'Motion Graphics',
      'Promotional Videos',
      'Product Showcase Videos',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Web Cosmos Pan-India Digital Agency Services',
      itemListElement: offerCatalogItems,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: GMB_PROFILE.rating,
      reviewCount: GMB_PROFILE.reviewCount,
      bestRating: '5',
      worstRating: '1',
    },
    review: verifiedReviews,
    sameAs: [
      GMB_PROFILE.shareUrl,
      'https://www.linkedin.com/company/web-cosmo',
      'https://www.instagram.com/webcosmos.co.in?jplx=MXFveHZvZ2duZzVlcQ==',
      'https://x.com/webcosmos_co_in',
      'https://youtube.com/@webcosmos?si=1qcnzGxBEZgfgTl0',
    ],
  };
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function getFaqSchema(faqs: AgencyFaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getArticleSchema(article: {
  title: string;
  excerpt: string;
  slug: string;
  coverImage: string;
  isoDate: string;
  categoryLabel: string;
  readMinutes: number;
  author: { name: string; role: string };
}) {
  const url = buildCanonicalUrl(`/blog/${article.slug}`);
  const imgUrl = article.coverImage.startsWith('http')
    ? article.coverImage
    : `${SITE_URL}${article.coverImage}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      getWebSiteSchema(),
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
        headline: article.title,
        description: article.excerpt,
        image: [imgUrl],
        datePublished: article.isoDate,
        dateModified: article.isoDate,
        articleSection: article.categoryLabel,
        timeRequired: `PT${article.readMinutes}M`,
        inLanguage: 'en-IN',
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
        author: {
          '@type': 'Person',
          name: article.author.name,
          jobTitle: article.author.role,
        },
        publisher: {
          '@id': `${SITE_URL}/#organization`,
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/images/logo.png`,
          },
        },
      },
      getBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Editorial Blog', path: '/blog' },
        { name: article.title, path: `/blog/${article.slug}` },
      ]),
    ],
  };
}

export function applyDocumentSeo(meta: PageSeoMeta): void {
  if (typeof document === 'undefined') return;

  const canonical = buildCanonicalUrl(meta.path);
  const ogImage = meta.ogImage
    ? meta.ogImage.startsWith('http')
      ? meta.ogImage
      : `${SITE_URL}${meta.ogImage}`
    : DEFAULT_OG_IMAGE;

  document.title = meta.title;

  const setMeta = (attr: 'name' | 'property', key: string, value: string) => {
    let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('name', 'description', meta.description);
  setMeta(
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:url', canonical);
  setMeta('property', 'og:type', meta.ogType ?? 'website');
  setMeta('property', 'og:image', ogImage);
  setMeta('property', 'og:site_name', SITE_NAME);
  setMeta('property', 'og:locale', 'en_IN');
  setMeta('name', 'twitter:card', 'summary_large_image');
  setMeta('name', 'twitter:title', meta.title);
  setMeta('name', 'twitter:description', meta.description);
  setMeta('name', 'twitter:image', ogImage);

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonical);

  const jsonLdId = 'webcosmos-jsonld';
  let script = document.getElementById(jsonLdId) as HTMLScriptElement | null;
  if (meta.jsonLd) {
    if (!script) {
      script = document.createElement('script');
      script.id = jsonLdId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(meta.jsonLd);
  } else if (script) {
    script.remove();
  }
}
