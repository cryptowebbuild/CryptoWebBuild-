import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import AutoGitMockup from '../components/AutoGitMockup';
import SolNovaMockup from '../components/SolNovaMockup';
import QuackInuMockup from '../components/QuackInuMockup';
import GigaChadMockup from '../components/GigaChadMockup';
import ShopFastMockup from '../components/ShopFastMockup';
import EdelMockup from '../components/EdelMockup';
import { ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'commerce' | 'saas' | 'ai-web3'>('all');

  const projects = [
    {
      id: 'justimagine',
      label: 'Preview build — no client results claimed',
      title: 'Just Imagine Heating',
      category: 'Local Service / SEO',
      metric: '20+ Pages • Call-First UX',
      group: 'commerce',
      desc: 'A Gas Safe heating and plumbing site for Rugby with six service pages, eight area pages, FAQs, and a call/WhatsApp-first funnel.',
      tech: ['Static HTML', 'Local SEO', 'Schema.org', 'CRO'],
      link: '/justimagine',
      img: '/projects/justimagine-hero.webp',
      liveUrl: 'https://cryptowebbuild.github.io/justimagine-preview/',
    },
    {
      id: 'clickrunclaw',
      label: 'Own product — no client results claimed',
      title: 'ClickRunClaw: 1-Click Cloud Engine',
      category: 'Flagship Cloud SaaS',
      metric: 'Automation SaaS build',
      group: 'ai-web3',
      desc: 'Managed 24/7 cloud runtime for OpenClaw & RAG AI agents with instant webhook provisioning for WhatsApp, Telegram & Discord.',
      tech: ['Cloud Runtime', 'RAG Webhooks', 'Next.js', 'Docker'],
      link: '/clickrunclaw',
      img: '/projects/clickrunclaw.webp',
      liveUrl: 'https://clickrunclaw.com/',
    },
    {
      id: 'shopfast',
      label: 'Build example — no client results claimed',
      title: 'ShopFast Headless Storefront',
      category: '1-Click E-Commerce',
      metric: 'Headless storefront build',
      group: 'commerce',
      desc: 'Sub-second headless storefront with 1-click checkout (Stripe/bKash), server-side Meta CAPI, and automated courier tracking.',
      tech: ['Next.js 15', 'Stripe / bKash', 'Core Web Vitals work'],
      link: '/shopfast',
      liveUrl: 'https://cryptowebbuild.com/shopfast',
    },
    {
      id: 'vanguardsaas',
      label: 'Build example — no client results claimed',
      title: 'Vanguard Financial SaaS',
      category: 'Python / Django B2B',
      metric: 'Django analytics build',
      group: 'saas',
      desc: 'B2B analytics platform pattern engineered with Python, Django REST, PostgreSQL, and React. Build example; no client results claimed.',
      tech: ['Python / Django', 'PostgreSQL', 'React & D3.js'],
      link: '/vanguardsaas',
      img: '/projects/vanguardsaas.webp',
      liveUrl: 'https://cryptowebbuild.com/vanguardsaas',
    },
    {
      id: 'auracommerce',
      label: 'Sample storefront — no sales results claimed',
      title: 'Edel Bangladesh Luxury Storefront',
      category: '1-Click Luxury F-Commerce',
      metric: 'Live storefront build',
      group: 'commerce',
      desc: 'Pre-rendered Next.js storefront for Edel Bangladesh bridal churi & jewelry, featuring 1-click bKash/COD checkout and Steadfast courier sync.',
      tech: ['Next.js', '1-Click bKash/COD', 'Steadfast API', 'Meta CAPI'],
      link: '/auracommerce',
      liveUrl: 'https://cryptowebbuild.github.io/edel-bangladesh/',
    },
    {
      id: 'autogithub',
      label: 'Build example — no client results claimed',
      title: 'AutoGit Edge Deployer',
      category: 'DevOps SaaS',
      metric: 'Zero-CLI Browser CI/CD',
      group: 'saas',
      desc: 'Client-side DevOps engine deploying production repositories directly from the browser via GitHub REST API and Cloudflare Edge.',
      tech: ['React', 'GitHub REST API', 'Cloudflare Edge'],
      link: '/autogithub',
      liveUrl: 'https://cryptowebbuild.com/autogithub',
    },
    {
      id: 'tokenlaunch',
      label: 'Build example — no client results claimed',
      title: 'SolNova Presale Protocol',
      category: 'Web3 DeFi App',
      metric: 'Presale dashboard build',
      group: 'ai-web3',
      desc: 'Solana presale and staking dashboard pattern with RPC telemetry and Phantom/Solflare wallet sync. Build example; no volume or client results claimed.',
      tech: ['React', 'Solana Web3.js', 'RPC Telemetry'],
      link: '/tokenlaunch',
      liveUrl: 'https://cryptowebbuild.com/tokenlaunch',
    },
    {
      id: 'apexagency',
      label: 'Build example — no client results claimed',
      title: 'Apex Enterprise Funnel',
      category: 'B2B Technical SEO',
      metric: 'Corporate platform build',
      group: 'commerce',
      desc: 'B2B corporate platform with programmatic SEO architecture. Shown as a build example; outcomes vary by business.',
      tech: ['React', 'Schema.org JSON-LD', 'Conversion UX'],
      link: '/apexagency',
      img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      liveUrl: 'https://cryptowebbuild.com/apexagency',
    },
    {
      id: 'nexusweb3',
      label: 'Build example — no client results claimed',
      title: 'Nexus Staking Terminal',
      category: 'DeFi Analytics',
      metric: 'Multi-Chain EVM',
      group: 'ai-web3',
      desc: 'Institutional-grade DeFi staking and liquidity terminal with multi-wallet Web3 integration and live APY yield calculations.',
      tech: ['React', 'Ethers.js', 'Tailwind'],
      liveUrl: 'https://clickrunclaw.com',
      link: '/nexusweb3',
      img: '/projects/nexusweb3.webp',
    },
    {
      id: 'solananft',
      label: 'Build example — no client results claimed',
      title: 'SolMint Collectibles Hub',
      category: 'Solana Marketplace',
      metric: '<0.6s Asset Load',
      group: 'ai-web3',
      desc: 'High-speed Solana NFT marketplace featuring optimistic UI state updates, instant wallet signing, and edge image optimization.',
      tech: ['Next.js', 'Solana Web3', 'Edge CDN'],
      link: '/solananft',
      img: '/projects/solananft.webp',
      liveUrl: 'https://cryptowebbuild.com/solananft',
    },
    {
      id: 'newsphotocard',
      label: 'Build example — no client results claimed',
      title: 'News Photo Card Studio',
      category: 'Client-Side SaaS',
      metric: '100% Browser Canvas',
      group: 'saas',
      desc: 'Zero-server media card generator built with HTML5 Canvas API, enabling publishers to export crisp social cards in seconds.',
      tech: ['React', 'Canvas API', 'TypeScript'],
      link: '/newsphotocard',
      liveUrl: 'https://cryptowebbuild.com/newsphotocard',
      img: '/projects/project-newsphotocard.jpg',
    },
    {
      id: 'gigasolana',
      label: 'Build example — no client results claimed',
      title: '$GIGA Solana Ecosystem',
      category: 'Web3 Community Hub',
      metric: 'Interactive Moon Math',
      group: 'ai-web3',
      desc: 'High-conversion token portal featuring an interactive market-cap simulator and live DEX liquidity chart integration.',
      tech: ['React', 'Token Simulator', 'DEX API'],
      link: '/gigasolana',
      liveUrl: 'https://cryptowebbuild.com/gigasolana',
    },
    {
      id: 'memecoinsite',
      label: 'Build example — no client results claimed',
      title: 'BNB Quack Inu Portal',
      category: 'Gamified Web3 UI',
      metric: 'High-Retention UX',
      group: 'ai-web3',
      desc: 'Interactive BNB Chain token hub engineered with hardware-accelerated micro-interactions and instant contract verification.',
      tech: ['React', 'BNB Chain', 'Interactive UI'],
      link: '/memecoinsite',
      liveUrl: 'https://cryptowebbuild.com/memecoinsite',
    },
  ];

  const filteredProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.group === activeFilter);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projects, Samples and Own Products | CryptoWebBuild',
    url: 'https://cryptowebbuild.com/projects',
    description: 'Labelled projects: preview builds, sample storefront, own product and build examples. No client results claimed where labelled.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projects.map((t, o) => ({
        '@type': 'CreativeWork',
        position: o + 1,
        name: t.title,
        description: t.desc,
        url: `https://cryptowebbuild.com${t.link}`,
        image: t.img ? `https://cryptowebbuild.com${t.img}` : 'https://cryptowebbuild.com/hero-avatar.webp',
      })),
    },
  };

  return (
    <div className="container mx-auto px-6 min-h-screen">
      <SEO
        title="Projects, Samples & Own Products | CryptoWebBuild"
        description="Projects with honest labels: preview builds, a sample storefront, our own product, and build examples. No client results claimed where labelled."
        keywords={[
          'Full-Stack Portfolio',
          'E-commerce Case Studies',
          'Python Django SaaS Examples',
          'React Next.js Projects',
          'Web3 & AI Portfolio',
        ]}
        canonical="/projects"
        schema={schema}
      />

      <div className="text-center mb-14">
        <div className="inline-block px-4 py-1.5 mb-5 rounded-full bg-white dark:bg-white/5 border border-purple-500/30 text-purple-600 dark:text-purple-400 text-xs font-bold tracking-wider uppercase shadow-sm">
          Live previews, samples & own products — labelled
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-5">
          Projects, Samples &amp;{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-cyan-500 dark:from-purple-400 dark:to-cyan-400">
            Own Products
          </span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-8">
          Every item is labelled — preview build, sample, own product or build example — with no client results claimed where stated. Inspect previews and breakdowns across{' '}
          <Link to="/services" className="text-cyan-600 dark:text-cyan-400 hover:underline font-bold">
            1-Click E-Commerce
          </Link>
          ,{' '}
          <Link to="/services" className="text-purple-600 dark:text-purple-400 hover:underline font-bold">
            Python/Django SaaS
          </Link>
          , and Autonomous AI &amp; Web3 Systems.
        </p>

        {/* Clean Filter Tabs */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-[#0B1120] border border-gray-200 dark:border-white/10 shadow-sm">
          {[
            { id: 'all' as const, label: 'All Works' },
            { id: 'commerce' as const, label: 'E-Commerce & SEO' },
            { id: 'saas' as const, label: 'Python/Django & SaaS' },
            { id: 'ai-web3' as const, label: 'AI Agents & Web3' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeFilter === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((t) => (
          <article
            key={t.id}
            className="group flex flex-col rounded-3xl overflow-hidden glass-panel border border-gray-200 dark:border-white/10 hover:border-purple-500/40 transition-all duration-300 shadow-lg"
          >
            {/* Top Interactive Visual Preview */}
            <div className="relative h-60 w-full overflow-hidden bg-slate-900 border-b border-gray-200 dark:border-white/10">
              {t.id === 'autogithub' ? (
                <AutoGitMockup className="w-full h-full object-cover" />
              ) : t.id === 'tokenlaunch' ? (
                <SolNovaMockup className="w-full h-full object-cover" />
              ) : t.id === 'memecoinsite' ? (
                <QuackInuMockup className="w-full h-full object-cover" />
              ) : t.id === 'gigasolana' ? (
                <GigaChadMockup className="w-full h-full object-cover" />
              ) : t.id === 'shopfast' ? (
                <ShopFastMockup className="w-full h-full object-cover" />
              ) : t.id === 'auracommerce' ? (
                <EdelMockup className="w-full h-full object-cover" />
              ) : (
                <img
                  src={t.img || '/hero-avatar.webp'}
                  alt={`Preview of ${t.title}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-950/85 text-white border border-white/15">
                  {t.category}
                </span>
              </div>
              <div className="absolute top-3 right-3 pointer-events-none">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/95 text-white shadow-sm">
                  {t.metric}
                </span>
              </div>
            </div>

            {/* Bottom Structured Content */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {t.title}
                </h2>
                <p className="inline-block px-2.5 py-1 mb-3 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 text-[11px] font-bold">
                  {t.label}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                  {t.desc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {t.tech.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-2.5 py-1 rounded-lg"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                  <Link
                    to={t.link}
                    className="flex-1 inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors"
                  >
                    View build breakdown
                  </Link>
                  {t.liveUrl && (
                    <a
                      href={t.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 font-bold text-xs transition-colors"
                    >
                      Live Site <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 text-center">
        <div className="inline-block p-8 md:p-12 rounded-3xl glass-panel border border-gray-200 dark:border-white/10 shadow-xl max-w-2xl mx-auto">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Ready to engineer your platform?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8 font-medium">
            2 build slots open this month. 50% upfront / 50% upon live verification.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-10 py-4 text-base font-bold text-white neon-button rounded-xl shadow-lg"
          >
            Claim Your 48-Hour Prototype
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Projects;