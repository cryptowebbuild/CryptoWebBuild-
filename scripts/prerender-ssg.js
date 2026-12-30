import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://cryptowebbuild.com';
const DIST_DIR = path.resolve('dist');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

const MONTH_MAP = {
  jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
  jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
};

function toIsoDate(dateStr = '') {
  const s = String(dateStr).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const m = s.match(/^([A-Za-z]{3})\s+(\d{1,2}),?\s+(\d{4})$/);
  if (m) {
    const mon = MONTH_MAP[m[1].toLowerCase()];
    if (mon) return `${m[3]}-${mon}-${m[2].padStart(2, '0')}`;
  }
  const ts = Date.parse(`${s} UTC`);
  if (!Number.isNaN(ts)) return new Date(ts).toISOString().slice(0, 10);
  return '2026-11-10';
}

// Read static routes & blog post slugs
const staticRoutes = [
  '/',
  '/about',
  '/services',
  '/pricing',
  '/services/web3-development',
  '/services/crypto-growth',
  '/services/ai-automation',
  '/services/ecommerce-development-bangladesh',
  '/services/geo-ai-search-visibility',
  '/services/async-ai-search-visibility-audit',
  '/geo-sample-report',
  '/tools/ai-visibility-checker',
  '/services/ai-visibility-for-hvac',
  '/services/ai-visibility-for-plumbers',
  '/services/ai-visibility-for-dentists',
  '/fcommerce',
  '/projects',
  '/justimagine',
  '/blog',
  '/contact',
  '/thank-you',
  '/404',
  '/faq',
  '/privacy',
  '/terms',
  // Case Studies
  '/tokenlaunch',
  '/memecoinsite',
  '/shopfast',
  '/autogithub',
  '/gigasolana',
  '/newsphotocard',
  '/nexusweb3',
  '/auracommerce',
  '/apexagency',
  '/vanguardsaas',
  '/solananft',
  '/clickrunclaw',
];

const SERVICE_LINKS = [
  { href: '/services/ecommerce-development-bangladesh', label: '1-Click E-Commerce Development' },
  { href: '/fcommerce', label: 'Bangladesh 1-Click F-Commerce Engine' },
  { href: '/services/web3-development', label: 'Full-Stack Web & Web3 Development' },
  { href: '/services/crypto-growth', label: '100/100 Technical SEO & Growth' },
  { href: '/services/ai-automation', label: 'RAG AI Agents & Automation' },
  { href: '/services/geo-ai-search-visibility', label: 'GEO / AI Search Visibility Diagnostic ($149, no call)' },
  { href: '/services/async-ai-search-visibility-audit', label: 'Async AI Search Visibility Audit for US Home Service Businesses ($149, no call)' },
  { href: '/tools/ai-visibility-checker', label: 'Free AI Visibility Checker for Local Businesses' },
  { href: '/services/ai-visibility-for-hvac', label: 'AI Visibility for HVAC Companies' },
  { href: '/services/ai-visibility-for-plumbers', label: 'AI Visibility for Plumbers' },
  { href: '/services/ai-visibility-for-dentists', label: 'AI Visibility for Dentists' },
];

const CASE_STUDY_LINKS = [
  { href: '/auracommerce', label: 'Edel Bangladesh Luxury Storefront' },
  { href: '/clickrunclaw', label: 'ClickRunClaw 24/7 Cloud SaaS' },
  { href: '/shopfast', label: 'ShopFast Headless Storefront' },
  { href: '/vanguardsaas', label: 'Vanguard Python/Django Financial SaaS' },
  { href: '/autogithub', label: 'AutoGit Edge Deployer' },
  { href: '/tokenlaunch', label: 'SolNova Presale Protocol' },
  { href: '/apexagency', label: 'Apex Digital Agency B2B Funnel' },
  { href: '/nexusweb3', label: 'Nexus Web3 Staking Dashboard' },
  { href: '/solananft', label: 'SolMint Solana NFT Marketplace' },
  { href: '/newsphotocard', label: 'News Photo Card Canvas Studio' },
  { href: '/gigasolana', label: '$GIGA Solana Portal' },
  { href: '/memecoinsite', label: 'BNB Quack Inu Gamified Portal' },
];

// Extract blog posts cleanly via deterministic JS evaluation (handles quotes/newlines safely)
const blogPostsPath = path.resolve('data/blogPosts.ts');
let blogPosts = [];

try {
  const content = fs.readFileSync(blogPostsPath, 'utf-8');
  const jsCode =
    content
      .replace(/export\s+interface\s+BlogPost\s*\{[\s\S]*?\}/, '')
      .replace(/export\s+const\s+blogPosts\s*:\s*BlogPost\[\]\s*=/, 'const blogPosts =') +
    '\nreturn blogPosts;';
  const parsedPosts = new Function(jsCode)();
  if (!Array.isArray(parsedPosts) || parsedPosts.length === 0) {
    throw new Error('Parsed blogPosts array is empty');
  }
  blogPosts = parsedPosts.map((p) => ({
    id: p.id || p.slug,
    slug: p.slug,
    title: p.title || '',
    description: p.excerpt || '',
    date: p.date || '2026-11-10',
    category: p.category || 'Engineering',
    image: p.image || `${BASE_URL}/hero-avatar.webp`,
    keywords: Array.isArray(p.keywords) ? p.keywords : [],
  }));
  console.log(`✅ SSG Parser extracted ${blogPosts.length} blog posts cleanly from data/blogPosts.ts`);
} catch (e) {
  console.error('❌ Could not parse blog posts for SSG:', e.message);
  process.exit(1);
}

// Route metadata dictionary for pre-rendering
const routeMeta = {
  '/': {
    title: 'AI Visibility Diagnostic $149 | CryptoWebBuild',
    description: '$149 AI Visibility Diagnostic for local service businesses — by email, no call. Free AI Visibility Checker, plus fast websites by Shagar Ahmed. No guarantee of AI citations or rankings.',
    h1: 'Does AI recommend your business — or your competitor?',
  },
  '/about': {
    title: 'About Shagar Ahmed | Lead Full-Stack Architect',
    description: 'Meet Shagar Ahmed, Principal Full-Stack Engineer behind CryptoWebBuild. Building 0.4s Next.js and Python/Django platforms with 50/50 terms.',
    h1: 'Direct Principal Engineering by Shagar Ahmed',
  },
  '/services': {
    title: 'Engineering Services | CryptoWebBuild',
    description: 'Sub-second web development, 100/100 Technical SEO, and 24/7 autonomous WhatsApp automation systems engineered by Shagar Ahmed.',
    h1: 'Production Engineering Services & Architectures',
  },
  '/services/ecommerce-development-bangladesh': {
    title: '1-Click E-Commerce Website Development | CryptoWebBuild',
    description: 'Custom 0.4s Next.js e-commerce websites with 1-click bKash/Stripe checkout, Steadfast courier sync, and Server-Side Meta CAPI.',
    h1: '1-Click E-Commerce Website Development & Courier Automation',
  },
  '/fcommerce': {
    title: '১-ক্লিক ওয়েবসাইট ও কুরিয়ার অটোমেশন | CryptoWebBuild',
    description: 'ফেসবুক ইনবক্সের ঝামেলা বাদ দিয়ে ০.৪ সেকেন্ড গতির নেক্সট.জেএস ওয়েবসাইট, ১-ক্লিক বিকাশ/ক্যাশ অন ডেলিভারি এবং স্টেডফাস্ট/পাঠাও অটোমেশন।',
    h1: 'ফেসবুক ইনবক্সের প্যারা বাদ দিয়ে শুরু করুন ১-ক্লিক অর্ডার ওয়েবসাইট',
  },
  '/blog': {
    title: 'Web Engineering, SEO & AI Insights | CryptoWebBuild',
    description: 'Expert guides on full-stack Next.js & Python web architecture, Technical SEO, 24/7 AI automation workflows, and sub-second e-commerce engineering.',
    h1: 'Insights from the Codebase: Engineering, SEO & AI Guides',
  },
  '/memecoinsite': {
    title: 'Meme Coin Website Design | BNB Quack Inu Case Study',
    description: 'Case study: Engineering a gamified, sub-second Web3 meme coin landing page on BNB Chain with spin-to-win utility, animations, and mobile-first speed.',
    h1: 'BNB Quack Inu — Gamified Viral Web3 Launch Case Study',
  },
  '/gigasolana': {
    title: 'Viral Meme Coin Design | $GIGA Solana Case Study',
    description: 'Case study: Building a cult-following Solana token portal with an interactive Moon Math market-cap calculator, neon dark mode, and sub-second routing.',
    h1: '$GIGA Solana — Cult Brand & Moon Math Portal Case Study',
  },
  '/newsphotocard': {
    title: 'News Photo Card Generator | Client-Side Canvas SaaS',
    description: 'Case study: Building a zero-server React and HTML5 Canvas social media news card generator for digital publishers with instant client-side export.',
    h1: 'News Photo Card Studio — Client-Side Canvas SaaS Case Study',
  },
  '/nexusweb3': {
    title: 'Nexus Web3 Protocol | DeFi Staking Dashboard UI',
    description: 'Case study: Designing and engineering a sub-second Web3 staking and DeFi analytics dashboard with real-time on-chain wallet telemetry and multi-chain UI.',
    h1: 'Nexus Web3 Protocol — DeFi Staking Dashboard Case Study',
  },
  '/apexagency': {
    title: 'Apex Digital Agency | B2B Technical SEO Case Study',
    description: 'Case study: Engineering a 100/100 Google PageSpeed B2B corporate portfolio and programmatic Schema.org SEO funnel that doubled inbound enterprise leads.',
    h1: 'Apex Digital Agency — 100/100 PageSpeed B2B Funnel Case Study',
  },
  '/solananft': {
    title: 'SolMint | High-Performance Solana NFT Marketplace',
    description: 'Case study: Engineering a sub-0.6s Solana NFT collectibles marketplace with optimistic UI updates, edge image optimization, and seamless wallet signing.',
    h1: 'SolMint — Sub-Second Solana NFT Marketplace Case Study',
  },
  '/thank-you': {
    title: 'Message Received — Thank You | CryptoWebBuild',
    description: 'Thank you for contacting CryptoWebBuild. Principal Full-Stack Engineer Shagar Ahmed has received your brief and will respond within 24 hours.',
    h1: 'Inquiry Received — Direct Response Within 24 Hours',
    noIndex: true,
  },
  '/404': {
    title: '404 - Page Not Found | CryptoWebBuild',
    description: 'The requested page does not exist or has moved. Explore CryptoWebBuild full-stack web engineering, Technical SEO, and AI automation services.',
    h1: '404 — Page Not Found',
    noIndex: true,
  },
  '/services/ai-automation': {
    title: 'AI Automation & 24/7 Agent Systems | CryptoWebBuild',
    description: 'Custom RAG AI agents and autonomous WhatsApp/Telegram order pipelines deployed with zero vendor lock-in and high concurrency.',
    h1: 'Autonomous AI Agents & Business Workflow Automation',
  },
  '/services/crypto-growth': {
    title: '100/100 Technical SEO & Growth | CryptoWebBuild',
    description: 'Core Web Vitals domination, programmatic Schema.org JSON-LD, and sub-second speed optimization that double organic search rankings.',
    h1: 'Technical SEO Optimization & Google PageSpeed Domination',
  },
  '/services/web3-development': {
    title: 'Web3 & High-Performance Web Apps | CryptoWebBuild',
    description: 'High-speed React & Next.js full-stack applications with sub-second asset loads, wallet bridges, and rock-solid smart contract UI.',
    h1: 'Full-Stack Web3 & Enterprise Web Application Engineering',
  },
  '/projects': {
    title: 'Verified Case Studies & Portfolio | CryptoWebBuild',
    description: 'Inspect live production platforms: Edel Bangladesh, ClickRunClaw (own product), ShopFast, Vanguard SaaS, and AutoGit DevOps.',
    h1: 'Shipped Systems & Verified Production Deployments',
  },
  '/justimagine': {
    title: 'Just Imagine Heating case study | CryptoWebBuild',
    description: 'A 20-page local service site for a Gas Safe heating and plumbing engineer in Rugby: six services, eight area pages, FAQs, and a call-first conversion funnel.',
    h1: 'Just Imagine Heating: built to turn local searches into calls.',
  },
  '/contact': {
    title: 'Claim 48-Hour Prototype | CryptoWebBuild',
    description: 'Start your project with Principal Engineer Shagar Ahmed. 48-hour live staging prototype. Pay 50% only after live testing.',
    h1: 'Claim Your 48-Hour Live Staging Prototype',
  },
  '/services/geo-ai-search-visibility': {
    title: 'GEO Diagnostic $149 — AI Search Visibility | CryptoWebBuild',
    description: 'Why does AI recommend your competitor? $149 written GEO diagnostic for local service businesses: 20 buyer prompts logged, competitor citation log, website/GBP/schema audit, prioritized fixes. Implementation $599, deep $999, monitoring $149/month. By email, no call needed. No guarantee of citations or rankings.',
    h1: 'Why does AI recommend your competitor instead of you?',
  },
  '/services/async-ai-search-visibility-audit': {
    title: 'Async AI Search Visibility Audit for US Home Services — $149, No Call | CryptoWebBuild',
    description: 'Async AI search visibility audit for US home service businesses: a no-call, under-$150 ($149) written audit for plumbers, HVAC and other trades. 20 buyer prompts logged, competitor citation log, website/GBP/schema audit, prioritized fixes by email. No guarantee of citations or rankings.',
    h1: 'Async AI search visibility audit for US home service businesses',
  },
  '/tools/ai-visibility-checker': {
    title: 'Free AI Visibility Checker | CryptoWebBuild',
    description: 'Free AI Visibility Prompt Checker: generate 20 buyer prompts for your local business, test them in ChatGPT and Gemini, and see if AI recommends you. No signup, no call.',
    h1: 'Free AI Visibility Checker for Local Businesses',
  },
  '/services/ai-visibility-for-hvac': {
    title: "AI Visibility for HVAC Companies | CryptoWebBuild",
    description: "AI visibility for HVAC companies: check whether ChatGPT and Google AI recommend your heating and cooling business, then fix what stops them. Free checker, $149 email-only audit, no call.",
    h1: "AI Visibility for HVAC Companies",
  },
  '/services/ai-visibility-for-plumbers': {
    title: "AI Visibility for Plumbers | CryptoWebBuild",
    description: "AI visibility for plumbers: see whether ChatGPT and Google AI recommend your plumbing business for leaks, drains, and emergencies. Free checker, $149 email-only audit, no call.",
    h1: "AI Visibility for Plumbers",
  },
  '/services/ai-visibility-for-dentists': {
    title: "AI Visibility for Dentists | CryptoWebBuild",
    description: "AI visibility for dentists: check whether ChatGPT and Google AI recommend your dental clinic to nearby patients. Free checker, $149 email-only audit, no call, no guarantee claims.",
    h1: "AI Visibility for Dentists",
  },
  '/geo-sample-report': {
    title: 'Sample GEO Diagnostic Report | CryptoWebBuild',
    description: 'Labelled sample GEO diagnostic built from public evidence only — entity ambiguity, hours conflicts, buyer-prompt test design, prioritized fixes. Not a client result. Diagnostic $149 by email, no call.',
    h1: 'Sample GEO Diagnostic — Ellis Air Conditioning & Heating, Dallas TX',
  },
  '/pricing': {
    title: 'Pricing and Instant Estimate | CryptoWebBuild',
    description: 'Module pricing in USD and BDT for Next.js storefronts, checkout, Django, SEO, and automation. GEO diagnostic $149, implementation $599, deep $999, monitoring $149/month. Fixed quote after written scope confirmation by email — no call needed.',
    h1: 'Price it before you talk to me.',
  },
  '/faq': {
    title: 'Frequently Asked Questions | CryptoWebBuild',
    description: 'Answers on 50/50 milestone payments, 48-hour prototypes, 100% source code handover, and sub-second Next.js architecture.',
    h1: 'Frequently Asked Questions & 50/50 Milestone Terms',
  },
  '/privacy': {
    title: 'Privacy Policy | CryptoWebBuild',
    description: 'CryptoWebBuild privacy practices, zero third-party ad tracking, data handling policies, and strict client code confidentiality standards.',
    h1: 'Privacy Policy & Data Security',
  },
  '/terms': {
    title: 'Terms of Service | CryptoWebBuild',
    description: 'CryptoWebBuild service agreement, 50/50 payment milestones, and 100% intellectual property code ownership handover.',
    h1: 'Terms of Service & Engagement Terms',
  },
  '/clickrunclaw': {
    title: 'ClickRunClaw Case Study | Own Automation Product',
    description: 'How Shagar Ahmed architected ClickRunClaw.com — our own enquiry-to-CRM automation product (new; no client results claimed).',
    h1: 'ClickRunClaw: Our Own Enquiry-to-CRM Automation Product',
  },
  '/auracommerce': {
    title: 'Edel Bangladesh Case Study | 1-Click Luxury Store',
    description: 'How Shagar Ahmed built the Edel Bangladesh sample storefront with 1-click bKash checkout (no sales results claimed).',
    h1: 'Edel Bangladesh: 1-Click Luxury Storefront & Courier Sync',
  },
  '/shopfast': {
    title: 'ShopFast Case Study | 100/100 Speed Storefront',
    description: 'Migrating legacy WooCommerce to a sub-second Next.js storefront, cutting mobile load time from 4.8s to 0.4s with 1-click checkout.',
    h1: 'ShopFast: Sub-Second Headless E-Commerce Storefront',
  },
  '/vanguardsaas': {
    title: 'Vanguard SaaS Case Study | Python Django Analytics',
    description: 'High-concurrency B2B analytics platform querying 10M+ rows with <50ms API response built with Python, Django REST, and PostgreSQL.',
    h1: 'Vanguard: High-Concurrency Python/Django Analytics SaaS',
  },
  '/autogithub': {
    title: 'AutoGit Case Study | Edge DevOps Engine',
    description: 'Client-side DevOps engine deploying repositories directly from browser via GitHub REST API and Cloudflare Edge caching.',
    h1: 'AutoGit: Zero-CLI Browser DevOps & Edge Deployment Engine',
  },
  '/tokenlaunch': {
    title: 'SolNova Protocol Case Study | Solana Presale Hub',
    description: 'Real-time Solana presale aggregation dashboard with Phantom/Solflare wallet sync, live RPC telemetry, and on-chain verification.',
    h1: 'SolNova: Real-Time Solana Presale & Staking Dashboard',
  },
};

// Pull readable headings and paragraphs out of a post's TSX so crawlers that
// do not execute JavaScript still receive the article body.
const BLOG_DIR = path.resolve('pages/blog');

const decodeEntities = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"')
    .replace(/&rsquo;/g, "'")
    .replace(/&rarr;/g, '->')
    .replace(/&middot;/g, '-');

const stripTags = (value) => value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

function findPostSource(slug) {
  try {
    for (const file of fs.readdirSync(BLOG_DIR)) {
      if (!file.endsWith('.tsx')) continue;
      const source = fs.readFileSync(path.join(BLOG_DIR, file), 'utf-8');
      if (source.includes(`canonical="/blog/${slug}"`)) return source;
    }
  } catch (error) {
    return null;
  }
  return null;
}

function extractArticleBlocks(source) {
  if (!source) return [];
  const start = source.indexOf('<BlogPostLayout');
  const end = source.lastIndexOf('</BlogPostLayout>');
  if (start === -1 || end === -1) return [];

  let body = source.slice(start, end);
  const openTagEnd = body.indexOf('>');
  if (openTagEnd === -1) return [];
  body = body.slice(openTagEnd + 1);
  body = body.replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ');

  const blocks = [];
  const pattern = /<(h2|h3|p|li)\b[^>]*>([\s\S]*?)<\/\1>/g;
  let match;
  while ((match = pattern.exec(body)) !== null) {
    const tag = match[1];
    let inner = match[2]
      .replace(/\{' '\}/g, ' ')
      .replace(/\{`[^`]*`\}/g, ' ')
      .replace(/\{[a-zA-Z0-9_.]+\}/g, ' ');
    if (/[{}]/.test(inner)) continue;
    const text = decodeEntities(stripTags(inner));
    if (!text) continue;
    if (tag !== 'h2' && tag !== 'h3' && text.length < 45) continue;
    if (text.length > 900) continue;
    blocks.push({ tag, text });
    if (blocks.length >= 140) break;
  }
  return blocks;
}

function renderArticleBlocks(blocks) {
  if (!blocks || blocks.length < 3) return '';

  // Drop headings that are followed by another heading or nothing at all.
  const cleaned = blocks.filter((block, index) => {
    if (block.tag !== 'h2' && block.tag !== 'h3') return true;
    const next = blocks[index + 1];
    return Boolean(next) && next.tag !== 'h2' && next.tag !== 'h3';
  });

  if (cleaned.length < 3) return '';

  const parts = [];
  let listBuffer = [];

  const flushList = () => {
    if (listBuffer.length === 0) return;
    parts.push(
      `<ul class="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">${listBuffer
        .map((item) => `<li>${item}</li>`)
        .join('')}</ul>`
    );
    listBuffer = [];
  };

  cleaned.forEach((block) => {
    const text = escapeHtml(block.text);
    if (block.tag === 'li') {
      listBuffer.push(text);
      return;
    }

    flushList();

    if (block.tag === 'h2') {
      parts.push(`<h2 class="font-display text-2xl font-bold text-slate-900 dark:text-white mt-8">${text}</h2>`);
    } else if (block.tag === 'h3') {
      parts.push(`<h3 class="font-display text-xl font-bold text-slate-900 dark:text-white mt-6">${text}</h3>`);
    } else {
      parts.push(`<p class="text-slate-600 dark:text-slate-300 leading-relaxed">${text}</p>`);
    }
  });

  flushList();

  return `<section class="mt-8 space-y-4" aria-label="Article summary">${parts.join('\n            ')}</section>`;
}


const runSSG = () => {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('❌ dist directory not found. Please run vite build first.');
    process.exit(1);
  }

  const baseHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    console.error('❌ dist/index.html not found.');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8');

  // Combine static routes and blog routes
  const allRoutes = [...staticRoutes];
  blogPosts.forEach((post) => {
    allRoutes.push(`/blog/${post.slug}`);
    
    // Keep the authored title complete. Google truncates visually; a broken
    // "How to..." or "&..." in the static head is worse than a long title.
    let smartTitle = post.title;
    if (smartTitle.length + 18 <= 60) {
      smartTitle = `${smartTitle} | CryptoWebBuild`;
    }

    // Keep the authored description complete for the same reason.
    const smartDesc = (post.description || 'In-depth guide by Shagar Ahmed on sub-second web architecture, technical SEO, and conversion engineering.').trim();

    routeMeta[`/blog/${post.slug}`] = {
      title: smartTitle,
      description: smartDesc,
      h1: post.title,
      isArticle: true,
      image: post.image && post.image.startsWith('http')
        ? post.image
        : `${BASE_URL}${post.image && post.image.startsWith('/') ? post.image : '/og-default.png?v=20261217'}`,
    };
  });

  console.log(`🚀 Pre-rendering static HTML for ${allRoutes.length} routes...`);

  let preRenderedCount = 0;

  allRoutes.forEach((route) => {
    const meta = routeMeta[route] || {
      title: 'Sub-Second Web Engineering | CryptoWebBuild',
      description: 'Sub-second Next.js storefronts, Django backends, and technical SEO. Public builds, public numbers, and full source handover by Shagar Ahmed.',
      h1: 'Sub-Second Web & Full-Stack Engineering Studio',
    };

    // Ensure title <= 60 chars
    let pageTitle = meta.title;
    if (pageTitle.length > 60) {
      pageTitle = pageTitle.substring(0, 57) + '...';
    }

    // Ensure description is 120-155 chars
    let pageDesc = meta.description;
    const fullDesc = pageDesc;
    if (pageDesc.length > 155) {
      pageDesc = pageDesc.substring(0, 152) + '...';
    }

    const canonicalUrl = `${BASE_URL}${route === '/' ? '/' : route}`;
    const safeTitle = escapeHtml(pageTitle);
    const safeDesc = escapeHtml(pageDesc);
    const safeFullDesc = escapeHtml(fullDesc);
    const safeH1 = escapeHtml(meta.h1 || pageTitle);

    const isBlogIndex = route === '/blog';
    const isBlogPost = route.startsWith('/blog/') && route !== '/blog';
    const currentPostIndex = isBlogPost ? blogPosts.findIndex((p) => `/blog/${p.slug}` === route) : -1;
    const matchedPost = currentPostIndex >= 0 ? blogPosts[currentPostIndex] : null;

    let extraLinksSection = '';
    if (isBlogIndex) {
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">All Engineering, SEO &amp; AI Guides (${blogPosts.length})</h2>
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            ${blogPosts.map((p) => `<li><a href="/blog/${escapeHtml(p.slug)}" class="text-indigo-600 dark:text-indigo-400 hover:underline">${escapeHtml(p.title)}</a></li>`).join('\n            ')}
          </ul>
        </section>`;
    } else if (isBlogPost && blogPosts.length > 1) {
      const relatedPosts = [];
      for (let offset = 1; offset <= Math.min(4, blogPosts.length - 1); offset++) {
        relatedPosts.push(blogPosts[(currentPostIndex + offset) % blogPosts.length]);
      }
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Related Engineering Guides</h2>
          <ul class="space-y-2 text-sm">
            ${relatedPosts.map((p) => `<li><a href="/blog/${escapeHtml(p.slug)}" class="text-indigo-600 dark:text-indigo-400 hover:underline">${escapeHtml(p.title)}</a></li>`).join('\n            ')}
            <li><a href="/blog" class="font-bold hover:underline">Browse All ${blogPosts.length} Engineering Articles →</a></li>
          </ul>
        </section>`;
    } else if (route === '/services/geo-ai-search-visibility' || route === '/services/async-ai-search-visibility-audit' || route === '/pricing' || route === '/geo-sample-report' || route === '/tools/ai-visibility-checker' || route === '/services/ai-visibility-for-hvac' || route === '/services/ai-visibility-for-plumbers' || route === '/services/ai-visibility-for-dentists') {
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10 space-y-4">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white">GEO / AI Search Visibility — pricing</h2>
          <ul class="space-y-2 text-sm">
            <li><strong>GEO Diagnostic — $149</strong> (credited toward implementation within 14 days): 20 buyer prompts logged, competitor mention/citation log, website/Google Business Profile/schema audit, prioritized fix list.</li>
            <li><strong>GEO Implementation — $599</strong>: one location, up to 10 priority pages.</li>
            <li><strong>GEO Deep + Monitoring Start — $999</strong>: up to 40 prompts, up to 20 priority pages.</li>
            <li><strong>GEO Monitoring — $149/month</strong>: monthly retest, cancel anytime.</li>
          </ul>
          <p class="text-sm">Website module prices: Next.js storefront/web app $450 (BDT 54,000), 1-click checkout $250 (BDT 30,000), Django API $400 (BDT 48,000), technical SEO and GEO $200 (BDT 24,000), WhatsApp automation $300 (BDT 36,000), single landing page $350-550 (BDT 42,000-66,000). Estimate until scope is confirmed in writing.</p>
          <p class="text-sm">No call needed — everything by email: <a href="mailto:hello@cryptowebbuild.com" class="font-bold underline">hello@cryptowebbuild.com</a>. No guarantee of AI citations, rankings, traffic or revenue.</p>
          <p class="text-sm"><a href="/services/async-ai-search-visibility-audit" class="font-bold underline">Async AI visibility audit for US home services</a> · <a href="/services/geo-ai-search-visibility" class="font-bold underline">GEO service page</a> · <a href="/geo-sample-report" class="font-bold underline">Sample GEO report (labelled sample, not a client result)</a> · <a href="/pricing" class="font-bold underline">Pricing</a></p>
        </section>`;
    } else if (route === '/about' || route === '/faq' || route === '/contact') {
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10 space-y-4">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white">How working with CryptoWebBuild works</h2>
          <p class="text-sm">CryptoWebBuild is run by Shagar Ahmed. The $149 AI Visibility Diagnostic for local service businesses is written and delivered by email, no call: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, prioritized fix list, credited toward implementation within 14 days. No guarantee of AI citations, rankings, traffic or revenue.</p>
          <p class="text-sm">Start free with the <a href="/tools/ai-visibility-checker" class="font-bold underline">free AI Visibility Checker</a>, read the <a href="/geo-sample-report" class="font-bold underline">labelled sample report</a> (sample, not a client result), or email <a href="mailto:hello@cryptowebbuild.com?subject=AUDIT" class="font-bold underline">AUDIT to hello@cryptowebbuild.com</a>. Website builds: written scope by email, staging build to test on your own device, final 50% only after testing, repository handover at launch.</p>
          <p class="text-sm"><a href="/services/async-ai-search-visibility-audit" class="font-bold underline">Async AI visibility audit for US home services</a> · <a href="/pricing" class="font-bold underline">Pricing</a> · <a href="/contact" class="font-bold underline">Contact</a></p>
        </section>`;
    } else if (route === '/projects') {
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Verified Production Case Studies</h2>
          <ul class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
            ${CASE_STUDY_LINKS.map((c) => `<li><a href="${c.href}" class="text-indigo-600 dark:text-indigo-400 hover:underline">${escapeHtml(c.label)}</a></li>`).join('\n            ')}
          </ul>
        </section>`;
    } else if (route === '/') {
      const recentPosts = blogPosts.slice(0, 6);
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10 space-y-6">
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Your customers ask Google and AI first</h2>
            <p class="text-sm">CryptoWebBuild helps local service businesses get found on Google and in AI answers like ChatGPT and Gemini — with SEO that brings clients, fast websites, and fixes for the errors quietly costing you calls. When a pipe bursts or a tooth hurts, people no longer flip through directories. They search Google, check the map, and increasingly ask ChatGPT or Gemini who to call. If your website is slow, thin, or invisible to AI crawlers, that customer calls your competitor — not because your work is worse, but because you were not in the answer. Most local business websites lose clients silently: missing service pages, wrong hours, no reviews strategy, technical errors nobody told the owner about. We find those leaks, show you the evidence, and fix them in order of impact.</p>
            <p class="text-sm">By email or WhatsApp. No sales calls. No ranking guarantees — clear evidence, clear prices.</p>
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Three services, one goal — more clients</h2>
            <h3 class="font-bold">SEO that brings clients</h3>
            <p class="text-sm">Local SEO and Google visibility: service pages that match what customers search, Google Business Profile consistency, reviews and local signals, technical fixes. We sell visibility and calls, not reports. <a href="/services" class="font-bold underline">Explore services</a></p>
            <h3 class="font-bold">AI visibility (GEO)</h3>
            <p class="text-sm">We check whether ChatGPT, Gemini and Perplexity can find and recommend your business, then fix the blockers: crawler access, llms.txt, structured data, and answer-ready content. Start with the $149 AI Visibility Diagnostic, credited toward implementation. <a href="/services/geo-ai-search-visibility" class="font-bold underline">AI search visibility service</a></p>
            <h3 class="font-bold">Websites &amp; fixes</h3>
            <p class="text-sm">Fast, mobile-first websites for local businesses, and repair of existing sites: speed, broken pages, wrong information, contact forms that lose leads. <a href="/contact" class="font-bold underline">Talk about your website</a></p>
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Check your site free, in one minute</h2>
            <p class="text-sm">We built free tools so you can see the problems yourself before paying anyone: the Free Website Audit Tool (29 real checks on your homepage — SEO, technical health and AI visibility), the AI Visibility Checker (20 buyer questions to test in ChatGPT and Gemini), and 50+ free tools on tools.cryptowebbuild.com. No signup. The same checks we run for clients.</p>
            <p class="text-sm"><a href="https://tools.cryptowebbuild.com/website-audit-checker/" class="font-bold underline">Run the free website audit</a> · <a href="/tools/ai-visibility-checker" class="font-bold underline">Free AI Visibility Checker</a></p>
            <img src="/og-default.png" alt="Free website audit tool report showing SEO and AI visibility scores for a local business website" loading="lazy" />
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Simple process, everything in writing</h2>
            <ol class="space-y-2 text-sm">
              <li><strong>1. Free check</strong> — Run the audit tool or message us your website on WhatsApp.</li>
              <li><strong>2. Written diagnosis</strong> — You get the evidence: what is broken, what it costs you, what we fix first. For AI visibility, the $149 diagnostic goes deeper and is credited if you continue.</li>
              <li><strong>3. Fix &amp; build</strong> — We implement in priority order and show before/after proof.</li>
              <li><strong>4. Measure</strong> — Rankings, calls and AI mentions tracked; you see what changed. No lock-in, no calls required — everything by email or WhatsApp.</li>
            </ol>
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Built for local service businesses</h2>
            <p class="text-sm">Dentists, HVAC and plumbing companies, clinics, salons, restaurants and other local services — in Bangladesh and abroad. If your customers search before they call, visibility is your cheapest salesperson.</p>
            <img src="/hero-avatar.webp" alt="Shagar Ahmed, founder of CryptoWebBuild, reviewing a local SEO audit" loading="lazy" />
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Who is behind CryptoWebBuild?</h2>
            <p class="text-sm">CryptoWebBuild is led by Shagar Ahmed, founder and lead engineer. We build our own tools in public — the audit engine, AI visibility checker and 50+ free utilities — and use the same systems on client sites. Honest limits: we do not guarantee rankings or AI recommendations, because nobody controls Google or ChatGPT. What we guarantee is evidence, clear prices, and work you can verify.</p>
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
            <h3 class="font-bold">How much does it cost?</h3>
            <p class="text-sm">The free audit tool costs nothing. The AI Visibility Diagnostic is $149, credited toward implementation if you continue within 14 days. Website and SEO work is quoted in writing after diagnosis — no surprise bills.</p>
            <h3 class="font-bold">Do I need a call?</h3>
            <p class="text-sm">No. Everything runs by email or WhatsApp, with written evidence at each step.</p>
            <h3 class="font-bold">Can you guarantee first place on Google or ChatGPT?</h3>
            <p class="text-sm">No — and be careful with anyone who does. We fix the proven blockers and measure the change.</p>
            <h3 class="font-bold">My website already exists. Can you fix it instead of rebuilding?</h3>
            <p class="text-sm">Usually yes. Most sites lose clients from fixable issues: speed, missing pages, wrong hours, blocked AI crawlers.</p>
            <h3 class="font-bold">How fast will I see results?</h3>
            <p class="text-sm">Technical fixes can show in days; rankings and AI mentions typically move over weeks. We report what changed, honestly.</p>
            <h3 class="font-bold">Which businesses do you work with?</h3>
            <p class="text-sm">Local service businesses — dental, HVAC, plumbing, clinics and similar — in Bangladesh and internationally.</p>
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">See what your website is losing</h2>
            <p class="text-sm">Run the free audit, or send your website on WhatsApp and we will reply with the top issues we find. <a href="mailto:hello@cryptowebbuild.com" class="font-bold underline">hello@cryptowebbuild.com</a> · WhatsApp +880 1618-138820</p>
            <p class="text-sm"><a href="https://tools.cryptowebbuild.com/website-audit-checker/" class="font-bold underline">Run the free website audit</a> · <a href="https://wa.me/8801618138820" class="font-bold underline">WhatsApp us</a></p>
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-3">Core Engineering Tracks</h2>
            <ul class="flex flex-wrap gap-4 text-sm">
              ${SERVICE_LINKS.map((s) => `<li><a href="${s.href}" class="text-indigo-600 dark:text-indigo-400 hover:underline">${escapeHtml(s.label)}</a></li>`).join('\n              ')}
            </ul>
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-3">Featured Case Studies</h2>
            <ul class="flex flex-wrap gap-4 text-sm">
              ${CASE_STUDY_LINKS.map((c) => `<li><a href="${c.href}" class="hover:underline">${escapeHtml(c.label)}</a></li>`).join('\n              ')}
            </ul>
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-3">Latest Engineering Guides</h2>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              ${recentPosts.map((p) => `<li><a href="/blog/${escapeHtml(p.slug)}" class="hover:underline">${escapeHtml(p.title)}</a></li>`).join('\n              ')}
            </ul>
          </div>
        </section>`;
    } else if (route === '/services') {
      const recentPosts = blogPosts.slice(0, 6);
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10 space-y-6">
          <div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-3">Core Engineering Tracks</h2>
            <ul class="flex flex-wrap gap-4 text-sm">
              ${SERVICE_LINKS.map((s) => `<li><a href="${s.href}" class="text-indigo-600 dark:text-indigo-400 hover:underline">${escapeHtml(s.label)}</a></li>`).join('\n              ')}
            </ul>
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-3">Featured Case Studies</h2>
            <ul class="flex flex-wrap gap-4 text-sm">
              ${CASE_STUDY_LINKS.map((c) => `<li><a href="${c.href}" class="hover:underline">${escapeHtml(c.label)}</a></li>`).join('\n              ')}
            </ul>
          </div>
          <div>
            <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-3">Latest Engineering Guides</h2>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              ${recentPosts.map((p) => `<li><a href="/blog/${escapeHtml(p.slug)}" class="hover:underline">${escapeHtml(p.title)}</a></li>`).join('\n              ')}
            </ul>
          </div>
        </section>`;
    }

    // Generate crawlable static pre-render shell inside <div id="root">
        const articleBlocksHtml =
      isBlogPost && matchedPost
        ? renderArticleBlocks(extractArticleBlocks(findPostSource(matchedPost.slug)))
        : '';

const crawlableShell = `
      <div id="ssg-prerender" class="max-w-7xl mx-auto px-6 py-12">
        <header class="border-b border-slate-200 dark:border-white/10 pb-6 mb-8 flex flex-wrap items-center justify-between gap-4">
          <a href="/" class="font-display font-black text-2xl tracking-tight text-slate-900 dark:text-white">
            CryptoWebBuild
          </a>
          <nav class="flex flex-wrap items-center gap-4 text-xs font-semibold" aria-label="Main Navigation">
            <a href="/services" class="hover:underline">Services</a>
            <a href="/services/web3-development" class="hover:underline">Full-Stack &amp; Web3</a>
            <a href="/services/crypto-growth" class="hover:underline">Technical SEO</a>
            <a href="/services/ai-automation" class="hover:underline">AI Automation</a>
            <a href="/services/ecommerce-development-bangladesh" class="hover:underline">1-Click E-Commerce</a>
            <a href="/services/geo-ai-search-visibility" class="hover:underline">GEO Diagnostic $149</a>
            <a href="/fcommerce" class="hover:underline">BD F-Commerce</a>
            <a href="/projects" class="hover:underline">Work</a>
            <a href="/blog" class="hover:underline">Blog</a>
            <a href="/about" class="hover:underline">About</a>
            <a href="/contact" class="hover:underline">Contact</a>
          </nav>
        </header>
        <main>
          <article class="space-y-6">
            <h1 class="font-display text-3xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight">
              ${safeH1}
            </h1>
            <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              ${safeFullDesc}
            </p>
            ${articleBlocksHtml}
            <div class="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-4 text-xs">
              <a href="https://wa.me/8801618138820" class="font-bold underline">WhatsApp: 01618-138820</a>
              <span>·</span>
              <a href="/services/geo-ai-search-visibility" class="font-bold underline">$149 GEO Diagnostic — by email, no call</a>
              <span>·</span>
              <a href="/contact" class="font-bold underline">Claim 48-Hour Staging Prototype (50/50 Terms)</a>
            </div>
            ${extraLinksSection}
          </article>
        </main>
        <footer class="mt-16 pt-8 border-t border-slate-200 dark:border-white/10 text-xs text-slate-500 flex flex-wrap justify-between gap-4">
          <p>© 2026 CryptoWebBuild. Principal Full-Stack Engineering by Shagar Ahmed.</p>
          <div class="flex flex-wrap gap-4">
            <a href="/services">Services</a>
            <a href="/projects">Case Studies</a>
            <a href="/blog">Blog</a>
            <a href="/about">About</a>
            <a href="/faq">FAQ</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/sitemap.xml">Sitemap</a>
          </div>
        </footer>
      </div>
    `;

    // Replace Title, Description, Canonical, and Root Content in base HTML
    let routeHtml = baseHtml;

    // Replace <title>
    routeHtml = routeHtml.replace(/<title>.*?<\/title>/i, `<title>${pageTitle}</title>`);

    // Replace meta description
    routeHtml = routeHtml.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
      `<meta name="description" content="${pageDesc}" />`
    );

    // Injected Canonical URL
    if (routeHtml.includes('<link rel="canonical"')) {
      routeHtml = routeHtml.replace(
        /<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i,
        `<link rel="canonical" href="${canonicalUrl}" />`
      );
    } else {
      routeHtml = routeHtml.replace(
        '</head>',
        `  <link rel="canonical" href="${canonicalUrl}" />\n  </head>`
      );
    }

    // Injected OpenGraph / Twitter tags
    routeHtml = routeHtml.replace(
      /<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:title" content="${pageTitle}" />`
    );
    routeHtml = routeHtml.replace(
      /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:description" content="${pageDesc}" />`
    );
    routeHtml = routeHtml.replace(
      /<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    // Per-page share image: blog posts use their own cover, not the generic default
    if (meta.image) {
      const ogImage = escapeHtml(meta.image);
      const ogType = meta.image.endsWith('.png') ? 'image/png' : 'image/webp';
      routeHtml = routeHtml
        .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${ogImage}" />`)
        .replace(/<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:type" content="${ogType}" />`)
        .replace(/<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:width" content="1200" />`)
        .replace(/<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:height" content="675" />`)
        .replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:alt" content="${safeTitle}" />`)
        .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${ogImage}" />`);
    }

    // Inject static crawlable shell inside #root
    routeHtml = routeHtml.replace('<div id="root"></div>', `<div id="root">${crawlableShell}</div>`);

    // Enforce HTML-escaped metadata with data-rh="true" so react-helmet-async reconciles without DOM duplicates
    routeHtml = routeHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(/<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i, `<meta data-rh="true" name="description" content="${safeDesc}" />`)
      .replace(/<meta\s+property="og:type"\s+content="([^"]*)"\s*\/?>/i, `<meta data-rh="true" property="og:type" content="$1" />`)
      .replace(/<meta\s+property="og:site_name"\s+content="([^"]*)"\s*\/?>/i, `<meta data-rh="true" property="og:site_name" content="$1" />`)
      .replace(/<meta\s+property="og:image"\s+content="([^"]*)"\s*\/?>/i, `<meta data-rh="true" property="og:image" content="$1" />`)
      .replace(/<meta\s+name="twitter:card"\s+content="([^"]*)"\s*\/?>/i, `<meta data-rh="true" name="twitter:card" content="$1" />`)
      .replace(/<meta\s+name="twitter:site"\s+content="([^"]*)"\s*\/?>/i, `<meta data-rh="true" name="twitter:site" content="$1" />`)
      .replace(/<meta\s+name="twitter:image"\s+content="([^"]*)"\s*\/?>/i, `<meta data-rh="true" name="twitter:image" content="$1" />`)
      .replace(/<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i, `<meta data-rh="true" property="og:title" content="${safeTitle}" />`)
      .replace(/<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i, `<meta data-rh="true" property="og:description" content="${safeDesc}" />`)
      .replace(/<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/?>/i, `<meta data-rh="true" property="og:url" content="${canonicalUrl}" />`)
      .replace(/<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i, `<meta data-rh="true" name="twitter:title" content="${safeTitle}" />`)
      .replace(/<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i, `<meta data-rh="true" name="twitter:description" content="${safeDesc}" />`);

    if (meta.noIndex) {
      routeHtml = routeHtml.replace(/<link\s+[^>]*rel="canonical"[\s\S]*?\/>/gi, '');
      routeHtml = routeHtml.replace(/<meta\s+[^>]*name="robots"[\s\S]*?\/>/gi, '');
      routeHtml = routeHtml.replace(/<\/head>/i, `  <meta data-rh="true" name="robots" content="noindex, nofollow" />\n</head>`);
    } else {
      const hasCanon = /<link\s+[^>]*rel="canonical"/i.test(routeHtml);
      if (hasCanon) {
        routeHtml = routeHtml.replace(/<link\s+[^>]*rel="canonical"\s+href="[\s\S]*?"\s*\/?>/i, `<link data-rh="true" rel="canonical" href="${canonicalUrl}" />`);
      } else {
        routeHtml = routeHtml.replace(/<\/head>/i, `  <link data-rh="true" rel="canonical" href="${canonicalUrl}" />\n  <meta data-rh="true" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />\n</head>`);
      }
    }

    if (route === '/fcommerce') {
      routeHtml = routeHtml.replace('<html lang="en"', '<html lang="bn"');
    }

    if (!meta.noIndex && !/<meta[^>]+name="robots"/i.test(routeHtml)) {
      routeHtml = routeHtml.replace(/<\/head>/i, `  <meta data-rh="true" name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />\n</head>`);
    }

    if (!meta.noIndex) {
      const orgId = `${BASE_URL}/#organization`;
      const personId = `${BASE_URL}/#founder`;
      const siteId = `${BASE_URL}/#website`;
      const baseEntities = [
        {
          '@type': 'Person',
          '@id': personId,
          name: 'Shagar Ahmed',
          alternateName: 'Sagor Ahamed',
          jobTitle: 'Founder & Principal Full-Stack Engineer',
          url: `${BASE_URL}/about`,
          sameAs: [
            'https://github.com/cryptowebbuild',
            'https://www.linkedin.com/in/shagar-ahmed',
            'https://medium.com/@cryptowebbuild',
            'https://www.youtube.com/@cryptowebbuildYT',
            'https://www.facebook.com/cryptowebbuild',
            'https://www.instagram.com/cryptowebbuild',
            'https://x.com/CryptoWebBuildX',
            'https://www.fiverr.com/shagar_ahmed',
            'https://clutch.co/profile/cryptowebbuild',
          ],
          worksFor: { '@id': orgId },
        },
        {
          '@type': 'ProfessionalService',
          '@id': orgId,
          name: 'CryptoWebBuild',
          url: `${BASE_URL}/`,
          logo: `${BASE_URL}/hero-avatar.webp`,
          image: `${BASE_URL}/hero-avatar.webp`,
          founder: { '@id': personId },
          email: 'hello@cryptowebbuild.com',
          telephone: '+8801618138820',
          priceRange: '$$$',
          areaServed: ['Worldwide', 'Bangladesh', 'United States', 'United Kingdom', 'United Arab Emirates'],
          sameAs: [
            'https://github.com/cryptowebbuild',
            'https://www.linkedin.com/in/shagar-ahmed',
            'https://medium.com/@cryptowebbuild',
            'https://www.youtube.com/@cryptowebbuildYT',
            'https://www.facebook.com/cryptowebbuild',
            'https://www.instagram.com/cryptowebbuild',
            'https://x.com/CryptoWebBuildX',
            'https://www.fiverr.com/shagar_ahmed',
            'https://clutch.co/profile/cryptowebbuild',
          ],
        },
        {
          '@type': 'WebSite',
          '@id': siteId,
          url: `${BASE_URL}/`,
          name: 'CryptoWebBuild',
          publisher: { '@id': orgId },
          inLanguage: route === '/fcommerce' ? ['bn', 'en'] : ['en'],
        },
      ];

      let pageEntity;
      const isCaseStudyRoute = CASE_STUDY_LINKS.some((c) => c.href === route);
      if (isBlogPost && matchedPost) {
        const postImage = matchedPost.image && matchedPost.image.startsWith('http')
          ? matchedPost.image
          : `${BASE_URL}${matchedPost.image && matchedPost.image.startsWith('/') ? matchedPost.image : '/hero-avatar.webp'}`;
        pageEntity = {
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          headline: matchedPost.title,
          description: pageDesc,
          datePublished: toIsoDate(matchedPost.date),
          dateModified: toIsoDate(matchedPost.date),
          image: postImage,
          url: canonicalUrl,
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
          author: { '@id': personId },
          publisher: { '@id': orgId },
          articleSection: matchedPost.category,
          keywords: matchedPost.keywords.join(', '),
        };
      } else if (isCaseStudyRoute) {
        pageEntity = {
          '@type': 'Article',
          '@id': `${canonicalUrl}#casestudy`,
          headline: meta.h1 || pageTitle,
          description: pageDesc,
          url: canonicalUrl,
          image: `${BASE_URL}/hero-avatar.webp`,
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
          author: { '@id': personId },
          publisher: { '@id': orgId },
        };
      } else if (route.startsWith('/services') || route === '/fcommerce') {
        pageEntity = {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: meta.h1 || pageTitle,
          description: pageDesc,
          url: canonicalUrl,
          provider: { '@id': orgId },
          areaServed: ['Worldwide', 'Bangladesh', 'United States'],
        };
      } else if (route === '/blog') {
        pageEntity = {
          '@type': 'Blog',
          '@id': `${canonicalUrl}#blog`,
          name: 'CryptoWebBuild Engineering & SEO Insights',
          description: pageDesc,
          url: canonicalUrl,
          publisher: { '@id': orgId },
          blogPost: blogPosts.slice(0, 10).map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title,
            url: `${BASE_URL}/blog/${p.slug}`,
            datePublished: toIsoDate(p.date),
            author: { '@id': personId },
          })),
        };
      } else if (route === '/projects') {
        pageEntity = {
          '@type': 'CollectionPage',
          '@id': `${canonicalUrl}#collection`,
          name: pageTitle,
          description: pageDesc,
          url: canonicalUrl,
          isPartOf: { '@id': siteId },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: CASE_STUDY_LINKS.map((c, idx) => ({
              '@type': 'CreativeWork',
              position: idx + 1,
              name: c.label,
              url: `${BASE_URL}${c.href}`,
            })),
          },
        };
      } else {
        pageEntity = {
          '@type': route === '/about' ? 'AboutPage' : route === '/contact' ? 'ContactPage' : 'WebPage',
          '@id': `${canonicalUrl}#webpage`,
          name: pageTitle,
          description: pageDesc,
          url: canonicalUrl,
          isPartOf: { '@id': siteId },
          about: { '@id': orgId },
        };
      }

      const graph = [...baseEntities, pageEntity];
      if (route === '/') {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: [
            ['How much does CryptoWebBuild cost?', 'The free audit tool costs nothing. The AI Visibility Diagnostic is $149, credited toward implementation if you continue within 14 days. Website and SEO work is quoted in writing after diagnosis.'],
            ['Do I need a call?', 'No. Everything runs by email or WhatsApp, with written evidence at each step.'],
            ['Can you guarantee first place on Google or ChatGPT?', 'No. We fix the proven blockers and measure the change honestly.'],
            ['Can you fix my existing website instead of rebuilding?', 'Usually yes. Most sites lose clients from fixable issues: speed, missing pages, wrong hours, blocked AI crawlers.'],
            ['How fast will I see results?', 'Technical fixes can show in days; rankings and AI mentions typically move over weeks. We report what changed, honestly.'],
            ['Which businesses do you work with?', 'Local service businesses such as dental, HVAC, plumbing and clinics, in Bangladesh and internationally.'],
          ].map(([name, text]) => ({
            '@type': 'Question',
            name,
            acceptedAnswer: { '@type': 'Answer', text },
          })),
        });
      }
      if (route !== '/') {
        const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` }];
        if (isBlogPost) {
          crumbs.push({ '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` });
          crumbs.push({ '@type': 'ListItem', position: 3, name: matchedPost ? matchedPost.title : pageTitle, item: canonicalUrl });
        } else if (isCaseStudyRoute) {
          crumbs.push({ '@type': 'ListItem', position: 2, name: 'Projects', item: `${BASE_URL}/projects` });
          crumbs.push({ '@type': 'ListItem', position: 3, name: meta.h1 || pageTitle, item: canonicalUrl });
        } else if (route.startsWith('/services/')) {
          crumbs.push({ '@type': 'ListItem', position: 2, name: 'Services', item: `${BASE_URL}/services` });
          crumbs.push({ '@type': 'ListItem', position: 3, name: meta.h1 || pageTitle, item: canonicalUrl });
        } else {
          crumbs.push({ '@type': 'ListItem', position: 2, name: meta.h1 || pageTitle, item: canonicalUrl });
        }
        graph.push({
          '@type': 'BreadcrumbList',
          itemListElement: crumbs,
        });
      }

      const schemaPayload = safeJsonLd({ '@context': 'https://schema.org', '@graph': graph });
      routeHtml = routeHtml.replace(/<\/head>/i, `  <script data-rh="true" type="application/ld+json">${schemaPayload}</script>\n</head>`);
    }

    // Write flat .html files so Cloudflare Pages serves /route at 200 OK with zero 308 redirects
    let targetFile;
    if (route === '/') {
      targetFile = path.join(DIST_DIR, 'index.html');
    } else {
      const cleanPath = route.replace(/^\/+|\/+$/g, '');
      targetFile = path.join(DIST_DIR, `${cleanPath}.html`);
      const targetParentDir = path.dirname(targetFile);
      if (!fs.existsSync(targetParentDir)) {
        fs.mkdirSync(targetParentDir, { recursive: true });
      }
    }
    fs.writeFileSync(targetFile, routeHtml, 'utf-8');
    if (route === '/') {
      for (const staleExt of ['.gz', '.br']) {
        const staleFile = `${targetFile}${staleExt}`;
        if (fs.existsSync(staleFile)) {
          fs.unlinkSync(staleFile);
        }
      }
    }
    preRenderedCount++;
  });

  console.log(`✅ Successfully pre-rendered ${preRenderedCount} static routes with full SEO & H1 compliance!`);
};

runSSG();
