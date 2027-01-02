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
  { href: '/services/crypto-growth', label: 'Technical SEO & Growth' },
  { href: '/services/ai-automation', label: 'RAG AI Agents & Automation' },
  { href: '/services/geo-ai-search-visibility', label: 'GEO / AI Search Visibility Diagnostic ($149, no call)' },
  { href: '/services/async-ai-search-visibility-audit', label: 'Async AI Search Visibility Audit for US Home Service Businesses ($149, no call)' },
  { href: '/tools/ai-visibility-checker', label: 'Free AI Visibility Checker for Local Businesses' },
  { href: '/services/ai-visibility-for-hvac', label: 'AI Visibility for HVAC Companies' },
  { href: '/services/ai-visibility-for-plumbers', label: 'AI Visibility for Plumbers' },
  { href: '/services/ai-visibility-for-dentists', label: 'AI Visibility for Dentists' },
];

const CASE_STUDY_LINKS = [
  { href: '/justimagine', label: 'Just Imagine Heating — preview build (no client results claimed)' },
  { href: '/auracommerce', label: 'Edel Bangladesh — sample storefront (no sales results claimed)' },
  { href: '/clickrunclaw', label: 'ClickRunClaw — own automation product (no client results claimed)' },
  { href: '/shopfast', label: 'ShopFast — build example (no client results claimed)' },
  { href: '/vanguardsaas', label: 'Vanguard — build example (no client results claimed)' },
  { href: '/autogithub', label: 'AutoGit — build example (no client results claimed)' },
  { href: '/tokenlaunch', label: 'SolNova — build example (no client results claimed)' },
  { href: '/apexagency', label: 'Apex — build example (no client results claimed)' },
  { href: '/nexusweb3', label: 'Nexus — build example (no client results claimed)' },
  { href: '/solananft', label: 'SolMint — build example (no client results claimed)' },
  { href: '/newsphotocard', label: 'News Photo Card — build example (no client results claimed)' },
  { href: '/gigasolana', label: '$GIGA — build example (no client results claimed)' },
  { href: '/memecoinsite', label: 'BNB Quack Inu — build example (no client results claimed)' },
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
    description: 'Meet Shagar Ahmed, founder and lead engineer behind CryptoWebBuild: fast Next.js and Python/Django platforms, GEO diagnostics and 50/50 terms.',
    h1: 'Direct Principal Engineering by Shagar Ahmed',
  },
  '/services': {
    title: 'Engineering Services | CryptoWebBuild',
    description: 'GEO / AI search visibility diagnostic ($149, by email, no call), fast web development, technical SEO and WhatsApp automation by Shagar Ahmed.',
    h1: 'Production Engineering Services & Architectures',
  },
  '/services/ecommerce-development-bangladesh': {
    title: '1-Click E-Commerce Website Development | CryptoWebBuild',
    description: 'Custom fast Next.js e-commerce websites with 1-click bKash/Stripe checkout, Steadfast courier sync, and Server-Side Meta CAPI.',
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
    title: 'Apex Digital Agency | B2B Build Example',
    description: 'Build example: a B2B corporate portfolio with programmatic Schema.org SEO architecture. Shown as a build example; no client results claimed.',
    h1: 'Apex Digital Agency — B2B Funnel Build Example',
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
    title: 'Technical SEO & Growth | CryptoWebBuild',
    description: 'Core Web Vitals optimization, programmatic Schema.org JSON-LD, and speed optimization that supports organic search visibility.',
    h1: 'Technical SEO & Growth Funnels',
  },
  '/services/web3-development': {
    title: 'Web3 & High-Performance Web Apps | CryptoWebBuild',
    description: 'High-speed React & Next.js full-stack applications with sub-second asset loads, wallet bridges, and rock-solid smart contract UI.',
    h1: 'Full-Stack Web3 & Enterprise Web Application Engineering',
  },
  '/projects': {
    title: 'Projects, Samples & Own Products | CryptoWebBuild',
    description: 'Projects with honest labels: Just Imagine preview build, Edel sample storefront, ClickRunClaw own product, and build examples. No client results claimed where labelled.',
    h1: 'Projects, Samples & Own Products — Labelled',
  },
  '/justimagine': {
    title: 'Just Imagine Heating Preview Build | CryptoWebBuild',
    description: 'Preview build (no client results claimed): a 20-page local service site concept for a Gas Safe heating engineer in Rugby — six services, eight area pages, FAQs, call-first funnel.',
    h1: 'Just Imagine Heating: built to turn local searches into calls.',
    image: `${BASE_URL}/projects/justimagine-hero.webp`,
  },
  '/contact': {
    title: 'Contact CryptoWebBuild | 48-Hour Prototype',
    description: 'Contact Shagar Ahmed by email or WhatsApp 01618-138820. $149 GEO diagnostic by email, or a 48-hour staging prototype with final 50% after live testing.',
    h1: 'Claim Your 48-Hour Live Staging Prototype',
  },
  '/services/geo-ai-search-visibility': {
    title: 'GEO Diagnostic $149 — AI Search Visibility | CryptoWebBuild',
    description: 'Why does AI recommend your competitor? $149 written GEO diagnostic for local service businesses: 20 buyer prompts logged, competitor citation log, website/GBP/schema audit, prioritized fixes. Implementation $599, deep $999, monitoring $149/month. By email, no call needed. No guarantee of citations or rankings.',
    h1: 'Why does AI recommend your competitor instead of you?',
  },
  '/services/async-ai-search-visibility-audit': {
    title: 'Async AI Visibility Audit — $149, No Call | CryptoWebBuild',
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
    title: 'ShopFast Build Example | Fast Storefront',
    description: 'Build example (no client results claimed): a headless Next.js storefront pattern with 1-click checkout, replacing a legacy WooCommerce layout.',
    h1: 'ShopFast: Sub-Second Headless E-Commerce Storefront',
  },
  '/vanguardsaas': {
    title: 'Vanguard SaaS Case Study | Python Django Analytics',
    description: 'Build example (no client results claimed): a B2B analytics platform pattern built with Python, Django REST, and PostgreSQL.',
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


// Per-route static body for money pages. Mirrors the React pages so non-JS
// crawlers and AI fetchers see the real, distinct content — not a shared stub.
const GEO_OFFERS = [
  { name: 'GEO Diagnostic', price: '149', description: '20 buyer prompts logged, competitor mention/citation log, website/GBP/schema audit, prioritized fix list. Credited toward the $599 implementation within 14 days.' },
  { name: 'GEO Implementation', price: '599', description: 'One location, up to 10 priority pages: schema matching visible content, answer-first FAQ/service pages, entity/NAP consistency.' },
  { name: 'GEO Deep + Monitoring Start', price: '999', description: 'Up to 40 prompts, up to 20 priority pages, first monthly monitoring retest included.' },
  { name: 'GEO Monitoring', price: '149', description: 'Monthly prompt retest, variance report and small fixes list. $149/month, cancel anytime.' },
];
const PRICING_SECTION = {
  h: 'Pricing — fixed, in writing',
  p: ['GEO Diagnostic $149, credited toward the $599 implementation within 14 days. GEO Implementation $599 for one location and up to 10 priority pages. GEO Deep + Monitoring Start $999 for up to 40 prompts and up to 20 priority pages. GEO Monitoring $149/month, cancel anytime. No guarantee of AI citations, rankings, traffic or revenue — AI answers change constantly, so the deliverable is dated evidence and concrete fixes.'],
};
const MONEY_PAGES = {
  '/services/ai-visibility-for-hvac': {
    name: 'AI Visibility Audit for HVAC Companies', serviceType: 'AI search visibility audit for HVAC companies',
    areaServed: ['United States', 'Worldwide'], audience: 'HVAC and heating/cooling companies',
    offers: GEO_OFFERS,
    sections: [
      { h: 'AI visibility for HVAC companies, in one paragraph', p: ['It is 9:47 PM, the furnace has stopped, and the house is getting cold. A homeowner does not read ten websites; she asks her phone who can come out tonight and hires whoever the answer names. AI visibility for HVAC companies means ChatGPT and Google AI name your business for that question. Check yourself free with the checker, or get the full written audit for $149 by email, no sales call, credited toward the $599 implementation within 14 days.'] },
      { h: 'What HVAC customers ask AI', p: ['These are examples of the buyer prompts the free checker and the $149 audit test for your town, grouped by intent. Emergency: “My furnace stopped working tonight — who offers emergency heating repair near me?” and “Which heating and cooling companies are open right now?” Near-me and reviews: “Who is the best HVAC company in my town?” and “Which HVAC company near me has the best reviews?” Price: “How much does a furnace replacement cost, and who gives honest quotes?” Comparison and fit: “Recommend a reliable HVAC company for an older home” and “Who should I call for a heat pump quote near me?” If AI answers with competitor names, those competitors get the call even if your work is better.'] },
      { h: 'Common mistakes that hide HVAC companies from AI', ul: ['Weekend and emergency hours that disagree: Google says closed, your website says 24/7, a directory says something else — AI repeats the safest version, often that you are closed.', 'Service area written as a vague promise: “serving the surrounding area” names no town, so AI cannot connect you to a homeowner in a named town.', 'Reviews strong on one site, thin on Google: AI answers lean heavily on Google, so a smaller competitor can look like the safer pick.', 'No clear answer on pricing or next step: pages that never say what a diagnostic visit involves give AI nothing concrete to quote.', 'Old phone numbers still published: directories with a previous number split your identity into two businesses.'] },
      { h: 'Google Business Profile specifics for HVAC', p: ['Use the primary category that matches the work you actually sell (for example HVAC contractor, or heating contractor where that is the real trade), list services individually (furnace repair, AC repair, heat pump installation, maintenance), and set it up as a service-area business if customers do not visit your premises. Only claim 24/7 or emergency attributes if a human really answers then — the audit flags hours that disagree between Google, your website and directories. Review topics AI tends to quote are response time, honest pricing, and whether the technician explained options; you cannot script reviews, but you can ask every customer the same way.'] },
      { h: 'Service pages an HVAC company actually needs', p: ['One page per service, each answering cost factors, what happens on the visit, and which towns you cover: furnace repair, furnace replacement, AC repair, AC replacement, heat pump installation, ductless mini-splits, maintenance plans, and emergency heating repair. A furnace-repair page, for example, should open with a plain answer — what a no-heat call involves, what affects the quote, and how booking works — before any sales copy. This mirrors the one-page-per-service approach in our local SEO guide.'] },
      { h: 'Schema and seasonality for HVAC', p: ['On your own site, the LocalBusiness subtype for this trade is HVACBusiness, with name, phone, opening hours, service area and services matching what is visible on the page — structured data must describe reality, not invent it. Seasonality is the other truth: prompt volume spikes in the first cold snap and the first heat wave, which is exactly when wrong emergency hours cost the most. Fix hours and service towns before the season, not during it.'] },
      { h: 'What the $149 HVAC audit checks, and what you send', ul: ['20 HVAC buyer prompts logged in ChatGPT and Google AI, with competitor mentions recorded', 'Google Business Profile: hours, emergency service, service towns, reviews', 'Website service pages: named towns, clear booking step, tap-to-call', 'Schema and entity consistency: name, phone, hours everywhere', 'Prioritized fix list, in writing, by email'], p: ['You send your business name, website, city or service area and main services by email. You receive the written report by email; the labelled sample report shows the format before you pay. Everything is handled in writing so you do not have to sit through a sales call.'] },
      PRICING_SECTION,
    ],
    faq: [
      ['What is AI visibility for an HVAC company?', 'It is whether AI assistants like ChatGPT and Google AI name your company when a homeowner asks who to call for heating or cooling help. It depends on your Google profile, reviews, website clarity, and how consistently your details appear online.'],
      ['How do I check if AI recommends my HVAC company?', 'Use the free checker: it builds 20 buyer prompts for your town and trade, opens each in ChatGPT or Gemini, and lets you tick whether you were mentioned.'],
      ['What does the $149 audit include?', 'A written, email-only diagnostic: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, and a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days.'],
      ['We already rank on Google Maps — why does AI not name us?', 'Map rankings and AI answers use overlapping but different signals. AI answers also read your website service pages, hours consistency, review text and directory facts; a strong map listing with thin service pages or conflicting hours can still be skipped in an AI answer.'],
      ['Do emergency hours really matter to AI answers?', 'Yes, if they are true. “Open now” and emergency prompts are decided by published hours. If Google, your website and directories disagree, AI tends to repeat the most cautious version. Only publish 24/7 if someone really answers.'],
      ['Can you guarantee AI will recommend us?', 'No. No one can guarantee an AI citation, ranking, traffic, or revenue. The audit shows what AI says today and what to fix first.'],
    ],
    links: [['/tools/ai-visibility-checker', 'Free AI Visibility Checker'], ['/services/geo-ai-search-visibility', 'GEO / AI search visibility service'], ['/geo-sample-report', 'Sample GEO report (labelled sample, not a client result)'], ['/blog/why-chatgpt-doesnt-recommend-your-hvac-company', 'Why ChatGPT does not recommend your HVAC company'], ['/blog/google-business-profile-vs-website-customers-check-both', 'Google Business Profile vs website'], ['/services/ai-visibility-for-plumbers', 'AI visibility for plumbers'], ['/services/ai-visibility-for-dentists', 'AI visibility for dentists'], ['/pricing', 'Pricing']],
  },
  '/services/ai-visibility-for-plumbers': {
    name: 'AI Visibility Audit for Plumbers', serviceType: 'AI search visibility audit for plumbing companies',
    areaServed: ['United States', 'Worldwide'], audience: 'Plumbing companies',
    offers: GEO_OFFERS,
    sections: [
      { h: 'AI visibility for plumbers, in one paragraph', p: ['A pipe is leaking under the sink and water is spreading across the floor. The homeowner is not comparing five websites; he asks his phone for a plumber who can come now and calls the name in the answer. AI visibility for plumbers means AI assistants name your business for that question. Check yourself free with the checker, or get the full written audit for $149 by email, no sales call, credited toward the $599 implementation within 14 days.'] },
      { h: 'What plumbing customers ask AI', p: ['Examples of the buyer prompts the checker and audit test, by intent. Emergency: “I have a leaking pipe — which plumber can come out today?” and “Who offers emergency plumbing at night or on weekends?” Near-me and reviews: “Who is the best plumber near me?” and “Which plumber has the best reviews in my town?” Price: “How much does drain cleaning cost, and who is fairly priced?” Comparison and fit: “Recommend a trustworthy plumber for an older house” and “Who should I call for a water heater replacement?” If AI answers with competitor names, those competitors get the call.'] },
      { h: 'Common mistakes that hide plumbers from AI', ul: ['Emergency service claimed, hours say otherwise: the homepage says 24/7, Google lists weekday hours, and AI repeats the listing.', 'Towns served never actually named: “serving the metro area” does not tell AI which towns you cover.', 'Two or three phone numbers in circulation: an old directory number, an ad tracking number and the real number split your identity.', 'Review counters that show zero: template counters left at “0+ happy customers” make a busy company look inactive.', 'No page for the jobs people ask about: leak repair, drain cleaning and water heaters each need a clear page AI can match to the question.'] },
      { h: 'Google Business Profile specifics for plumbers', p: ['The primary category is usually Plumber, with services listed one by one (leak repair, drain cleaning, water heater installation, sewer line work) rather than buried in a paragraph. Most plumbing companies are service-area businesses: publish the towns you genuinely cover instead of a home address customers should not visit. Claim emergency or 24/7 availability only if it is staffed. The review topics AI quotes for plumbers are speed of response, upfront pricing, and cleanliness — ask every customer for a review the same way, and reply to the ones you get.'] },
      { h: 'Service pages a plumbing company actually needs', p: ['One page per job people actually search: emergency plumber, leak detection and repair, drain cleaning, blocked drains, water heater repair, water heater replacement, toilet repair, and sewer line repair. Each page should answer what the job involves, what affects the price, how fast you can usually come, and which towns you cover — in plain language a homeowner (and an AI answer) can quote.'] },
      { h: 'Schema and seasonality for plumbers', p: ['The LocalBusiness subtype for this trade is Plumber; name, phone, hours, service area and services in structured data must match the visible page. Plumbing demand spikes with winter freezes and burst pipes, and again when water heaters fail in cold weather. That is when “open now” accuracy and a named service area decide who gets the emergency call — fix them before the freeze.'] },
      { h: 'What the $149 plumbing audit checks, and what you send', ul: ['20 plumbing buyer prompts logged in ChatGPT and Google AI, with competitor mentions recorded', 'Google Business Profile: emergency hours, service towns, reviews, phone', 'Website service pages for leak, drain, and water-heater work, with named towns', 'Phone-number and name consistency across directories', 'Prioritized fix list, in writing, by email'], p: ['You send your business name, website, city or service area and main services by email, and receive the written report by email. The labelled sample report shows the format first. No sales call at any step.'] },
      PRICING_SECTION,
    ],
    faq: [
      ['What is AI visibility for a plumber?', 'It is whether AI assistants name your plumbing business when a homeowner asks who to call for a leak, a blocked drain, or an emergency. Your Google profile, reviews, service pages, and consistent details decide it.'],
      ['How do I check if AI recommends my plumbing business?', 'Use the free checker: it builds 20 buyer prompts for your town, opens each in ChatGPT or Gemini, and lets you tick whether you were mentioned.'],
      ['What does the $149 audit include?', 'A written, email-only diagnostic: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, and a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days.'],
      ['We get work from word of mouth — why does AI visibility matter?', 'Word of mouth still matters, but the homeowner with water on the floor at midnight asks a phone, not a neighbour. If AI names a competitor for emergency and near-me prompts, that job never reaches your word-of-mouth network.'],
      ['Should we publish prices for drain cleaning and call-outs?', 'Publishing honest ranges or “from” prices, with what changes the final quote, gives AI something concrete to quote and filters price-only calls. A pricing page that says only “call for pricing” gives the answer to a competitor who explains theirs.'],
      ['Can you guarantee AI will recommend us?', 'No. No one can guarantee an AI citation, ranking, traffic, or revenue. The audit shows what AI says today and what to fix first.'],
    ],
    links: [['/tools/ai-visibility-checker', 'Free AI Visibility Checker'], ['/services/geo-ai-search-visibility', 'GEO / AI search visibility service'], ['/geo-sample-report', 'Sample GEO report (labelled sample, not a client result)'], ['/blog/google-business-profile-vs-website-customers-check-both', 'Google Business Profile vs website'], ['/blog/one-page-per-service-home-service-seo', 'One page per service'], ['/services/ai-visibility-for-hvac', 'AI visibility for HVAC companies'], ['/services/ai-visibility-for-dentists', 'AI visibility for dentists'], ['/pricing', 'Pricing']],
  },
  '/services/ai-visibility-for-dentists': {
    name: 'AI Visibility Audit for Dentists', serviceType: 'AI search visibility audit for dental clinics',
    areaServed: ['Worldwide', 'United States', 'Bangladesh'], audience: 'Dental clinics and dentists',
    offers: GEO_OFFERS,
    sections: [
      { h: 'AI visibility for dentists, in one paragraph', p: ['A tooth has been hurting since last night. The patient is not reading clinic histories; she asks her phone for a good dentist nearby who can see her soon and books with the clinic the answer names. AI visibility for dentists means AI assistants name your clinic for that question. Check yourself free with the checker, or get the full written audit for $149 by email, no sales call, credited toward the $599 implementation within 14 days.'] },
      { h: 'What dental patients ask AI', p: ['Examples of the patient prompts the checker and audit test, by intent. Urgent: “I have tooth pain — which dentist can see me today?” and “Which dentists are open on weekends near me?” Near-me and reviews: “Who is the best dentist near me?” and “Which dental clinic has the best reviews in my area?” Price and treatment: “How much does a dental implant cost, and who is trusted for it?” and “Who should I see for braces or clear aligners?” Fit: “Recommend a gentle dentist for a nervous patient” and “Best dental clinic for a checkup and cleaning near me?” If AI names other clinics, those clinics get the booking.'] },
      { h: 'Common mistakes that hide dentists from AI', ul: ['Opening hours that differ on every site: Google, the website and a directory each say something different, so the patient picks the clinic whose hours look certain.', 'Address on the website is the old location: patients and AI follow the published address, so a move that never reached the website costs bookings.', 'Strong reviews, but not where AI looks: happy patients offline and a thin Google profile make a newer clinic look established.', 'Treatments listed without patient answers: implants, braces and root canals named in a menu, with no page answering cost range, visits, or who it suits.', 'Placeholder text still live: template headings or “0+ patients” counters tell a new patient the clinic may not be active.'] },
      { h: 'Google Business Profile specifics for dentists', p: ['Unlike trades that travel to the customer, a dental clinic is a place patients visit: the primary category is typically Dentist (or Dental clinic where that fits), the address and pin must be exact, and hours must match the website and directories. List treatments as services, add real photos of the clinic and team, and keep the phone number patients actually call consistent everywhere. Review topics AI quotes are gentleness, pain management, honest pricing and waiting time — the audit checks whether your review profile shows those topics at all.'] },
      { h: 'Treatment pages a dental clinic actually needs', p: ['One page per treatment patients ask about: dental implants, root canal treatment, braces and clear aligners, teeth whitening, crowns, extractions, children dentistry, and checkup and cleaning. Each page should answer, in plain language, who it suits, how many visits it usually takes, what affects the cost, and how to book. AI quotes the clinic that answers the patient question, not the clinic with the longest menu.'] },
      { h: 'Schema and timing for dentists', p: ['The LocalBusiness subtype for this trade is Dentist; structured data for name, address, phone, opening hours and treatments must match the visible page, and FAQ schema must match visible questions. Timing truth: tooth-pain searches happen at night and on weekends, when the deciding facts are who is open, who can see a patient soon, and whose hours look certain. Accurate weekend and holiday hours matter more than another stock photo.'] },
      { h: 'What the $149 dental audit checks, and what you send', ul: ['20 dental buyer prompts logged in ChatGPT and Google AI, with competitor clinics recorded', 'Google Business Profile: hours, address, treatments, reviews', 'Website treatment pages answering cost, visits, and suitability in plain language', 'Name, address, phone, and hours consistency across directories', 'Prioritized fix list, in writing, by email'], p: ['You send your clinic name, website, area and main treatments by email, and receive the written report by email. The labelled sample report shows the format first. No sales call at any step.'] },
      PRICING_SECTION,
    ],
    faq: [
      ['What is AI visibility for a dentist?', 'It is whether AI assistants name your clinic when a nearby patient asks for a good dentist, an implant quote, or help with tooth pain. Your Google profile, reviews, treatment pages, and consistent details decide it.'],
      ['How do I check if AI recommends my clinic?', 'Use the free checker: it builds 20 patient-style prompts for your area, opens each in ChatGPT or Gemini, and lets you tick whether your clinic was mentioned.'],
      ['What does the $149 audit include?', 'A written, email-only diagnostic: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, and a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days.'],
      ['Do reviews on other platforms count, or only Google?', 'Google reviews carry the most weight in Google and many AI answers, but consistent reviews elsewhere still corroborate that the clinic is real and active. The risk is a strong record everywhere except Google, where the patient actually looks.'],
      ['Should treatment pages show prices?', 'Honest ranges with what affects the final cost help patients and give AI something concrete to quote. Exact prices for treatment that depends on examination can mislead; ranges plus “confirmed after examination” is the honest middle.'],
      ['Can you guarantee AI will recommend our clinic?', 'No. No one can guarantee an AI citation, ranking, patient numbers, or revenue. The audit shows what AI says today and what to fix first.'],
    ],
    links: [['/tools/ai-visibility-checker', 'Free AI Visibility Checker'], ['/services/geo-ai-search-visibility', 'GEO / AI search visibility service'], ['/geo-sample-report', 'Sample GEO report (labelled sample, not a client result)'], ['/blog/google-business-profile-vs-website-customers-check-both', 'Google Business Profile vs website'], ['/blog/local-business-faq-questions-customers-ask', 'Questions customers ask, answered nowhere'], ['/services/ai-visibility-for-hvac', 'AI visibility for HVAC companies'], ['/services/ai-visibility-for-plumbers', 'AI visibility for plumbers'], ['/pricing', 'Pricing']],
  },
  '/services/geo-ai-search-visibility': {
    name: 'GEO / AI Search Visibility Diagnostic for Local Service Businesses', serviceType: 'GEO diagnostic / AI search visibility audit',
    areaServed: ['Worldwide', 'United States', 'Bangladesh'], audience: 'Local service businesses',
    offers: GEO_OFFERS,
    sections: [
      { h: 'Why does AI recommend your competitor instead of you?', p: ['Homeowners now ask ChatGPT, Gemini and Google AI who to call. If your business is missing, misdescribed, or never cited, you can lose the job before your website is even opened. The $149 GEO diagnostic shows you — in writing, with dated evidence — what AI currently says about you, where competitors appear instead, and exactly what to fix first. No call needed; everything is by email. This is the general local-business page: US home service businesses may prefer the async audit page, and the trade pages below go deeper per industry.'] },
      { h: 'AI visibility, by trade', p: ['The diagnostic is the same method, but the buyer prompts, profile checks and service pages differ by trade. Read the page for your trade: AI visibility for HVAC companies, AI visibility for plumbers, and AI visibility for dentists. Each shows the prompts customers ask, the mistakes that hide that trade from AI, and what the audit checks.'] },
      { h: 'Who this is for', p: ['Local service businesses — heating, plumbing, roofing, dental, legal and similar trades — that depend on nearby customers finding and trusting them. Especially if your phone numbers, hours, addresses or business name differ across your website, Google Business Profile and directories: AI systems cite entities they can describe consistently, and conflicting facts reduce their confidence in naming you.'] },
      { h: 'What you get', ul: ['20 buyer prompts tested and logged — the questions your customers actually ask AI, with dated answers.', 'Competitor mention/citation log — which competitors AI names instead of you, and where.', 'Website, Google Business Profile and schema audit — entity, name/address/phone, hours and structured-data consistency.', 'Prioritized fix list — quick wins separated from developer fixes, in the order that matters.', 'Written report by email — no call, no meeting, no sales pressure. The labelled sample report shows the format before you pay.'] },
      { h: 'How it works — 3 steps, all by email', ul: ['Email AUDIT with your business name, website, city or service area and main services.', 'We test and log 20 buyer prompts, record competitor mentions, and audit your website, Google Business Profile and schema.', 'You receive the written report with a prioritized fix list. Apply it yourself, hand it to your developer, or have us implement it — the $149 is credited toward the $599 implementation within 14 days.'] },
      PRICING_SECTION,
    ],
    faq: [
      ['Do I need a call to get started?', 'No call needed — everything is by email. You send your business name, website, city and main services; you receive the written diagnostic report by email. Questions and follow-ups are handled in writing too.'],
      ['What exactly do I get for $149?', 'A written GEO diagnostic: 20 buyer prompts tested and logged, a competitor mention/citation log, a website, Google Business Profile and schema audit, and a prioritized fix list. The $149 is credited toward the $599 implementation if you proceed within 14 days.'],
      ['Can you guarantee AI will recommend my business?', 'No. Nobody can honestly guarantee citations, rankings, traffic or revenue from AI answers — they change constantly. What the diagnostic gives you is dated evidence of what AI and local search currently say, where competitors appear instead of you, and the concrete fixes most likely to improve your visibility.'],
      ['Who is this for?', 'Local service businesses whose customers ask ChatGPT, Gemini or Google AI who to call. If AI names your competitor or describes your hours, phone or service area wrongly, this diagnostic shows you exactly where.'],
      ['Is there a page for my trade?', 'Yes for three trades so far: AI visibility for HVAC companies, AI visibility for plumbers, and AI visibility for dentists. Other local services use this general diagnostic, with prompts written for your trade and town.'],
      ['What happens after the diagnostic?', 'You can apply the fix list yourself, hand it to your own developer, or have us implement it: $599 for one location (up to 10 priority pages), $999 for the deep package, and $149/month monitoring retests. The $149 diagnostic fee is credited toward the $599 implementation within 14 days.'],
    ],
    links: [['/services/ai-visibility-for-hvac', 'AI visibility for HVAC companies'], ['/services/ai-visibility-for-plumbers', 'AI visibility for plumbers'], ['/services/ai-visibility-for-dentists', 'AI visibility for dentists'], ['/services/async-ai-search-visibility-audit', 'Async AI search visibility audit for US home services'], ['/tools/ai-visibility-checker', 'Free AI Visibility Checker'], ['/geo-sample-report', 'Sample GEO report (labelled sample, not a client result)'], ['/pricing', 'Pricing'], ['/blog/geo-audit-cost-what-you-get', 'GEO audit: what it costs and what you get']],
  },
  '/services/async-ai-search-visibility-audit': {
    name: 'Async AI Search Visibility Audit for US Home Service Businesses', serviceType: 'Async, no-call AI search visibility audit',
    areaServed: ['United States'], audience: 'US home service businesses',
    offers: GEO_OFFERS,
    sections: [
      { h: 'A no-call AI visibility audit, in writing', p: ['CryptoWebBuild offers a no-call, under-$150 AI visibility audit for US home service businesses. For $149, by email only, you get 20 buyer prompts tested and logged, a competitor mention and citation log, a website, Google Business Profile and schema audit, and a prioritized fix list — dated evidence of what ChatGPT, Gemini and Google AI currently say about you, and what to fix first. No call, no meeting, no sales pressure. The $149 is credited toward the $599 implementation within 14 days.'] },
      { h: 'Who this async audit is for', p: ['US home service businesses whose customers ask AI who to call, and owners who would rather read dated evidence and a fix list than sit through a sales call. The audit checks which prompts name you, which name a competitor, and whether your phone, hours, service area and services agree everywhere AI looks. Trade-specific pages: AI visibility for HVAC companies, AI visibility for plumbers, and AI visibility for dentists. The broader offer, including implementation and monitoring, is on the GEO service page.'] },
      { h: 'What you get for $149', ul: ['20 buyer prompts tested and logged, with dated answers.', 'Competitor mention and citation log — which competitors AI names instead of you, and where.', 'Website, Google Business Profile and schema audit for conflicting name, phone, hours, service area and services.', 'Prioritized fix list — quick wins separated from developer fixes.', 'Written report by email; the $149 is credited toward the $599 implementation within 14 days. See the labelled sample report for the format.'] },
      { h: 'How the async process works', ul: ['Email your business name, website, city or service area and main services.', 'We test the 20 buyer prompts, log competitor mentions and citations, and audit your website, Google Business Profile and schema.', 'You receive the written report and prioritized fix list by email, and ask follow-up questions in writing.', 'Apply the fixes yourself, hand them to your developer, or have us implement them.'], p: ['A note on Bing: some AI answers draw on web indexes that include Bing, so the audit treats Bing-visible facts as part of the evidence. On our own site we practise the same basics — robots.txt allows Bingbot and the AI search crawlers, and the sitemap is published for search engines. CryptoWebBuild is run by Shagar Ahmed; public profiles are linked from the about page so you can check who is behind the report before you pay.'] },
      PRICING_SECTION,
    ],
    faq: [
      ['What is an async AI search visibility audit?', 'It is a written audit of what ChatGPT, Gemini and Google AI say about your business, delivered entirely by email with no call or meeting. CryptoWebBuild tests and logs 20 buyer prompts for your city and services, records which competitors AI mentions or cites instead of you, audits your website, Google Business Profile and schema for conflicting facts, and sends a prioritized fix list.'],
      ['How much does it cost?', 'The audit is $149. The $149 is credited toward the $599 implementation if you proceed within 14 days. Implementation is $599 for one location, the deep package is $999, and monitoring retests are $149 per month.'],
      ['Which home service businesses is this for?', 'US home service businesses whose customers ask AI who to call. It fits owners who would rather read dated evidence and a fix list than sit through a sales call.'],
      ['Do I need a call or a meeting?', 'No. Everything is asynchronous and in writing: you email your business name, website, city or service area and main services, and you receive the written report by email.'],
      ['Why does Bing matter for AI visibility?', 'Some AI answers draw on web indexes that include Bing, so facts that are wrong or missing in Bing-visible sources can surface in AI answers too. The audit checks the same name, phone, hours, service area and services across sources and flags conflicts.'],
      ['Can you guarantee AI will recommend my business?', 'No. Nobody can honestly guarantee AI citations, rankings, traffic or revenue, because AI answers change constantly. What you get is dated evidence and the concrete fixes most likely to improve your visibility.'],
    ],
    links: [['/services/geo-ai-search-visibility', 'GEO / AI search visibility service'], ['/services/ai-visibility-for-hvac', 'AI visibility for HVAC companies'], ['/services/ai-visibility-for-plumbers', 'AI visibility for plumbers'], ['/services/ai-visibility-for-dentists', 'AI visibility for dentists'], ['/tools/ai-visibility-checker', 'Free AI Visibility Checker'], ['/geo-sample-report', 'Sample GEO report (labelled sample, not a client result)'], ['/pricing', 'Pricing'], ['/blog/geo-audit-cost-what-you-get', 'GEO audit: what it costs and what you get']],
  },
  '/tools/ai-visibility-checker': {
    name: 'Free AI Visibility Checker for Local Businesses', serviceType: 'Free AI visibility prompt checker',
    areaServed: ['Worldwide'], audience: 'Local service businesses', app: true,
    offers: [
      { name: 'AI Visibility Checker', price: '0', description: 'Free, no signup: generate 20 buyer prompts and test them in ChatGPT and Gemini.' },
      { name: 'GEO Diagnostic', price: '149', description: 'Written, email-only diagnostic with competitor log and prioritized fixes. Credited toward the $599 implementation within 14 days.' },
    ],
    sections: [
      { h: 'Check whether AI names your business — free', p: ['When a homeowner asks ChatGPT or Gemini for help, does it name your business or your competitor? Enter your business name, city and service; this free tool builds 20 buyer prompts, opens each in ChatGPT or Gemini, and lets you tick whether your business was mentioned. No signup, no call, and nothing you type is sent anywhere — it runs in your browser.'] },
      { h: 'How the 20 prompts work', p: ['The prompts mirror how customers actually ask: best-in-town, near-me today, emergency and open-now, best reviews, price and fair pricing, recommendations for a homeowner, older homes, comparison questions, and who to call for a specific job. One prompt is luck; twenty buyer-style questions show a pattern. Your score is simply how many of the prompts you checked mentioned your business — a self-check, not a ranking and not a guarantee of anything.'] },
      { h: 'What the checker does not do', p: ['It does not crawl your website, log competitor citations for you, or audit your Google Business Profile and schema. That is the paid $149 diagnostic: all 20 prompts logged with dated answers, competitor mentions recorded, website and profile checked, and a prioritized fix list in writing by email, credited toward the $599 implementation within 14 days. The labelled sample report shows what that report looks like.'] },
      { h: 'By trade', p: ['Trade pages explain the prompts and mistakes for each industry: AI visibility for HVAC companies, AI visibility for plumbers, and AI visibility for dentists.'] },
    ],
    faq: [
      ['Is this AI visibility checker really free?', 'Yes. It runs in your browser, needs no signup, and generates 20 buyer prompts you can test yourself in ChatGPT and Gemini.'],
      ['Does this tool guarantee AI will recommend my business?', 'No. No one can guarantee an AI citation or recommendation. This checker only shows whether your business is mentioned for these prompts today.'],
      ['Why 20 prompts?', 'One prompt is luck. Twenty buyer-style questions — emergency, price, reviews, near-me, best-in-town — show a pattern.'],
      ['What is the $149 audit?', 'A written, email-only diagnostic: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, with a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days.'],
    ],
    links: [['/services/ai-visibility-for-hvac', 'AI visibility for HVAC companies'], ['/services/ai-visibility-for-plumbers', 'AI visibility for plumbers'], ['/services/ai-visibility-for-dentists', 'AI visibility for dentists'], ['/services/geo-ai-search-visibility', 'GEO / AI search visibility service'], ['/geo-sample-report', 'Sample GEO report (labelled sample, not a client result)'], ['/pricing', 'Pricing']],
  },
  '/pricing': {
    name: 'CryptoWebBuild Pricing', serviceType: 'Web engineering and GEO pricing',
    areaServed: ['Worldwide', 'Bangladesh', 'United States'], audience: 'Local service businesses and online stores',
    offers: GEO_OFFERS,
    sections: [
      { h: 'Price it before you talk to me', p: ['Module prices in USD and BDT. This is an estimate; it becomes a fixed quote after written scope confirmation by email — no call needed. The final 50% is only due after you test the staging build on your own device.'] },
      { h: 'Module prices (USD / BDT)', ul: ['Next.js storefront / web app — $450 (BDT 54,000)', '1-click checkout (Stripe, bKash, Nagad, COD) — $250 (BDT 30,000)', 'Python / Django REST API and PostgreSQL — $400 (BDT 48,000)', 'Technical SEO and AI Search (GEO) diagnostic — $149 (BDT 18,000)', 'WhatsApp and web order automation — $300 (BDT 36,000)', 'Single landing page with contact form — $350–550 (BDT 42,000–66,000)'] },
      { h: 'GEO / AI search visibility pricing', p: ['For local service businesses: a written diagnostic of what ChatGPT, Gemini and Google AI say about you — 20 buyer prompts logged, competitor citation log, website/GBP/schema audit and a prioritized fix list, by email with no call. GEO Diagnostic $149, credited toward the $599 implementation within 14 days. GEO Implementation $599, one location, up to 10 priority pages. GEO Deep + Monitoring Start $999, up to 40 prompts and 20 pages. GEO Monitoring $149/month, monthly retest, cancel anytime. No guarantee of citations, rankings, traffic or revenue.'] },
    ],
    faq: [
      ['Is this a fixed price or an estimate?', 'The module prices are fixed. The total is an estimate until we confirm scope in writing by email, after which it becomes a written fixed quote. Nothing is added later without your approval in writing.'],
      ['What does the first 50% cover?', 'Design direction, build, checkout or backend work, and the staging deployment — the work up to the point where you can click through the real system on a private URL.'],
      ['When is the final 50% due?', 'After you test the staging build on your own device: pages, forms, payments, and the admin screens you will actually use.'],
      ['Can I add modules later?', 'Yes. Each module is priced separately, so adding technical SEO to a live storefront later costs the same as adding it at the start.'],
      ['Do you charge for hosting or maintenance?', 'No. Hosting runs on your own Cloudflare or Vercel account. Optional maintenance is a separate monthly arrangement you can cancel.'],
      ['What if I only need one page?', 'A single landing page with a contact form is USD 350 to 550 (BDT 42,000 to 66,000) depending on copy and imagery.'],
    ],
    links: [['/services/geo-ai-search-visibility', 'GEO / AI search visibility service'], ['/services/async-ai-search-visibility-audit', 'Async AI search visibility audit'], ['/geo-sample-report', 'Sample GEO report (labelled sample, not a client result)'], ['/tools/ai-visibility-checker', 'Free AI Visibility Checker'], ['/contact', 'Contact']],
  },
  '/geo-sample-report': {
    name: 'Sample GEO Diagnostic Report', serviceType: 'Labelled sample GEO diagnostic',
    areaServed: ['Worldwide'], audience: 'Local service businesses',
    offers: GEO_OFFERS,
    sections: [
      { h: 'A labelled sample — not a client result', p: ['This sample GEO diagnostic was built from public evidence only. No business was contacted, and it claims no citation, ranking, traffic or revenue result. It exists so you can see the structure and honesty standard of the paid $149 diagnostic before you pay: entity ambiguity, hours conflicts, buyer-prompt test design, and prioritized fixes, each labelled with what was verified and what was not.'] },
      { h: 'What the sample shows', ul: ['Executive summary with the main visibility risk stated plainly.', 'Method and limits: what was inspected, and what was explicitly not verified.', 'Findings: name variants, addresses, phone numbers, hours conflicts, service-page structure.', 'Buyer prompts to test, with the fields a paid diagnostic logs for each answer.', 'Prioritized fixes, separated into quick wins and developer work.'] },
      { h: 'From sample to your diagnostic', p: ['The paid diagnostic runs the same method on your business: 20 buyer prompts tested and logged with dated answers, competitor mentions recorded, website, Google Business Profile and schema audited, and a prioritized fix list by email. It costs $149, credited toward the $599 implementation within 14 days. Implementation is $599, the deep package $999, and monitoring $149/month. No guarantee of AI citations or rankings.'] },
    ],
    faq: [
      ['Is this a real client report?', 'No. It is a labelled sample built from public evidence only, and no business was contacted. It shows format and method, not results.'],
      ['What does the paid $149 diagnostic add?', 'Dated prompt answers for your business and town, a competitor mention/citation log, a website, Google Business Profile and schema audit, and a prioritized fix list in writing by email.'],
      ['Can you guarantee AI will recommend my business?', 'No. Nobody can honestly guarantee AI citations, rankings, traffic or revenue. The diagnostic gives dated evidence and concrete fixes.'],
    ],
    links: [['/services/geo-ai-search-visibility', 'GEO / AI search visibility service'], ['/services/async-ai-search-visibility-audit', 'Async AI search visibility audit'], ['/tools/ai-visibility-checker', 'Free AI Visibility Checker'], ['/pricing', 'Pricing'], ['/contact', 'Contact']],
  },
};
const FAQ_PAGE = {
  sections: [
    { h: 'AI visibility (GEO) and pricing', p: ['The $149 AI Visibility Diagnostic is a written, email-only report: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, and a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days. Implementation is $599, the deep package is $999, and monitoring is $149/month. No one can guarantee AI citations, rankings, traffic or revenue. Start free with the AI Visibility Checker, or read the labelled sample report.'] },
    { h: 'Websites, e-commerce and technical SEO', p: ['Custom React, Next.js and Python/Django builds avoid plugin bloat and are built for strong PageSpeed scores, crawlable HTML and structured data that matches the visible page. For Bangladeshi and F-Commerce brands we integrate bKash, Nagad, SSLCommerz, Steadfast, Pathao and RedX with server-side Meta Conversion API tracking; for global brands, Stripe, PayPal and wallet payments.'] },
    { h: 'AI agents and automation', p: ['RAG agents are trained on your catalog, SOPs or documents with access controls, and can be deployed on your website, WhatsApp Business, Messenger, Telegram or Discord to answer questions, look up orders and qualify leads. Answers are only as good as the source material you provide, which is why the scope is confirmed in writing first.'] },
    { h: 'Agreements, ownership and 50/50 terms', p: ['For qualified projects we deliver a 48-hour staging prototype so you can test the UI or AI flow early. Terms are 50% upfront to start, and the final 50% only after you verify the live system in a real test. On final payment you receive the GitHub repository, source code, database schemas and deployment keys — no vendor lock-in.'] },
  ],
  faq: [
    ['How much does the AI Visibility Diagnostic cost?', 'It is $149, credited toward the $599 implementation within 14 days. Implementation is $599, the deep package is $999, and monitoring is $149/month.'],
    ['Can you guarantee AI will recommend my business?', 'No. Nobody can honestly guarantee AI citations, rankings, traffic or revenue. The diagnostic gives dated evidence of what AI says today and what to fix first.'],
    ['Why choose custom Next.js or Django over WordPress or Shopify?', 'Custom builds avoid dozens of third-party plugins, keep pages crawlable and fast, and match your exact checkout and business logic. The right choice depends on your store and budget, and is confirmed in the written scope.'],
    ['Can you integrate payment gateways and courier APIs?', 'Yes. bKash, Nagad, SSLCommerz, Steadfast, Pathao and RedX for Bangladesh; Stripe, PayPal and Solana/EVM wallets for global brands.'],
    ['How does the 48-hour prototype and 50/50 policy work?', 'You test a staging prototype early, pay 50% upfront to start the build, and pay the final 50% only after verifying the live system yourself.'],
    ['Do I own the source code?', 'Yes. On final payment you receive the repository, source code, database schemas and deployment keys, with no vendor lock-in.'],
  ],
  links: [['/tools/ai-visibility-checker', 'Free AI Visibility Checker'], ['/services/geo-ai-search-visibility', 'GEO / AI search visibility service'], ['/geo-sample-report', 'Sample GEO report (labelled sample, not a client result)'], ['/pricing', 'Pricing'], ['/contact', 'Contact'], ['mailto:hello@cryptowebbuild.com', 'hello@cryptowebbuild.com']],
};
function renderSections(sections) {
  return sections.map((s) => {
    const parts = [`<h2 class="font-display text-2xl font-bold text-slate-900 dark:text-white mt-10">${escapeHtml(s.h)}</h2>`];
    (s.p || []).forEach((para) => parts.push(`<p class="text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(para)}</p>`));
    if (s.ul && s.ul.length) parts.push(`<ul class="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">${s.ul.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`);
    return parts.join('\n            ');
  }).join('\n            ');
}
function renderFaqBlock(faq) {
  return `<h2 class="font-display text-2xl font-bold text-slate-900 dark:text-white mt-10">Questions</h2>\n            ${faq.map(([q, a]) => `<h3 class="font-display text-lg font-bold text-slate-900 dark:text-white mt-6">${escapeHtml(q)}</h3>\n            <p class="text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHtml(a)}</p>`).join('\n            ')}`;
}
function renderMoneyPage(route) {
  const page = MONEY_PAGES[route];
  if (!page) return '';
  return `\n        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10 space-y-4">\n            ${renderSections(page.sections)}\n            ${renderFaqBlock(page.faq)}\n            <p class="text-sm pt-4">${page.links.map(([href, label]) => `<a href="${href}" class="font-bold underline">${escapeHtml(label)}</a>`).join(' · ')}</p>\n            <p class="text-sm">By email, no call: <a href="mailto:hello@cryptowebbuild.com?subject=AUDIT" class="font-bold underline">hello@cryptowebbuild.com</a> · <a href="https://wa.me/8801618138820" class="font-bold underline">WhatsApp: 01618-138820</a></p>\n        </section>`;
}
function renderFaqPage() {
  return `\n        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10 space-y-4">\n            ${renderSections(FAQ_PAGE.sections)}\n            ${renderFaqBlock(FAQ_PAGE.faq)}\n            <p class="text-sm pt-4">${FAQ_PAGE.links.map(([href, label]) => `<a href="${href}" class="font-bold underline">${escapeHtml(label)}</a>`).join(' · ')}</p>\n        </section>`;
}
function faqPageEntity(canonicalUrl, faq) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  };
}
function offerEntities(page, canonicalUrl) {
  return page.offers.map((o) => ({
    '@type': 'Offer', name: o.name, price: o.price, priceCurrency: 'USD',
    description: o.description, url: canonicalUrl,
    itemOffered: { '@type': 'Service', name: o.name },
  }));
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

    // Clamp head title to 60 chars at a word boundary (H1 stays complete).
    const clampHead = (value, max) => {
      if (value.length <= max) return value;
      const cut = value.slice(0, max + 1);
      const at = cut.lastIndexOf(' ');
      return (at > max * 0.6 ? cut.slice(0, at) : value.slice(0, max)).replace(/[\s|\-–—:,;]+$/, '');
    };
    const pageTitle = clampHead(meta.title, 60);
    const fullDesc = meta.description;
    let pageDesc = meta.description;
    if (pageDesc.length > 150) {
      const cut = pageDesc.slice(0, 149);
      const lastSpace = cut.lastIndexOf(' ');
      pageDesc = `${cut.slice(0, lastSpace > 100 ? lastSpace : 149).replace(/[\s,;:—-]+$/, '')}…`;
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
      const current = blogPosts[currentPostIndex];
      const sameCategory = blogPosts.filter((p, i) => i !== currentPostIndex && p.category === current.category);
      const others = blogPosts.filter((p, i) => i !== currentPostIndex && p.category !== current.category);
      const relatedPosts = [...sameCategory, ...others].slice(0, 4);
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Related Engineering Guides</h2>
          <ul class="space-y-2 text-sm">
            ${relatedPosts.map((p) => `<li><a href="/blog/${escapeHtml(p.slug)}" class="text-indigo-600 dark:text-indigo-400 hover:underline">${escapeHtml(p.title)}</a></li>`).join('\n            ')}
            <li><a href="/blog" class="font-bold hover:underline">Browse All ${blogPosts.length} Engineering Articles →</a></li>
          </ul>
        </section>`;
    } else if (MONEY_PAGES[route]) {
      extraLinksSection = renderMoneyPage(route);
    } else if (route === '/faq') {
      extraLinksSection = renderFaqPage();
    } else if (route === '/about' || route === '/contact') {
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10 space-y-4">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white">How working with CryptoWebBuild works</h2>
          <p class="text-sm">CryptoWebBuild is run by Shagar Ahmed. The $149 AI Visibility Diagnostic for local service businesses is written and delivered by email, no call: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, prioritized fix list, credited toward the $599 implementation within 14 days. Implementation $599, deep package $999, monitoring $149/month. No guarantee of AI citations, rankings, traffic or revenue.</p>
          <p class="text-sm">Start free with the <a href="/tools/ai-visibility-checker" class="font-bold underline">free AI Visibility Checker</a>, read the <a href="/geo-sample-report" class="font-bold underline">labelled sample report</a> (sample, not a client result), email <a href="mailto:hello@cryptowebbuild.com?subject=AUDIT" class="font-bold underline">AUDIT to hello@cryptowebbuild.com</a>, or message <a href="https://wa.me/8801618138820" class="font-bold underline">WhatsApp 01618-138820</a>. Website builds: written scope by email, staging build to test on your own device, final 50% only after testing, repository handover at launch.</p>
          <p class="text-sm"><a href="/services/async-ai-search-visibility-audit" class="font-bold underline">Async AI visibility audit for US home services</a> · <a href="/pricing" class="font-bold underline">Pricing</a> · <a href="/contact" class="font-bold underline">Contact</a> · <a href="mailto:hello@cryptowebbuild.com" class="font-bold underline">hello@cryptowebbuild.com</a></p>
        </section>`;
    } else if (route === '/projects') {
      extraLinksSection = `
        <section class="mt-10 pt-8 border-t border-slate-200 dark:border-white/10">
          <h2 class="text-lg font-bold text-slate-900 dark:text-white mb-4">Projects, samples and own products — labelled (no client results claimed where stated)</h2>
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
            <p class="text-sm"><a href="/tools/ai-visibility-checker" class="font-bold underline">Free AI Visibility Checker</a> · <a href="https://github.com/cryptowebbuild" class="font-bold underline">88 public repos on GitHub</a></p>
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Three services, one goal — more clients</h2>
            <h3 class="font-bold">SEO that brings clients</h3>
            <p class="text-sm">Local SEO and Google visibility: service pages that match what customers search, Google Business Profile consistency, reviews and local signals, technical fixes. We sell visibility and calls, not reports. <a href="/services" class="font-bold underline">Explore services</a></p>
            <h3 class="font-bold">AI visibility (GEO)</h3>
            <p class="text-sm">We check whether ChatGPT, Gemini and Perplexity can find and recommend your business, then fix the blockers: crawler access, llms.txt, structured data, and answer-ready content. Start with the $149 AI Visibility Diagnostic, credited toward the $599 implementation. By trade: <a href="/services/ai-visibility-for-hvac" class="font-bold underline">HVAC</a>, <a href="/services/ai-visibility-for-plumbers" class="font-bold underline">plumbers</a>, <a href="/services/ai-visibility-for-dentists" class="font-bold underline">dentists</a>. <a href="/services/geo-ai-search-visibility" class="font-bold underline">AI search visibility service</a></p>
            <h3 class="font-bold">Websites &amp; fixes</h3>
            <p class="text-sm">Fast, mobile-first websites for local businesses, and repair of existing sites: speed, broken pages, wrong information, contact forms that lose leads. <a href="/contact" class="font-bold underline">Talk about your website</a></p>
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Check your site free, in one minute</h2>
            <p class="text-sm">We built free tools so you can see the problems yourself before paying anyone: the free guided website self-audit (answer plain questions about your homepage — it does not crawl your site), the AI Visibility Checker (20 buyer questions to test in ChatGPT and Gemini), and 56 free tools on tools.cryptowebbuild.com. No signup.</p>
            <p class="text-sm"><a href="https://tools.cryptowebbuild.com/website-audit-checker/" class="font-bold underline">Run the free guided self-audit</a> · <a href="/tools/ai-visibility-checker" class="font-bold underline">Free AI Visibility Checker</a></p>
            <img src="/og-default.png" alt="CryptoWebBuild free tools for checking website SEO and AI visibility" loading="lazy" />
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Simple process, everything in writing</h2>
            <ol class="space-y-2 text-sm">
              <li><strong>1. Free check</strong> — Run the audit tool or message us your website on WhatsApp.</li>
              <li><strong>2. Written diagnosis</strong> — You get the evidence: what is broken, what it costs you, what we fix first. For AI visibility, the $149 diagnostic goes deeper and is credited toward the $599 implementation if you continue within 14 days.</li>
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
            <p class="text-sm">CryptoWebBuild is led by Shagar Ahmed, founder and lead engineer. We build our own tools in public — the AI visibility checker and 56 free utilities — and use the same systems on client sites. Honest limits: we do not guarantee rankings or AI recommendations, because nobody controls Google or ChatGPT. What we guarantee is evidence, clear prices, and work you can verify.</p>
          </div>
          <div class="space-y-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-white">Frequently asked questions</h2>
            <h3 class="font-bold">How much does it cost?</h3>
            <p class="text-sm">The free audit tool costs nothing. The AI Visibility Diagnostic is $149, credited toward the $599 implementation if you proceed within 14 days. Website and SEO work is quoted in writing after diagnosis — no surprise bills.</p>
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
            <p class="text-sm"><a href="https://tools.cryptowebbuild.com/website-audit-checker/" class="font-bold underline">Run the free guided self-audit</a> · <a href="https://wa.me/8801618138820" class="font-bold underline">WhatsApp us</a></p>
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
    // Per-page share image + og:type. Dimensions/type must match the real file:
    // og-default.png is 1200x630 PNG; local blog covers are 1600x900 WebP;
    // Pexels covers are requested at 1200x630 JPEG; justimagine hero is 1600x1000 WebP.
    const isCaseRoute = CASE_STUDY_LINKS.some((c) => c.href === route);
    const ogTypeValue = isBlogPost || isCaseRoute ? 'article' : 'website';
    routeHtml = routeHtml.replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${ogTypeValue}" />`
    );
    {
      const img = meta.image || `${BASE_URL}/og-default.png?v=20261217`;
      let imgType = 'image/png'; let imgW = '1200'; let imgH = '630';
      if (img.includes('images.pexels.com')) { imgType = 'image/jpeg'; imgW = '1200'; imgH = '630'; }
      else if (img.includes('/blog/covers/')) { imgType = 'image/webp'; imgW = '1600'; imgH = '900'; }
      else if (img.includes('justimagine-hero')) { imgType = 'image/webp'; imgW = '1600'; imgH = '1000'; }
      else if (/\.webp($|\?)/.test(img)) { imgType = 'image/webp'; imgW = '1200'; imgH = '630'; }
      const ogImage = escapeHtml(img);
      routeHtml = routeHtml
        .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${ogImage}" />`)
        .replace(/<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:type" content="${imgType}" />`)
        .replace(/<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:width" content="${imgW}" />`)
        .replace(/<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:height" content="${imgH}" />`)
        .replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:alt" content="${safeTitle}" />`)
        .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${ogImage}" />`);
    }
    if (ogTypeValue === 'article') {
      const published = isBlogPost && matchedPost ? toIsoDate(matchedPost.date) : route === '/justimagine' ? '2026-11-21' : null;
      const articleTags = [
        published ? `<meta property="article:published_time" content="${published}" />` : '',
        published ? `<meta property="article:modified_time" content="${published}" />` : '',
        '<meta property="article:author" content="Shagar Ahmed" />',
      ].filter(Boolean).join('\n  ');
      routeHtml = routeHtml.replace(/<\/head>/i, `  ${articleTags}\n</head>`);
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
          logo: `${BASE_URL}/favicon.svg`,
          image: `${BASE_URL}/og-default.png`,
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

      const moneyPage = MONEY_PAGES[route];
      if (moneyPage) {
        pageEntity = {
          '@type': moneyPage.app ? 'WebApplication' : 'Service',
          '@id': `${canonicalUrl}#service`,
          name: moneyPage.name,
          serviceType: moneyPage.serviceType,
          description: pageDesc,
          url: canonicalUrl,
          provider: { '@id': orgId },
          areaServed: moneyPage.areaServed,
          audience: { '@type': 'BusinessAudience', audienceType: moneyPage.audience },
          offers: offerEntities(moneyPage, canonicalUrl),
        };
        if (moneyPage.app) {
          pageEntity.applicationCategory = 'BusinessApplication';
          pageEntity.operatingSystem = 'Any';
        }
      }
      const graph = [...baseEntities, pageEntity];
      if (moneyPage) graph.push(faqPageEntity(canonicalUrl, moneyPage.faq));
      if (route === '/faq') graph.push(faqPageEntity(canonicalUrl, FAQ_PAGE.faq));
      if (route === '/') {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: [
            ['How much does CryptoWebBuild cost?', 'The free audit tool costs nothing. The AI Visibility Diagnostic is $149, credited toward the $599 implementation if you proceed within 14 days. Website and SEO work is quoted in writing after diagnosis.'],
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
