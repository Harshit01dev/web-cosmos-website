export const SITE_URL = 'https://webcosmos.co.in';
export const SITE_NAME = 'Web Cosmos';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/showreel-landscape.jpg`;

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

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Web Cosmos',
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: DEFAULT_OG_IMAGE,
    email: 'contact@webcosmos.co.in',
    telephone: '+91-70074-01458',
    description:
      'Connect, Create, Thrive. Web Cosmos is a full-service digital agency in Lucknow, India uniting branding, web & app development, digital marketing, and video editing.',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'Maheshwari Enclave, near Vrindavan 6 Post Office, Vrindavan Yojna-1, Gopeshkunj, Sector 6C, Vrindavan Colony',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      postalCode: '226002',
      addressCountry: 'IN',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: 9,
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: [
      'https://share.google/BVj41tBfJ7LLY5PGI',
      'https://www.linkedin.com/company/web-cosmo',
      'https://www.instagram.com/webcosmos.co.in?jplx=MXFveHZvZ2duZzVlcQ==',
      'https://x.com/webcosmos_co_in',
      'https://youtube.com/@webcosmos?si=1qcnzGxBEZgfgTl0',
    ],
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
    '@type': 'BlogPosting',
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
    author: {
      '@type': 'Person',
      name: article.author.name,
      jobTitle: article.author.role,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Web Cosmos',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/logo.png`,
      },
    },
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
  setMeta('property', 'og:title', meta.title);
  setMeta('property', 'og:description', meta.description);
  setMeta('property', 'og:url', canonical);
  setMeta('property', 'og:type', meta.ogType ?? 'website');
  setMeta('property', 'og:image', ogImage);
  setMeta('property', 'og:site_name', SITE_NAME);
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
