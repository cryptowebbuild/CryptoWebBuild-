import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

const EMAIL_CTA =
  'mailto:hello@cryptowebbuild.com?subject=' +
  encodeURIComponent('GEO Diagnostic — $149') +
  '&body=' +
  encodeURIComponent(
    'Hi Sagor,\n\nI want the $149 GEO diagnostic for my business.\n\nBusiness name:\nWebsite:\nCity / service area:\nMain services:\n\nThanks.'
  );

const faq = [
  {
    question: 'Do I need a call to get started?',
    answer:
      'No call needed — everything is by email. You send your business name, website, city and main services; you receive the written diagnostic report by email. Questions and follow-ups are handled in writing too.',
  },
  {
    question: 'What exactly do I get for $149?',
    answer:
      'A written GEO diagnostic: 20 buyer prompts tested and logged, a competitor mention/citation log, a website, Google Business Profile and schema audit, and a prioritized fix list. The $149 is credited toward implementation if you proceed within 14 days.',
  },
  {
    question: 'Can you guarantee AI will recommend my business?',
    answer:
      'No. Nobody can honestly guarantee citations, rankings, traffic or revenue from AI answers — they change constantly. What the diagnostic gives you is dated evidence of what AI and local search currently say, where competitors appear instead of you, and the concrete fixes most likely to improve your visibility.',
  },
  {
    question: 'Who is this for?',
    answer:
      'Local service businesses — HVAC, plumbing, roofing, dental, legal and similar — whose customers ask ChatGPT, Gemini or Google AI who to call. If AI names your competitor or describes your hours, phone or service area wrongly, this diagnostic shows you exactly where.',
  },
  {
    question: 'Do you offer a GEO audit for plumbing companies?',
    answer:
      'Yes. The $149 GEO diagnostic is built for plumbing companies whose customers ask AI who to call: 20 buyer prompts (for example emergency and near-me plumbing questions for your city), a competitor mention and citation log, and a website, Google Business Profile and schema audit with a prioritized fix list. Everything is written and by email, with no call needed.',
  },
  {
    question: 'What does an AI visibility audit for HVAC check?',
    answer:
      'It checks what ChatGPT, Gemini and Google AI currently say about your HVAC company: whether you are named for buyer prompts in your service area, which competitors are cited instead, and whether your hours, phone, service area and services agree across your website, Google Business Profile and schema. You get dated evidence and a prioritized fix list, not a guarantee of citations or rankings.',
  },
  {
    question: 'What happens after the diagnostic?',
    answer:
      'You can apply the fix list yourself, hand it to your own developer, or have us implement it: $599 for one location (up to 10 priority pages), $999 for the deep package, and $149/month monitoring retests. The $149 diagnostic fee is credited toward implementation within 14 days.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://cryptowebbuild.com/services/geo-ai-search-visibility#service',
      name: 'GEO / AI Search Visibility Diagnostic for Local Service Businesses',
      description:
        'Written GEO diagnostic: 20 buyer prompts logged, competitor mention/citation log, website, Google Business Profile and schema audit, prioritized fixes. Delivered by email, no call needed. No guarantee of citations, rankings, traffic or revenue.',
      url: 'https://cryptowebbuild.com/services/geo-ai-search-visibility',
      provider: {
        '@type': 'Organization',
        name: 'CryptoWebBuild',
        url: 'https://cryptowebbuild.com',
        email: 'hello@cryptowebbuild.com',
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
      areaServed: 'Global',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'GEO / AI Search Visibility Packages',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'GEO Diagnostic',
            price: '149',
            priceCurrency: 'USD',
            description:
              '20 buyer prompts logged, competitor mention/citation log, website/GBP/schema audit, prioritized fix list. Credited toward implementation within 14 days.',
            itemOffered: { '@type': 'Service', name: 'GEO Diagnostic' },
          },
          {
            '@type': 'Offer',
            name: 'GEO Implementation',
            price: '599',
            priceCurrency: 'USD',
            description: 'One location, up to 10 priority pages: schema, answer-first FAQ/service-page fixes, entity/NAP consistency.',
            itemOffered: { '@type': 'Service', name: 'GEO Implementation' },
          },
          {
            '@type': 'Offer',
            name: 'GEO Deep + Monitoring Start',
            price: '999',
            priceCurrency: 'USD',
            description: 'Up to 40 prompts, deeper competitor set, up to 20 priority pages, first monthly monitoring retest included.',
            itemOffered: { '@type': 'Service', name: 'GEO Deep Package' },
          },
          {
            '@type': 'Offer',
            name: 'GEO Monitoring',
            price: '149',
            priceCurrency: 'USD',
            description: 'Monthly prompt retest, variance report and small fixes list. Cancel anytime.',
            itemOffered: { '@type': 'Service', name: 'GEO Monitoring (monthly)' },
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

const GeoAiSearchVisibility: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#020617] pt-16 pb-24">
      <SEO
        title="GEO Diagnostic for Local Businesses — $149 | CryptoWebBuild"
        description="General GEO diagnostic for local service businesses: $149 written AI search visibility audit, 20 buyer prompts, competitor citation log, schema/GBP audit. By email, no call. US home services: see the async audit page."
        canonical="/services/geo-ai-search-visibility"
        keywords={[
          'GEO audit for plumbing companies',
          'AI visibility audit for HVAC',
          'ChatGPT visibility audit local business $149',
          'AI search audit no call',
          'GEO audit',
          'AI search visibility',
          'ChatGPT local business recommendations',
          'generative engine optimization',
          'local SEO AI',
        ]}
        schema={schema}
      />
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white dark:bg-white/5 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-sm font-bold tracking-wider uppercase shadow-sm">
          GEO / AI Search Visibility
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-8">
          Why does AI recommend your competitor{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600">
            instead of you?
          </span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mb-6 leading-relaxed">
          Homeowners now ask ChatGPT, Gemini and Google AI who to call. If your business is missing,
          misdescribed, or never cited, you can lose the job before your website is even opened. The
          $149 GEO diagnostic shows you — in writing, with dated evidence — what AI currently says
          about you, where competitors appear instead, and exactly what to fix first.
        </p>
        <p className="text-lg font-bold text-gray-900 dark:text-white mb-6">
          No call needed — everything is by email.
        </p>
        <p className="text-gray-600 dark:text-gray-300 max-w-3xl mb-12 leading-relaxed">
          This is the general local-business page. If you run a US home service business
          (plumbing, HVAC, roofing, electrical), the primary page for you is the{' '}
          <Link to="/services/async-ai-search-visibility-audit" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
            async AI search visibility audit for US home service businesses
          </Link>
          . Not sure yet? Run the{' '}
          <Link to="/tools/ai-visibility-checker" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
            free AI Visibility Checker
          </Link>{' '}
          first — 20 buyer prompts, no signup.
        </p>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-cyan-500/30 dark:border-cyan-500/20 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            GEO audit for plumbing companies, AI visibility audit for HVAC
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-4">
            <strong>Short answer:</strong> CryptoWebBuild runs a $149 written GEO audit for plumbing
            companies and an AI visibility audit for HVAC and other US home service businesses,
            entirely by email with no call needed. You get 20 buyer prompts tested and logged, a
            competitor mention and citation log, a website, Google Business Profile and schema
            audit, and a prioritized fix list. The $149 is credited toward implementation if you
            proceed within 14 days.
          </p>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-4">
            For a plumbing company, the prompts mirror how homeowners actually ask AI for help in
            your city and service area, and the audit checks whether your emergency hours, phone
            number, service area and services are stated consistently everywhere AI looks. For an
            HVAC company, it checks the same facts plus seasonal services, and shows exactly which
            competitors AI names instead of you, with dated evidence.
          </p>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Prefer the async, under-$150 version built for home services? See the{' '}
            <Link to="/services/async-ai-search-visibility-audit" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              async AI search visibility audit for US home service businesses
            </Link>
            . Background reading:{' '}
            <Link to="/blog/why-chatgpt-doesnt-recommend-your-hvac-company" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              why ChatGPT does not recommend your HVAC company
            </Link>{' '}
            and{' '}
            <Link to="/blog/geo-audit-cost-what-you-get" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              what a GEO audit costs and what you get
            </Link>
            . Honest limit: no audit can guarantee AI citations, rankings, traffic or revenue.
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Who this is for
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            Local service businesses — HVAC, plumbing, roofing, dental, legal and similar trades —
            that depend on nearby customers finding and trusting them. Especially if your phone
            numbers, hours, addresses or business name differ across your website, Google Business
            Profile and directories: AI systems cite entities they can describe consistently, and
            conflicting facts reduce their confidence in naming you.
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            What you get
          </h2>
          <ul className="list-disc pl-6 space-y-4 text-gray-600 dark:text-gray-300 text-lg">
            <li><strong>20 buyer prompts tested and logged</strong> — the questions your customers actually ask AI, with dated answers.</li>
            <li><strong>Competitor mention/citation log</strong> — which competitors AI names instead of you, and where.</li>
            <li><strong>Website, Google Business Profile and schema audit</strong> — entity, NAP, hours and structured-data consistency.</li>
            <li><strong>Prioritized fix list</strong> — quick wins separated from developer fixes, in the order that matters.</li>
            <li><strong>Written report by email</strong> — no call, no meeting, no sales pressure.</li>
          </ul>
          <p className="mt-6 text-gray-600 dark:text-gray-300">
            See exactly what the report looks like:{' '}
            <Link to="/geo-sample-report" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              sample GEO diagnostic report
            </Link>{' '}
            (clearly labelled sample, public evidence only).
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            How it works — 3 steps, all by email
          </h2>
          <ol className="list-decimal pl-6 space-y-4 text-gray-600 dark:text-gray-300 text-lg">
            <li><strong>Email AUDIT</strong> with your business name, website, city or service area and main services.</li>
            <li><strong>We test and log</strong> 20 buyer prompts, record competitor mentions, and audit your website, Google Business Profile and schema.</li>
            <li><strong>You receive the written report</strong> with a prioritized fix list. Apply it yourself, hand it to your developer, or have us implement it — the $149 is credited within 14 days. Monitoring retests are $149/month, cancel anytime.</li>
          </ol>
          <p className="mt-6 text-gray-600 dark:text-gray-300">
            See the format before you pay:{' '}
            <Link to="/geo-sample-report" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              labelled sample GEO diagnostic report
            </Link>{' '}
            (sample, public evidence only, not a client result).
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Pricing — fixed, in writing
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name: 'GEO Diagnostic',
                price: '$149',
                note: 'Credited toward implementation within 14 days.',
                items: ['20 buyer prompts logged', 'Competitor citation log', 'Website / GBP / schema audit', 'Prioritized fix list'],
              },
              {
                name: 'GEO Implementation',
                price: '$599',
                note: 'One location, up to 10 priority pages.',
                items: ['Schema matching visible content', 'Answer-first FAQ & service pages', 'Entity / NAP consistency fixes', '30-day retest report'],
              },
              {
                name: 'GEO Deep + Monitoring Start',
                price: '$999',
                note: 'Up to 40 prompts, up to 20 priority pages.',
                items: ['Deeper competitor set', 'Multi-service structure', 'White-label-ready report', 'First monitoring retest included'],
              },
              {
                name: 'GEO Monitoring',
                price: '$149/month',
                note: 'Cancel anytime.',
                items: ['Monthly prompt retest', 'Variance report', 'Small fixes list'],
              },
            ].map((pkg) => (
              <div key={pkg.name} className="rounded-2xl border border-gray-200 dark:border-white/10 p-6">
                <div className="font-display text-xl font-bold text-gray-900 dark:text-white">{pkg.name}</div>
                <div className="font-display text-3xl font-black text-cyan-600 dark:text-cyan-400 my-2">{pkg.price}</div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{pkg.note}</p>
                <ul className="list-disc pl-5 space-y-1.5 text-gray-600 dark:text-gray-300">
                  {pkg.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
            Honest limit: nobody can guarantee AI citations, rankings, traffic or revenue — AI answers
            change constantly. This service gives you dated evidence and concrete fixes, not promises.
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Questions
          </h2>
          <div className="space-y-3">
            {faq.map((item) => (
              <details key={item.question} className="group rounded-xl border border-gray-200 dark:border-white/10 px-5 py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <span role="heading" aria-level={3} className="font-semibold text-gray-900 dark:text-white">
                    {item.question}
                  </span>
                  <span aria-hidden="true" className="text-cyan-500 text-lg leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href={EMAIL_CTA}
            className="inline-block neon-button text-white font-bold py-4 px-8 rounded-xl shadow-lg"
          >
            Get the $149 GEO Diagnostic — by email, no call
          </a>
          <Link
            to="/geo-sample-report"
            className="inline-block bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white font-bold py-4 px-8 rounded-xl hover:border-cyan-500/40 transition"
          >
            See the sample report
          </Link>
        </div>
        <p className="mt-6 text-gray-500 dark:text-gray-400">
          Prefer the contact form? <Link to="/contact" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Write to us here</Link> — or email{' '}
          <a href="mailto:hello@cryptowebbuild.com" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">hello@cryptowebbuild.com</a>.
        </p>
      </div>
    </div>
  );
};

export default GeoAiSearchVisibility;
