import fs from 'fs';
import path from 'path';

// Sitemap generator — every indexable route, clean priority tiers,
// blog lastmod from the post's real publish date.
//
// Deliberately excluded (non-indexable):
//   /thank-you  — post-conversion page
//   /404        — not-found page
//   /bangladesh — redirect to /fcommerce
//   /videos     — redirect to /projects
//   *           — catch-all 404

const BASE_URL = 'https://cryptowebbuild.com';
const today = new Date().toISOString().split('T')[0];

// Routes are derived from App.tsx so a new indexable page can never be
// silently missing from the sitemap. Redirects and non-indexable pages
// are excluded explicitly.
const EXCLUDED = new Set(['/bangladesh', '/videos', '/thank-you', '*']);
const PRIORITY = {
  '/': ['1.0', 'weekly'],
  '/blog': ['0.8', 'weekly'],
  '/privacy': ['0.3', 'yearly'],
  '/terms': ['0.3', 'yearly'],
};
const appSource = fs.readFileSync(path.resolve('App.tsx'), 'utf-8');
const allRoutes = [...appSource.matchAll(/<Route\s+path="([^"]+)"/g)].map((m) => m[1]);
const staticRoutes = allRoutes
  .filter((route) => !EXCLUDED.has(route) && !route.startsWith('/blog/'))
  .map((route) => {
    const [priority, changefreq] = PRIORITY[route] || [
      route.startsWith('/services/') || route.startsWith('/tools/') ? '0.9' : '0.7',
      'monthly',
    ];
    return [route, priority, changefreq];
  });

// Blog posts from data/blogPosts.ts — slug + real publish date per entry.
const blogPostsPath = path.resolve('data/blogPosts.ts');
let blogRoutes = [];

try {
  const content = fs.readFileSync(blogPostsPath, 'utf-8');
  // Each entry: slug: '...' ... date: 'Dec 12, 2026' (date follows slug)
  const entryRegex = /slug:\s*['"]([^'"]+)['"][\s\S]*?date:\s*['"]([^'"]+)['"]/g;
  let match;

  while ((match = entryRegex.exec(content)) !== null) {
    const [, slug, dateStr] = match;
    const parsed = new Date(dateStr);
    const lastmod = Number.isNaN(parsed.getTime())
      ? today
      : parsed.toISOString().split('T')[0];
    blogRoutes.push({ route: `/blog/${slug}`, lastmod });
  }

  console.log(`✅ Found ${blogRoutes.length} blog posts.`);
} catch (error) {
  console.error('❌ Error reading blogPosts.ts:', error);
  blogRoutes = [];
}

const urls = [
  ...staticRoutes.map(([route, priority, changefreq]) => ({
    route,
    priority,
    changefreq,
    lastmod: today,
  })),
  ...blogRoutes.map(({ route, lastmod }) => ({
    route,
    priority: '0.7',
    changefreq: 'monthly',
    lastmod,
  })),
];

// Dedupe defensively, keep first occurrence.
const seen = new Set();
const uniqueUrls = urls.filter(({ route }) => {
  if (seen.has(route)) return false;
  seen.add(route);
  return true;
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls
  .map(
    ({ route, priority, changefreq, lastmod }) => `  <url>
    <loc>${BASE_URL}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

const publicDir = path.resolve('public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap);
console.log(
  `✅ Sitemap generated: ${uniqueUrls.length} URLs (${staticRoutes.length} static + ${blogRoutes.length} blog).`,
);
