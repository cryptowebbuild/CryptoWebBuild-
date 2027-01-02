import React from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Bot,
  Code2,
  Search,
  ShieldCheck,
  ArrowRight,
  MessageSquare,
  ExternalLink,
} from 'lucide-react';
import SEO from '../components/SEO';
import OptimizedImage from '../components/OptimizedImage';
import EdelMockup from '../components/EdelMockup';
import ProjectScopeBuilder from '../components/ProjectScopeBuilder';
import TrustBadges from '../components/TrustBadges';
import InstantWebsiteAudit from '../components/InstantWebsiteAudit';
import SpotlightCard from '../components/SpotlightCard';

const Home: React.FC = () => {

  const featuredCases = [
    {
      id: 'auracommerce',
      title: 'Edel Bangladesh Luxury Store',
      category: 'Sample Build · 1-Click E-Commerce',
      metric: 'Live storefront build',
      desc: 'Replaced manual "Inbox for Price" chat with 1-click bKash/COD checkout and automated Steadfast courier sync.',
      tech: ['Next.js 15', '1-Click bKash/COD', 'Steadfast API'],
      link: '/auracommerce',
      liveUrl: 'https://cryptowebbuild.github.io/edel-bangladesh/',
      mockup: 'edel',
    },
    {
      id: 'clickrunclaw',
      title: 'ClickRunClaw Cloud Engine',
      category: 'Own Product · Automation SaaS',
      metric: 'Automation SaaS build',
      desc: 'Our own product, built and operated by CryptoWebBuild: enquiry-to-CRM automation for EU small businesses. New product, no client results claimed.',
      tech: ['Python / Django', 'Vector RAG', 'Next.js'],
      link: '/clickrunclaw',
      liveUrl: 'https://clickrunclaw.com/',
      img: '/projects/clickrunclaw.webp',
    },
    {
      id: 'shopfast',
      title: 'ShopFast Headless Storefront',
      category: 'Sample Build · Headless E-Commerce',
      metric: 'Headless storefront build',
      desc: 'Sample headless storefront build showing a fast static-edge React checkout with Stripe and local payment options.',
      tech: ['Next.js', 'Stripe / bKash', 'Technical SEO'],
      link: '/shopfast',
      liveUrl: 'https://cryptowebbuild.com/shopfast',
      img: '/projects/shopfast.webp',
    },
  ];

  return (
    <div className="space-y-20 md:space-y-28 overflow-x-clip">
      <SEO
        title="AI Visibility Diagnostic $149 | CryptoWebBuild"
        description="$149 AI Visibility Diagnostic for local service businesses — by email, no call. Free AI Visibility Checker, plus fast websites by Shagar Ahmed. No guarantee of AI citations or rankings."
        keywords={[
          'Full-Stack Web Developer',
          'Python Django Developer',
          'Next.js E-commerce Developer',
          '1-Click Checkout Website Bangladesh',
          'Technical SEO Web Design',
          'CryptoWebBuild',
          'Shagar Ahmed',
        ]}
        canonical="/"
        schemaType="Organization"
        faq={[
          { question: 'How much does CryptoWebBuild cost?', answer: 'The free self-audit and checker cost nothing. The AI Visibility Diagnostic is $149, credited toward the $599 implementation if you proceed within 14 days. Website and SEO work is quoted in writing after diagnosis.' },
          { question: 'Do I need a call?', answer: 'No. Everything runs by email or WhatsApp, with written evidence at each step.' },
          { question: 'Can you guarantee first place on Google or ChatGPT?', answer: 'No. We fix the proven blockers and measure the change honestly.' },
          { question: 'Can you fix my existing website instead of rebuilding?', answer: 'Usually yes. Most sites lose clients from fixable issues: speed, missing pages, wrong hours, blocked AI crawlers.' },
          { question: 'How fast will I see results?', answer: 'Technical fixes can show in days; rankings and AI mentions typically move over weeks. We report what changed, honestly.' },
          { question: 'Which businesses do you work with?', answer: 'Local service businesses such as dental, HVAC, plumbing and clinics, in Bangladesh and internationally.' },
        ]}
      />

      {/* Hero */}
      <section className="relative px-4 sm:px-6 pt-4 md:pt-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (7 cols) — High-Conversion Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>$149 AI Visibility Diagnostic · By Email, No Call</span>
            </div>

            <h1
              className="font-display text-3xl sm:text-5xl lg:text-[56px] font-black tracking-tight leading-[1.08] text-slate-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Does AI recommend your business — or your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 dark:from-indigo-400 dark:via-cyan-300 dark:to-indigo-300">
                competitor?
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed font-normal">
              For local service businesses: a{' '}
              <strong className="text-slate-900 dark:text-white">$149 AI Visibility Diagnostic</strong>{' '}
              — 20 buyer prompts logged, competitor mentions recorded, website and Google profile
              checked, prioritized fixes in writing. Everything by email, no sales call, credited toward the $599 implementation within 14 days. I also build fast websites when the fix needs one.
            </p>

            {/* Clear, Focused 2-Button Action Bar */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full sm:w-auto pt-1">
              <Link
                to="/tools/ai-visibility-checker"
                className="w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2 px-7 py-3.5 neon-button text-white font-semibold rounded-xl text-sm whitespace-nowrap shadow-lg shadow-indigo-500/20 hover:scale-[1.02] transition-transform"
              >
                <Zap className="w-4 h-4" />
                <span>Free AI Visibility Checker</span>
              </Link>
              <Link
                to="/services/async-ai-search-visibility-audit"
                className="w-full sm:w-auto min-h-[48px] flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-xl hover:opacity-90 transition-opacity text-sm whitespace-nowrap shadow-sm"
              >
                <Search className="w-4 h-4 text-indigo-500 dark:text-indigo-600" />
                <span>$149 AI Visibility Diagnostic — No Call</span>
              </Link>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Need a website instead?{' '}
              <Link to="/contact" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
                Claim a 48-hour prototype
              </Link>{' '}
              — pay the final 50% only after testing the live staging build. No guarantee of AI
              citations, rankings, traffic or revenue.
            </p>

            {/* Subtle WhatsApp & Availability Status */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Direct WhatsApp: <strong className="text-slate-800 dark:text-slate-200">01618-138820</strong> · Available for January 2027</span>
            </div>

            {/* 4 Crisp Key Proof Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200 dark:border-white/[0.07] w-full tabular-nums">
              {[
                { val: '$149', label: 'AI Visibility Diagnostic' },
                { val: '20', label: 'Buyer Prompts Logged' },
                { val: 'No call', label: 'Written, By Email' },
                { val: 'Free', label: 'AI Visibility Checker' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-white/[0.06] text-center lg:text-left"
                >
                  <div className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                    {item.val}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols) — Clean Founder Portrait + 60fps SVG Motion Graphic & 1-Line Live Proof */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-3xl glass-panel p-5 sm:p-6 space-y-5 gpu-accelerated">
              {/* Top Founder Identity & Live Portrait */}
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border border-slate-200 dark:border-white/15 shrink-0 bg-slate-900">
                  <OptimizedImage
                    src="/hero-avatar.webp"
                    alt="Shagar Ahmed — Founder & Principal Architect at CryptoWebBuild"
                    className="w-full h-full object-cover"
                    fill={true}
                    priority={true}
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Direct Lead Engineer · Zero Outsourcing
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white truncate">
                    Shagar Ahmed
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Python/Django · Next.js 15 · Technical SEO
                  </p>
                </div>
              </div>

              {/* 60fps Hardware-Accelerated SVG Architecture Motion Graphic (Zero Video Bloat) */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#090A0F] border border-slate-200/80 dark:border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="text-slate-600 dark:text-slate-400 font-semibold">
                    Live Conversion Pipeline
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                    Fast LCP · Low CLS
                  </span>
                </div>

                <svg
                  viewBox="0 0 380 76"
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label="Sub-second Next.js and Django conversion pipeline diagram"
                >
                  {/* Base Connection Track */}
                  <line
                    x1="55"
                    y1="38"
                    x2="325"
                    y2="38"
                    stroke="rgba(99, 102, 241, 0.2)"
                    strokeWidth="2"
                  />
                  {/* 60fps GPU Signal Stream */}
                  <line
                    x1="55"
                    y1="38"
                    x2="325"
                    y2="38"
                    stroke="#6366F1"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="animate-signal-flow"
                  />

                  {/* Node 1: Edge */}
                  <g transform="translate(8, 12)">
                    <rect
                      width="94"
                      height="52"
                      rx="10"
                      fill="#11131A"
                      stroke="rgba(255,255,255,0.12)"
                    />
                    <text x="47" y="23" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700" fontFamily="monospace">
                      Next.js Edge
                    </text>
                    <text x="47" y="39" textAnchor="middle" fill="#10B981" fontSize="10" fontWeight="700" fontFamily="monospace">
                      Fast load
                    </text>
                  </g>

                  {/* Node 2: Checkout / API */}
                  <g transform="translate(143, 12)">
                    <rect
                      width="94"
                      height="52"
                      rx="10"
                      fill="#11131A"
                      stroke="rgba(99, 102, 241, 0.45)"
                    />
                    <text x="47" y="23" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700" fontFamily="monospace">
                      1-Click Pay
                    </text>
                    <text x="47" y="39" textAnchor="middle" fill="#818CF8" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                      Stripe · bKash
                    </text>
                  </g>

                  {/* Node 3: Revenue Outcome */}
                  <g transform="translate(278, 12)">
                    <rect
                      width="94"
                      height="52"
                      rx="10"
                      fill="#11131A"
                      stroke="rgba(16, 185, 129, 0.45)"
                    />
                    <text x="47" y="23" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="700" fontFamily="monospace">
                      Technical SEO
                    </text>
                    <text x="47" y="39" textAnchor="middle" fill="#10B981" fontSize="10" fontWeight="700" fontFamily="monospace">
                      Fast Checkout
                    </text>
                  </g>
                </svg>
              </div>

              {/* 1-Line Live Client & GitHub Verification Bar */}
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  Inspect Live Proof:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://cryptowebbuild.github.io/edel-bangladesh/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-semibold hover:border-indigo-500/40 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>Edel BD Live</span>
                    <ExternalLink className="w-3 h-3 text-indigo-500" />
                  </a>
                  <a
                    href="https://clickrunclaw.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-semibold hover:border-indigo-500/40 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>ClickRunClaw</span>
                    <ExternalLink className="w-3 h-3 text-indigo-500" />
                  </a>
                  <a
                    href="https://github.com/cryptowebbuild"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-semibold hover:border-indigo-500/40 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3 text-emerald-500" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free checker + public GitHub activity, right after the hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#11131A] px-6 py-5">
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 text-center md:text-left">
            <strong className="text-slate-900 dark:text-white">Start free:</strong> run the AI
            Visibility Checker on your business, then decide if the $149 diagnostic is worth it.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              to="/tools/ai-visibility-checker"
              className="min-h-[48px] flex items-center gap-2 px-6 py-3 neon-button text-white font-semibold rounded-xl text-sm whitespace-nowrap"
            >
              <Zap className="w-4 h-4" />
              <span>Free AI Visibility Checker</span>
            </Link>
            <a
              href="https://github.com/cryptowebbuild"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-xl text-sm whitespace-nowrap hover:opacity-90 transition-opacity"
            >
              <span>88 public repos on GitHub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* STAGE 1.5: BALANCED 4-PILLAR TRUST & VALUE ASSURANCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <TrustBadges />
      </section>

      {/* STAGE 2: 4 CORE ENGINEERING SERVICES — ARCHITECTURAL SUBSTANCE (NO CHECKLIST CLUTTER) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
              01 · Core Engineering Capabilities
            </div>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Four Systems Engineered for Direct ROI.
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Built for international SaaS &amp; D2C brands ($ USD) and high-growth Bangladesh stores (৳ BDT).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {[
            {
              icon: Code2,
              badge: '01 · Web & E-Commerce',
              title: 'Sub-Second Stores & Full-Stack Apps',
              desc: 'Replace slow WordPress templates and manual "Inbox for Price" selling with fast Next.js 15 storefronts and scalable Python/Django backends.',
              tech: ['Next.js 15', 'Stripe / bKash Tokenization', 'Steadfast Courier API'],
              link: '/services/ecommerce-development-bangladesh',
              cta: 'Explore 1-Click E-Commerce',
            },
            {
              icon: Search,
              badge: '02 · Speed & Technical SEO',
              title: 'Technical SEO & AI Visibility',
              desc: 'Core Web Vitals engineering, Schema.org JSON-LD, and AI Search (GEO) indexing that capture high-intent buyers organically.',
              tech: ['Engineered for fast PageSpeed', 'JSON-LD Structured Data', 'Meta CAPI & GA4'],
              link: '/services/crypto-growth',
              cta: 'Explore SEO System',
            },
            {
              icon: Search,
              badge: '03 · GEO / AI Visibility',
              title: 'GEO Diagnostic — $149, No Call',
              desc: 'Why does AI recommend your competitor? Written diagnostic for local service businesses: 20 buyer prompts, competitor citation log, schema/GBP audit — by email.',
              tech: ['$149 Diagnostic', '$599 Implementation', 'Sample Report'],
              link: '/services/geo-ai-search-visibility',
              cta: 'Get the GEO Diagnostic',
            },
            {
              icon: Bot,
              badge: '04 · Autonomous AI',
              title: '24/7 WhatsApp & Web Order Pipelines',
              desc: 'Custom automated workflows and catalog-trained assistants that reply in 0.6s, qualify leads, and confirm orders 24/7.',
              tech: ['WhatsApp & Telegram RAG', 'Automated Order Verification', 'Zero SaaS Markup'],
              link: '/services/ai-automation',
              cta: 'Explore Automation',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <SpotlightCard
                key={pillar.title}
                className="p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 font-normal">
                    {pillar.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]">
                    {pillar.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-[11px] font-mono text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={pillar.link}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:translate-x-1 transition-transform"
                >
                  <span>{pillar.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* STAGE 3: TOP 3 VERIFIED PRODUCTION PROJECTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
              02 · Verified Production Proof
            </div>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Shipped Systems &amp; Live Client Results.
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#11131A] border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white font-semibold text-xs hover:border-indigo-500/40 transition-colors self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>View All 13 Case Studies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCases.map((project) => (
            <article
              key={project.id}
              className="group rounded-3xl glass-panel overflow-hidden flex flex-col justify-between hover:border-indigo-500/40 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-[#090A0F] border-b border-slate-200/80 dark:border-white/[0.06]">
                  {project.mockup === 'edel' ? (
                    <EdelMockup className="w-full h-full object-cover" showControls={false} hideBadges />
                  ) : (
                    <img
                      src={project.img}
                      alt={`Preview of ${project.title}`}
                      width={600}
                      height={360}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>

                <div className="p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mb-2">
                    <span>{project.category}</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{project.metric}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.tech.map((t, index) => (
                      <React.Fragment key={t}>
                        {index > 0 && <span aria-hidden="true">·</span>}
                        <span>{t}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-200/60 dark:border-white/[0.05] flex items-center gap-2.5">
                <Link
                  to={project.link}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs text-center hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Case Study
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-semibold text-xs inline-flex items-center gap-1.5 hover:border-indigo-500/40 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* LOCAL SERVICE FEATURE — FULL-WIDTH CARD */}
        <article className="mt-6 rounded-3xl glass-panel overflow-hidden group hover:border-indigo-500/40 transition-colors">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-5 relative bg-slate-100 dark:bg-[#090A0F] border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-white/[0.06]">
              <img
                src="/projects/justimagine-hero.webp"
                alt="Just Imagine Heating homepage with a Gas Safe registration, engineer photo and emergency call button"
                width={1600}
                height={1000}
                className="w-full h-full min-h-[220px] sm:min-h-[280px] object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="px-2.5 py-1 rounded-full bg-slate-900/[0.04] dark:bg-white/5 border border-slate-200 dark:border-white/10 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Sample Build · Local Service / SEO
                  </span>
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">Rugby, UK</span>
                </div>
                <div className="text-xs font-mono font-bold mb-1 text-emerald-600 dark:text-emerald-400">
                  Local SEO · Call-first funnel
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-2 mb-2">
                  Just Imagine Heating
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-2xl">
                  A Gas Safe heating and plumbing site built to win local searches: six service pages, eight town
                  pages, trust-first proof above the fold, and three ways to start a conversation.
                </p>

                <div className="grid grid-cols-3 gap-3 mt-5 max-w-md tabular-nums">
                  {[
                    { v: '20+', l: 'Pages' },
                    { v: '8', l: 'Areas' },
                    { v: '6', l: 'Services' },
                  ].map((m) => (
                    <div key={m.l} className="rounded-xl border border-slate-200/80 dark:border-white/[0.06] px-3 py-2">
                      <div className="font-display font-bold text-lg text-slate-900 dark:text-white">{m.v}</div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">{m.l}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to="/justimagine"
                  className="flex-1 sm:flex-none py-2.5 px-5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs text-center hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Case Study
                </Link>
                <a
                  href="https://cryptowebbuild.github.io/justimagine-preview/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-semibold text-xs inline-flex items-center gap-1.5 hover:border-indigo-500/40 transition-colors whitespace-nowrap"
                >
                  <span>Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* STAGE 3.5: FREE INSTANT SPEED AUDIT TOOL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto">
        <InstantWebsiteAudit />
      </section>

      {/* STAGE 4: VERIFIED CLIENT REVIEWS & ROI OUTCOMES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-2">
              03 · Sample Work &amp; Own Products, Labelled
            </div>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Honest proof. No borrowed results.
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            We do not publish client testimonials we cannot prove. What you see below is sample work and our own product, labelled as such — judge the builds themselves.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 sm:p-7 rounded-3xl glass-panel border border-amber-500/20 bg-amber-500/[0.02] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p lang="bn" className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed italic">
                Sample build: a 1-click storefront with bKash/COD checkout and Steadfast courier booking, built to replace manual inbox selling. Open the live demo and test the checkout yourself.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">Edel Bangladesh — Sample Build</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Luxury Bridal Jewelry &amp; Churi</div>
              </div>
              <a
                href="https://cryptowebbuild.github.io/edel-bangladesh/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-amber-500 hover:text-amber-400 font-bold inline-flex items-center gap-1"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-3xl glass-panel border border-indigo-500/20 bg-indigo-500/[0.02] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed italic">
                Our own product, built and operated by CryptoWebBuild. It is new and we claim no client results for it yet — the site itself shows exactly what the $499 pilot builds.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">ClickRunClaw — Own Product</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Built &amp; operated by CryptoWebBuild</div>
              </div>
              <a
                href="https://clickrunclaw.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-indigo-400 hover:text-indigo-300 font-bold inline-flex items-center gap-1"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="p-6 sm:p-7 rounded-3xl glass-panel border border-emerald-500/20 bg-emerald-500/[0.02] flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-slate-700 dark:text-slate-200 text-sm leading-relaxed italic">
                Sample build: a headless Next.js storefront showing fast product pages and a short checkout path. No sales results are claimed for this demo.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">ShopFast — Sample Build</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Direct-to-Consumer Brand</div>
              </div>
              <Link
                to="/shopfast"
                className="text-xs text-emerald-500 hover:text-emerald-400 font-bold inline-flex items-center gap-1"
              >
                <span>Case Study</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 4.5: HOW A BUILD RUNS — FOUR STEPS, NO SURPRISES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-2">
              How a Build Runs
            </div>
            <h2
              className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Four steps. No surprises.
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            The same sequence on every project, from a single storefront to a multi-role web app.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Scope in writing',
              desc: 'One email or a WhatsApp thread is enough — no call needed. You get a fixed scope, a fixed price, and the milestones in writing before anything starts.',
            },
            {
              step: '02',
              title: 'Working prototype in 48h',
              desc: 'A clickable Next.js build on a private URL, not a Figma file. You test the real pages and the real checkout flow.',
            },
            {
              step: '03',
              title: 'Visible weekly builds',
              desc: 'Staging updates as work lands. Every button, form, and payment path is testable on your own phone while the build is still open.',
            },
            {
              step: '04',
              title: 'Test, pay the final 50%, own the code',
              desc: 'You test every flow on staging first. Then the final milestone is due and the full repository transfers to your GitHub.',
            },
          ].map((item) => (
            <div key={item.step} className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#11131A] p-6">
              <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-3">{item.step}</div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STAGE 5.5: DUAL-CURRENCY SCOPE & QUOTE CONFIGURATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto">
        <ProjectScopeBuilder />
      </section>

      {/* STAGE 6: ZERO-RISK GUARANTEES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>05 · Risk-Free Client Protection</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Built 1-on-1. Zero Excuses. 100% Protected.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Every project includes written guarantees. The final 50% is only due after you test the staging build, and the repository is handed over at launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SpotlightCard className="p-6 sm:p-7 space-y-3 border-t-2 border-emerald-500">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 font-mono font-bold text-sm">
              50/50
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Pay 50% After Live Staging Test
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
              No full upfront payments. We start with 50%, deploy the working system to a private live URL, test every button, checkout, and speed metric with you, and only then do you pay the remaining 50%.
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-6 sm:p-7 space-y-3 border-t-2 border-indigo-500">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 font-mono font-bold text-sm">
              48h
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Working Prototype in 48 Hours
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
              You will not wait weeks just to see a Figma mock. Within 48 hours, you test a working, clickable React/Next.js prototype connected to real data and responsiveness.
            </p>
          </SpotlightCard>

          <SpotlightCard className="p-6 sm:p-7 space-y-3 border-t-2 border-amber-500">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 font-mono font-bold text-sm">
              100%
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Full Code Ownership + 30d Warranty
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
              Complete GitHub repository handover with zero vendor lock-in. Includes 30 days of free bug fixes, speed audits, and hands-on maintenance after launch.
            </p>
          </SpotlightCard>
        </div>
      </section>

      {/* STAGE 6.5: SEO / AI VISIBILITY CONTENT — problem, services, tools, process, FAQ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 cv-auto space-y-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Your customers ask Google and AI first
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            CryptoWebBuild helps local service businesses get found on Google and in AI answers
            like ChatGPT and Gemini — with SEO that brings clients, fast websites, and fixes for
            the errors quietly costing you calls. When a pipe bursts or a tooth hurts, people no
            longer flip through directories. They search Google, check the map, and increasingly
            ask ChatGPT or Gemini who to call. If your website is slow, thin, or invisible to AI
            crawlers, that customer calls your competitor — not because your work is worse, but
            because you were not in the answer. Most local business websites lose clients silently:
            missing service pages, wrong hours, no reviews strategy, technical errors nobody told
            the owner about. We find those leaks, show you the evidence, and fix them in order of
            impact.
          </p>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            By email or WhatsApp. No sales calls. No ranking guarantees — clear evidence, clear
            prices.
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Three services, one goal — more clients
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-white/[0.06] space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                SEO that brings clients
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                Local SEO and Google visibility: service pages that match what customers search,
                Google Business Profile consistency, reviews and local signals, technical fixes.
                We sell visibility and calls, not reports.
              </p>
              <Link to="/services" className="text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
                Explore services
              </Link>
            </div>
            <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-white/[0.06] space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                AI visibility (GEO)
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                We check whether ChatGPT, Gemini and Perplexity can find and recommend your
                business, then fix the blockers: crawler access, llms.txt, structured data, and
                answer-ready content. Start with the $149 AI Visibility Diagnostic, credited toward the $599 implementation.
              </p>
              <Link to="/services/geo-ai-search-visibility" className="text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
                AI search visibility service
              </Link>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                By trade:{' '}
                <Link to="/services/ai-visibility-for-hvac" className="font-bold hover:underline">HVAC</Link>{' · '}
                <Link to="/services/ai-visibility-for-plumbers" className="font-bold hover:underline">plumbers</Link>{' · '}
                <Link to="/services/ai-visibility-for-dentists" className="font-bold hover:underline">dentists</Link>
              </p>
            </div>
            <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-white/[0.06] space-y-3">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Websites &amp; fixes
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                Fast, mobile-first websites for local businesses, and repair of existing sites:
                speed, broken pages, wrong information, contact forms that lose leads.
              </p>
              <Link to="/contact" className="text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
                Talk about your website
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Check your site free, in one minute
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              We built free tools so you can see the problems yourself before paying anyone: the
              free guided website self-audit (answer plain questions about your homepage — it does
              not crawl your site), the AI Visibility Checker (20 buyer questions to test in
              ChatGPT and Gemini), and 56 free tools on tools.cryptowebbuild.com. No signup.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://tools.cryptowebbuild.com/website-audit-checker/"
                className="inline-flex items-center gap-2 px-6 py-3 neon-button text-white font-semibold rounded-xl text-sm"
              >
                Run the free guided self-audit
              </a>
              <Link
                to="/tools/ai-visibility-checker"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-xl text-sm"
              >
                Free AI Visibility Checker
              </Link>
            </div>
          </div>
          <img
            src="/og-default.png"
            alt="CryptoWebBuild free tools for checking website SEO and AI visibility"
            loading="lazy"
            className="w-full rounded-3xl border border-slate-200 dark:border-white/10"
          />
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Simple process, everything in writing
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 list-none">
            {[
              ['1. Free check', 'Run the audit tool or message us your website on WhatsApp.'],
              [
                '2. Written diagnosis',
                'You get the evidence: what is broken, what it costs you, what we fix first. For AI visibility, the $149 diagnostic goes deeper and is credited toward the $599 implementation if you continue within 14 days.',
              ],
              ['3. Fix & build', 'We implement in priority order and show before/after proof.'],
              [
                '4. Measure',
                'Rankings, calls and AI mentions tracked; you see what changed. No lock-in, no calls required — everything by email or WhatsApp.',
              ],
            ].map(([title, body]) => (
              <li
                key={title}
                className="p-6 rounded-3xl bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-white/[0.06] space-y-2"
              >
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">{body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <img
            src="/hero-avatar.webp"
            alt="Shagar Ahmed, founder of CryptoWebBuild, reviewing a local SEO audit"
            loading="lazy"
            className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-white/10"
          />
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                Built for local service businesses
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                Dentists, HVAC and plumbing companies, clinics, salons, restaurants and other local
                services — in Bangladesh and abroad. If your customers search before they call,
                visibility is your cheapest salesperson.
              </p>
            </div>
            <div className="space-y-3">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                Who is behind CryptoWebBuild?
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                CryptoWebBuild is led by Shagar Ahmed, founder and lead engineer. We build our own
                tools in public — the AI visibility checker and 56 free utilities —
                and use the same systems on client sites. Honest limits: we do not guarantee
                rankings or AI recommendations, because nobody controls Google or ChatGPT. What we
                guarantee is evidence, clear prices, and work you can verify.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {[
              [
                'How much does it cost?',
                'The free self-audit and checker cost nothing. The AI Visibility Diagnostic is $149, credited toward the $599 implementation if you proceed within 14 days. Website and SEO work is quoted in writing after diagnosis — no surprise bills.',
              ],
              [
                'Do I need a call?',
                'No. Everything runs by email or WhatsApp, with written evidence at each step.',
              ],
              [
                'Can you guarantee first place on Google or ChatGPT?',
                'No — and be careful with anyone who does. We fix the proven blockers and measure the change.',
              ],
              [
                'My website already exists. Can you fix it instead of rebuilding?',
                'Usually yes. Most sites lose clients from fixable issues: speed, missing pages, wrong hours, blocked AI crawlers.',
              ],
              [
                'How fast will I see results?',
                'Technical fixes can show in days; rankings and AI mentions typically move over weeks. We report what changed, honestly.',
              ],
              [
                'Which businesses do you work with?',
                'Local service businesses — dental, HVAC, plumbing, clinics and similar — in Bangladesh and internationally.',
              ],
            ].map(([q, a]) => (
              <div
                key={q}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#11131A] border border-slate-200/80 dark:border-white/[0.06] space-y-2"
              >
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{q}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl glass-panel p-6 sm:p-10 text-center space-y-4">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            See what your website is losing
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Run the free audit, or send your website on WhatsApp and we will reply with the top
            issues we find. hello@cryptowebbuild.com · WhatsApp +880 1618-138820
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://tools.cryptowebbuild.com/website-audit-checker/"
              className="inline-flex items-center gap-2 px-7 py-3.5 neon-button text-white font-semibold rounded-xl text-sm"
            >
              Run the free website audit
            </a>
            <a
              href="https://wa.me/8801618138820"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white font-semibold rounded-xl text-sm"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>

      {/* STAGE 7: FINAL 50/50 GUARANTEE CALL-TO-ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-8 cv-auto">
        <div className="rounded-3xl glass-panel p-6 sm:p-12 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>50 / 50 Milestone Protection · 100% Source Code Handover</span>
          </div>

          <h2
            className="font-display text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight max-w-3xl mx-auto leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Test Your Live System on Staging Before Paying the Final 50%.
          </h2>

          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Work 1-on-1 with Principal Engineer <strong className="text-slate-900 dark:text-white">Shagar Ahmed</strong>. Launch a sub-second storefront or web app in days—backed by measurable PageSpeed benchmarks you can test yourself.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/contact"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 neon-button text-white text-sm sm:text-base font-semibold rounded-xl whitespace-nowrap shadow-lg shadow-indigo-500/20"
            >
              <Zap className="w-4 h-4" />
              <span>Claim 48-Hour Prototype</span>
            </Link>

            <Link
              to="/services/geo-ai-search-visibility"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-xl hover:opacity-90 transition-opacity text-sm sm:text-base whitespace-nowrap shadow-sm"
            >
              <Search className="w-4 h-4 text-indigo-500 dark:text-indigo-600" />
              <span>$149 GEO Diagnostic — No Call</span>
            </Link>

            <a
              href="https://wa.me/8801618138820?text=Hi%20Sagor%2C%20I%20want%20to%20claim%20my%2048-Hour%20Prototype%20with%20the%2050/50%20Guarantee!"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm sm:text-base font-semibold rounded-xl hover:border-indigo-500/40 transition-colors whitespace-nowrap tabular-nums"
            >
              <MessageSquare className="w-4 h-4 text-emerald-500" />
              <span>WhatsApp: 01618-138820</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
