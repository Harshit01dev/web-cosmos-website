import type {
  DisciplineId,
  ProjectCaseStudy,
  ServiceChipName,
} from '../data/agencyData';
import {
  extractH2Headings,
  slugifyHeading,
  type BlogArticle,
  type BlogCategoryId,
  type BlogTopicId,
} from '../data/blogData';

const OS_API_BASE =
  import.meta.env.VITE_WC_OS_API_URL || 'http://localhost:5179';

export interface OsPortfolioItem {
  id: string;
  projectId?: string;
  slug?: string;
  title: string;
  clientBrandName?: string;
  servicePillar?: string;
  tags?: string[];
  summary?: string;
  metricsHighlight?: string;
  liveUrl?: string;
  image?: string;
  coverImage?: string;
  featured?: boolean;
  timeline?: string;
  challenge?: string;
  outcome?: string;
  pushedAt?: string;
  publicUrl?: string;
}

export interface OsBlogItem {
  id: string;
  title: string;
  slug?: string;
  excerpt?: string;
  content?: string;
  category?: string;
  tags?: string[];
  readTimeMinutes?: number;
  authorName?: string;
  authorRole?: string;
  authorAvatar?: string;
  coverImage?: string;
  coverAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  featured?: boolean;
  trending?: boolean;
  pushedAt?: string;
  publicUrl?: string;
}

export async function fetchLivePortfolio(): Promise<OsPortfolioItem[]> {
  const res = await fetch(`${OS_API_BASE}/api/public/portfolio`);
  if (!res.ok) {
    throw new Error(`Portfolio API returned ${res.status}`);
  }
  const data = await res.json();
  return data.portfolio || [];
}

export async function fetchLiveBlogs(): Promise<OsBlogItem[]> {
  const res = await fetch(`${OS_API_BASE}/api/public/blogs`);
  if (!res.ok) {
    throw new Error(`Blogs API returned ${res.status}`);
  }
  const data = await res.json();
  return data.blogs || [];
}

function mapDiscipline(pillar?: string): {
  discipline: DisciplineId;
  serviceChip: ServiceChipName;
  fallbackImage: string;
} {
  const normalized = (pillar || '').toLowerCase();
  if (normalized.includes('brand') || normalized.includes('design')) {
    if (normalized.includes('web') || normalized.includes('app')) {
      return {
        discipline: 'web-app',
        serviceChip: 'Website & App Dev',
        fallbackImage: '/images/case-velopay.jpg',
      };
    }
    return {
      discipline: 'branding',
      serviceChip: 'Branding & Design',
      fallbackImage: '/images/case-northstar.jpg',
    };
  }
  if (normalized.includes('video') || normalized.includes('content')) {
    return {
      discipline: 'video',
      serviceChip: 'Content & Video Editing',
      fallbackImage: '/images/case-kinetix.jpg',
    };
  }
  if (normalized.includes('web') || normalized.includes('app') || normalized.includes('dev')) {
    return {
      discipline: 'web-app',
      serviceChip: 'Website & App Dev',
      fallbackImage: '/images/case-velopay.jpg',
    };
  }
  return {
    discipline: 'marketing',
    serviceChip: 'Digital Marketing',
    fallbackImage: '/images/case-aura.jpg',
  };
}

function extractSlugFromPublicUrl(url: string | undefined, title: string): string {
  if (url) {
    try {
      const parsed = new URL(url, 'https://webcosmos.co.in');
      const segment = parsed.pathname.split('/').filter(Boolean).pop();
      if (segment) return segment;
    } catch {
      const segment = url.split('/').filter(Boolean).pop();
      if (segment) return segment;
    }
  }
  return slugifyHeading(title) || 'case-study';
}

function parsePortfolioMetrics(
  highlight: string | undefined,
  serviceChip: ServiceChipName
): { label: string; value: string }[] {
  const parts = (highlight || '')
    .split(/[•|]/)
    .map((p) => p.trim())
    .filter(Boolean);

  const items = parts.slice(0, 3).map((value, idx) => ({
    label: idx === 0 ? 'Key Impact' : idx === 1 ? 'Efficiency' : 'Outcome',
    value,
  }));

  if (items.length === 0) {
    items.push({ label: 'Discipline', value: serviceChip });
  }
  if (items.length < 3) {
    items.push({ label: 'Engagement', value: serviceChip });
  }
  return items.slice(0, 3);
}

export function mapOsPortfolioToCaseStudy(
  raw: OsPortfolioItem,
  index: number
): ProjectCaseStudy {
  const { discipline, serviceChip, fallbackImage } = mapDiscipline(
    raw.servicePillar
  );
  const slug =
    raw.slug || extractSlugFromPublicUrl(raw.publicUrl, raw.title);
  const client = raw.clientBrandName?.trim() || raw.title;
  const highlight = raw.metricsHighlight?.trim();
  const eyebrow = highlight
    ? `${serviceChip.toUpperCase()} • ${highlight.toUpperCase()}`
    : serviceChip.toUpperCase();
  const deliverables =
    raw.tags && raw.tags.length > 0 ? raw.tags : [serviceChip];
  const summary =
    raw.summary?.trim() ||
    `${client} launch delivered by Web Cosmos across ${deliverables.join(', ')}.`;

  return {
    id: raw.id || slug,
    slug,
    title: raw.title,
    client,
    discipline,
    serviceChip,
    eyebrow,
    summary,
    image: raw.image || raw.coverImage || fallbackImage,
    imageAlt: `${raw.title} — ${client}`,
    featuredOnHome: raw.featured !== false,
    homeColumn: index % 2 === 0 ? 'left' : 'right',
    timeline: raw.timeline || 'Client Sprint',
    deliverables,
    challenge:
      raw.challenge ||
      `${client} partnered with Web Cosmos to accelerate growth across ${deliverables.join(' and ')}.`,
    outcome:
      raw.outcome ||
      (highlight
        ? `Delivered ${summary} achieving ${highlight}.`
        : summary),
    metrics: parsePortfolioMetrics(highlight, serviceChip),
    liveUrl: raw.liveUrl,
    publicUrl: raw.publicUrl,
  };
}

export function mergePortfolioProjects(
  liveRaw: OsPortfolioItem[],
  fallback: ProjectCaseStudy[]
): ProjectCaseStudy[] {
  const mappedLive = liveRaw.map((item, idx) =>
    mapOsPortfolioToCaseStudy(item, idx)
  );
  const seen = new Set(mappedLive.map((p) => p.slug));
  const merged = [...mappedLive];
  for (const item of fallback) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      merged.push(item);
    }
  }
  return merged;
}

function mapBlogCategory(category?: string): {
  category: Exclude<BlogCategoryId, 'all'>;
  categoryLabel: string;
  fallbackCover: string;
} {
  const rawLabel = (category || 'Digital Marketing & SEO').trim();
  const lower = rawLabel.toLowerCase();
  if (lower.includes('web') || lower.includes('app') || lower.includes('dev')) {
    return {
      category: 'web-dev',
      categoryLabel: rawLabel.toUpperCase(),
      fallbackCover: '/images/blog-featured-saas.jpg',
    };
  }
  if (lower.includes('brand') || lower.includes('ui') || lower.includes('ux')) {
    return {
      category: 'branding',
      categoryLabel: rawLabel.toUpperCase(),
      fallbackCover: '/images/blog-design-system.jpg',
    };
  }
  if (lower.includes('video') || lower.includes('content') || lower.includes('reel')) {
    return {
      category: 'video',
      categoryLabel: rawLabel.toUpperCase(),
      fallbackCover: '/images/case-kinetix.jpg',
    };
  }
  return {
    category: 'marketing',
    categoryLabel: rawLabel.toUpperCase(),
    fallbackCover: '/images/blog-attribution.jpg',
  };
}

function inferBlogTopic(
  tags: string[] | undefined,
  category: Exclude<BlogCategoryId, 'all'>,
  title: string
): Exclude<BlogTopicId, 'all'> {
  const joined = `${(tags || []).join(' ')} ${title}`.toLowerCase();
  if (joined.includes('seo') || joined.includes('geo')) return 'seo';
  if (joined.includes('attribution')) return 'attribution';
  if (joined.includes('ads') || joined.includes('paid')) return 'paid';
  if (joined.includes('vital') || joined.includes('inp')) return 'vitals';
  if (joined.includes('video') || joined.includes('motion')) return 'motion';
  if (joined.includes('brand') || joined.includes('system')) return 'systems';
  if (category === 'web-dev') return 'architecture';
  if (category === 'branding') return 'systems';
  if (category === 'video') return 'motion';
  return 'cro';
}

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatUtcDate(pushedAt?: string): { date: string; isoDate: string } {
  const parsed = pushedAt ? new Date(pushedAt) : new Date();
  if (Number.isNaN(parsed.getTime())) {
    return { date: 'Dec 5, 2026', isoDate: '2026-12-05' };
  }
  const month = SHORT_MONTHS[parsed.getUTCMonth()];
  const day = parsed.getUTCDate();
  const year = parsed.getUTCFullYear();
  return {
    date: `${month} ${day}, ${year}`,
    isoDate: parsed.toISOString().slice(0, 10),
  };
}

export function mapOsBlogToArticle(raw: OsBlogItem, index: number): BlogArticle {
  const { category, categoryLabel, fallbackCover } = mapBlogCategory(
    raw.category
  );
  const slug =
    raw.slug || extractSlugFromPublicUrl(raw.publicUrl, raw.title);
  const content = raw.content?.trim() || raw.excerpt?.trim() || '';
  const { date, isoDate } = formatUtcDate(raw.pushedAt);
  const topic = inferBlogTopic(raw.tags, category, raw.title);
  const topicLabel = raw.tags?.[0]?.toUpperCase() || categoryLabel;
  const authorName = raw.authorName?.trim() || 'Web Cosmos Editorial';

  return {
    id: raw.id || slug,
    slug,
    category,
    categoryLabel,
    topic,
    topicLabel,
    title: raw.title,
    excerpt: raw.excerpt?.trim() || '',
    coverImage: raw.coverImage || fallbackCover,
    coverAlt: raw.coverAlt || raw.title,
    coverCaption: `${authorName} • ${raw.category || 'Web Cosmos Insights'}`,
    author: {
      name: authorName,
      role: raw.authorRole || 'Web Cosmos Agency Partner',
      avatar: raw.authorAvatar || '/images/avatar-arjun.jpg',
      bio: 'Publishing engineering, growth, and creative systems straight from Web Cosmos client sprints.',
    },
    date,
    isoDate,
    order: -(100 - index),
    readMinutes: raw.readTimeMinutes || 4,
    reads: 1200,
    featured: Boolean(raw.featured),
    trending: Boolean(raw.trending),
    playbookBadge: 'LIVE WEB COSMOS OS PLAYBOOK',
    seoTitle: raw.seoTitle,
    seoDescription: raw.seoDescription,
    content,
    headings: extractH2Headings(content),
  };
}

export function mergeBlogArticles(
  liveRaw: OsBlogItem[],
  fallback: BlogArticle[]
): BlogArticle[] {
  const mappedLive = liveRaw.map((item, idx) =>
    mapOsBlogToArticle(item, idx)
  );
  const seen = new Set(mappedLive.map((a) => a.slug));
  const merged = [...mappedLive];
  for (const item of fallback) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      merged.push(item);
    }
  }
  return merged;
}

export { OS_API_BASE };
