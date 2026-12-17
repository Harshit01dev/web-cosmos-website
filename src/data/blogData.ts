export type BlogCategoryId = 'all' | 'marketing' | 'web-dev' | 'branding' | 'video';

export type BlogTopicId =
  | 'all'
  | 'attribution'
  | 'seo'
  | 'paid'
  | 'cro'
  | 'vitals'
  | 'architecture'
  | 'systems'
  | 'motion';

export interface BlogHeading {
  id: string;
  text: string;
}

export interface BlogAuthor {
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: Exclude<BlogCategoryId, 'all'>;
  categoryLabel: string;
  topic: Exclude<BlogTopicId, 'all'>;
  topicLabel: string;
  title: string;
  shortTitle?: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  coverCaption: string;
  author: BlogAuthor;
  date: string;
  isoDate: string;
  order: number;
  readMinutes: number;
  reads: number;
  featured: boolean;
  trending: boolean;
  playbookBadge?: string;
  seoTitle?: string;
  seoDescription?: string;
  content: string;
  headings: BlogHeading[];
}

export interface BlogCategoryMeta {
  id: BlogCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

const AUTHORS: Record<string, BlogAuthor> = {
  arjun: {
    name: 'Arjun Rao',
    role: 'Principal Systems Architect at Web Cosmos',
    avatar: '/images/avatar-arjun.jpg',
    bio: 'Arjun oversees frontend architecture, technical SEO engineering, and conversion-first web platforms for growth-stage startups and enterprise teams at Web Cosmos.',
  },
  sofia: {
    name: 'Sofia Chen',
    role: 'Lead Growth Strategist at Web Cosmos',
    avatar: '/images/avatar-sofia.jpg',
    bio: 'Sofia leads paid acquisition, server-side analytics, and conversion experimentation at Web Cosmos, helping B2B SaaS and consumer brands turn ad spend into measurable pipeline.',
  },
  david: {
    name: 'David Kim',
    role: 'Head of Brand Systems at Web Cosmos',
    avatar: '/images/avatar-david.jpg',
    bio: 'David directs visual identity, design token systems, and editorial UX patterns across Web Cosmos client engagements.',
  },
};

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function parseFrontmatter(raw: string): {
  data: Record<string, string | number | boolean>;
  content: string;
} {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, content: normalized.trim() };
  }
  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { data: {}, content: normalized.trim() };
  }

  const headerBlock = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5).trim();
  const data: Record<string, string | number | boolean> = {};

  for (const line of headerBlock.split('\n')) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    let val = line.slice(colon + 1).trim();

    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1).replace(/\\"/g, '"');
      data[key] = val;
    } else if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else if (val !== '' && !Number.isNaN(Number(val))) {
      data[key] = Number(val);
    } else {
      data[key] = val;
    }
  }

  return { data, content: body };
}

export function extractH2Headings(markdown: string): BlogHeading[] {
  const headings: BlogHeading[] = [];
  let inCodeFence = false;
  for (const line of markdown.split('\n')) {
    if (line.trim().startsWith('```')) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;
    const match = /^##\s+(.+)$/.exec(line.trim());
    if (match) {
      const text = match[1].trim();
      headings.push({ id: slugifyHeading(text), text });
    }
  }
  return headings;
}

const rawPosts = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const BLOG_ARTICLES: BlogArticle[] = Object.entries(rawPosts)
  .map(([filePath, raw]) => {
    const { data, content } = parseFrontmatter(raw);
    const fallbackSlug =
      filePath.split('/').pop()?.replace(/\.md$/i, '') ?? 'article';
    const slug = String(data.slug || fallbackSlug);
    const authorKey = String(data.authorId || 'arjun');
    const author = AUTHORS[authorKey] ?? AUTHORS.arjun;

    return {
      id: String(data.id || slug),
      slug,
      category: (data.category as Exclude<BlogCategoryId, 'all'>) || 'marketing',
      categoryLabel: String(data.categoryLabel || 'DIGITAL MARKETING & SEO'),
      topic: (data.topic as Exclude<BlogTopicId, 'all'>) || 'seo',
      topicLabel: String(data.topicLabel || 'EDITORIAL'),
      title: String(data.title || slug),
      shortTitle: data.shortTitle ? String(data.shortTitle) : undefined,
      excerpt: String(data.excerpt || ''),
      coverImage: String(data.coverImage || '/images/blog-featured-saas.jpg'),
      coverAlt: String(data.coverAlt || String(data.title || 'Blog article')),
      coverCaption: String(data.coverCaption || ''),
      author,
      date: String(data.date || 'Dec 1, 2026'),
      isoDate: String(data.isoDate || '2026-12-01'),
      order: Number(data.order || 99),
      readMinutes: Number(data.readMinutes || 5),
      reads: Number(data.reads || 1000),
      featured: Boolean(data.featured),
      trending: Boolean(data.trending),
      playbookBadge: data.playbookBadge ? String(data.playbookBadge) : undefined,
      seoTitle: data.seoTitle ? String(data.seoTitle) : undefined,
      seoDescription: data.seoDescription ? String(data.seoDescription) : undefined,
      content,
      headings: extractH2Headings(content),
    };
  })
  .sort((a, b) => a.order - b.order);

const BLOG_CATEGORY_DEFINITIONS: BlogCategoryMeta[] = [
  {
    id: 'all',
    label: 'All Posts',
    shortLabel: 'All Posts',
    description:
      'Playbooks across web engineering, technical SEO, brand systems, and launch video production.',
  },
  {
    id: 'marketing',
    label: 'Performance Marketing & SEO',
    shortLabel: 'Digital Marketing & SEO',
    description:
      'Playbooks on server-side attribution, technical SEO, paid acquisition, and conversion-focused landing pages.',
  },
  {
    id: 'web-dev',
    label: 'Web & App Development',
    shortLabel: 'Web & App Development',
    description:
      'Architecture guides on Next.js rendering, B2B onboarding velocity, and sub-second Core Web Vitals.',
  },
  {
    id: 'branding',
    label: 'UI/UX & Branding',
    shortLabel: 'UI/UX & Branding',
    description:
      'Editorial design systems, tokenized typography, and multi-product visual identity sprints.',
  },
  {
    id: 'video',
    label: 'Video & Content',
    shortLabel: 'Video & Content',
    description:
      'Keynote launch films, modular vertical ad cutdowns, and motion-led storytelling.',
  },
];

export function getBlogCategories(
  articles: BlogArticle[] = BLOG_ARTICLES
): Array<BlogCategoryMeta & { count: number }> {
  return BLOG_CATEGORY_DEFINITIONS.map((cat) => ({
    ...cat,
    count:
      cat.id === 'all'
        ? articles.length
        : articles.filter((a) => a.category === cat.id).length,
  }));
}

export const BLOG_CATEGORIES = getBlogCategories(BLOG_ARTICLES);

export const ARCHIVE_TOPIC_CHIPS: { id: BlogTopicId; label: string }[] = [
  { id: 'all', label: 'All Topics' },
  { id: 'attribution', label: 'Attribution' },
  { id: 'seo', label: 'Technical SEO' },
  { id: 'paid', label: 'Paid Social' },
  { id: 'cro', label: 'CRO & Funnels' },
  { id: 'vitals', label: 'Core Web Vitals' },
];
