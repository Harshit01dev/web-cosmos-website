import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import matter from 'gray-matter';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const BLOG_CONTENT_DIR = path.join(ROOT_DIR, 'src', 'content', 'blog');
const SITE_URL = 'https://webcosmos.co.in';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHeadTags(seo) {
  const canonical =
    seo.path === '/'
      ? `${SITE_URL}/`
      : `${SITE_URL}${seo.path.replace(/\/+$/, '')}`;
  const ogImage = seo.ogImage
    ? seo.ogImage.startsWith('http')
      ? seo.ogImage
      : `${SITE_URL}${seo.ogImage}`
    : `${SITE_URL}/images/showreel-landscape.jpg`;

  const tags = [
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType || 'website')}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta property="og:site_name" content="Web Cosmos" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  ];

  if (seo.jsonLd) {
    tags.push(
      `<script id="webcosmos-jsonld" type="application/ld+json">${JSON.stringify(
        seo.jsonLd
      )}</script>`
    );
  }

  return tags.join('\n    ');
}

function readMarkdownMetaMap() {
  const map = new Map();
  if (!fs.existsSync(BLOG_CONTENT_DIR)) return map;
  for (const file of fs.readdirSync(BLOG_CONTENT_DIR)) {
    if (!file.endsWith('.md')) continue;
    const raw = fs.readFileSync(path.join(BLOG_CONTENT_DIR, file), 'utf8');
    const parsed = matter(raw);
    const slug = parsed.data.slug || file.replace(/\.md$/i, '');
    map.set(`/blog/${slug}`, {
      lastmod: parsed.data.isoDate || new Date().toISOString().slice(0, 10),
    });
  }
  return map;
}

function resolveServerEntryPath() {
  const directCandidates = [
    path.join(SSR_DIR, 'entry-server.js'),
    path.join(SSR_DIR, 'entry-server.mjs'),
  ];
  for (const candidate of directCandidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  // Fallback: inspect dist-ssr and dist-ssr/assets for hashed Vite SSR output (e.g. entry-server-<hash>.js)
  const searchDirs = [SSR_DIR, path.join(SSR_DIR, 'assets')];
  for (const dir of searchDirs) {
    if (!fs.existsSync(dir)) continue;
    const match = fs
      .readdirSync(dir)
      .sort()
      .find((file) => /^entry-server(?:-[^.]+)?\.(?:m?js)$/.test(file));
    if (match) {
      return path.join(dir, match);
    }
  }

  throw new Error(
    `Could not locate SSR entry module inside ${SSR_DIR}. Expected entry-server.js or assets/entry-server-*.js.`
  );
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');

  const serverEntryPath = resolveServerEntryPath();
  console.log(`Using SSR entry: ${path.relative(ROOT_DIR, serverEntryPath)}`);
  const serverEntry = await import(pathToFileURL(serverEntryPath).href);

  const routes = serverEntry.getAllStaticRoutes();
  const markdownMeta = readMarkdownMetaMap();
  const today = new Date().toISOString().slice(0, 10);

  for (const route of routes) {
    const { html: appHtml, seo } = serverEntry.render(route);
    const seoTags = buildSeoHeadTags(seo);

    let pageHtml = template
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`)
      .replace(
        /<meta\s+name=["']description["'][^>]*>/i,
        `<meta name="description" content="${escapeHtml(seo.description)}" />`
      )
      .replace('</head>', `    ${seoTags}\n  </head>`)
      .replace(
        '<div id="root"></div>',
        `<div id="root" data-ssr-route="${escapeHtml(route)}">${appHtml}</div>`
      );

    const cleanRoute = route.replace(/^\//, '');
    const outPath =
      route === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, cleanRoute, 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');

    // Also write sibling `<route>.html` so clean URLs without trailing slash
    // (e.g. `/privacy-policy`, `/blog`) resolve directly without SPA `/` fallback.
    if (route !== '/') {
      const siblingHtmlPath = path.join(DIST_DIR, `${cleanRoute}.html`);
      fs.mkdirSync(path.dirname(siblingHtmlPath), { recursive: true });
      fs.writeFileSync(siblingHtmlPath, pageHtml, 'utf8');
    }

    console.log(`Prerendered: ${route} -> ${path.relative(ROOT_DIR, outPath)}`);
  }

  // Generate dist/sitemap.xml
  const sitemapEntries = routes.map((route) => {
    const loc = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;
    const lastmod = markdownMeta.get(route)?.lastmod || today;
    const priority =
      route === '/'
        ? '1.0'
        : route === '/services' || route === '/blog' || route === '/portfolio'
        ? '0.9'
        : route.startsWith('/blog/') && !route.startsWith('/blog/category/')
        ? '0.8'
        : '0.7';
    const changefreq = route.startsWith('/blog') ? 'weekly' : 'monthly';
    return [
      '  <url>',
      `    <loc>${escapeHtml(loc)}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      '  </url>',
    ].join('\n');
  });

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  // Generate dist/robots.txt (preserving open search & AI answer engine discovery)
  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: ChatGPT-User',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `# AI/LLM entity index: ${SITE_URL}/llms.txt`,
    `# Full services dossier: ${SITE_URL}/llms-full.txt`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');

  // Clean up temporary SSR build folder
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`Generated sitemap.xml (${routes.length} URLs) and robots.txt`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
