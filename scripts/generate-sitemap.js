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

// Static routes with priority tiers.
// [route, priority, changefreq]
const staticRoutes = [
  ['/', '1.0', 'weekly'],
  // Core offer pages
  ['/services/geo-ai-search-visibility', '0.9', 'monthly'],
  ['/services/async-ai-search-visibility-audit', '0.9', 'monthly'],
  ['/geo-sample-report', '0.8', 'monthly'],
  ['/tools/ai-visibility-checker', '0.9', 'monthly'],
  ['/services/ai-visibility-for-hvac', '0.8', 'monthly'],
  ['/services/ai-visibility-for-plumbers', '0.8', 'monthly'],
  ['/services/ai-visibility-for-dentists', '0.8', 'monthly'],
  ['/services', '0.9', 'monthly'],
  ['/pricing', '0.9', 'monthly'],
  ['/services/ai-automation', '0.8', 'monthly'],
  ['/services/ecommerce-development-bangladesh', '0.8', 'monthly'],
  ['/services/web3-development', '0.8', 'monthly'],
  ['/services/crypto-growth', '0.8', 'monthly'],
  ['/fcommerce', '0.8', 'monthly'],
  // Company / conversion
  ['/about', '0.8', 'monthly'],
  ['/projects', '0.8', 'monthly'],
  ['/contact', '0.8', 'monthly'],
  ['/blog', '0.8', 'weekly'],
  ['/faq', '0.7', 'monthly'],
  ['/justimagine', '0.7', 'monthly'],
  // Case studies / shipped products
  ['/clickrunclaw', '0.7', 'monthly'],
  ['/tokenlaunch', '0.6', 'monthly'],
  ['/memecoinsite', '0.6', 'monthly'],
  ['/shopfast', '0.6', 'monthly'],
  ['/autogithub', '0.6', 'monthly'],
  ['/gigasolana', '0.6', 'monthly'],
  ['/newsphotocard', '0.6', 'monthly'],
  ['/nexusweb3', '0.6', 'monthly'],
  ['/auracommerce', '0.6', 'monthly'],
  ['/apexagency', '0.6', 'monthly'],
  ['/vanguardsaas', '0.6', 'monthly'],
  ['/solananft', '0.6', 'monthly'],
  // Legal
  ['/privacy', '0.3', 'yearly'],
  ['/terms', '0.3', 'yearly'],
];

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
