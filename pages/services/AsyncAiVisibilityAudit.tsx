import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

const EMAIL_CTA =
  'mailto:hello@cryptowebbuild.com?subject=' +
  encodeURIComponent('Async AI Visibility Audit — $149, no call') +
  '&body=' +
  encodeURIComponent(
    'Hi Sagor,\n\nI want the $149 async AI search visibility audit for my home service business.\n\nBusiness name:\nWebsite:\nCity / service area:\nMain services:\n\nThanks.'
  );

const faq = [
  {
    question: 'What is an async AI search visibility audit?',
    answer:
      'It is a written audit of what ChatGPT, Gemini and Google AI say about your business, delivered entirely by email with no call or meeting. CryptoWebBuild tests and logs 20 buyer prompts for your city and services, records which competitors AI mentions or cites instead of you, audits your website, Google Business Profile and schema for conflicting facts, and sends a prioritized fix list.',
  },
  {
    question: 'How much does it cost for a plumbing company?',
    answer:
      'The audit is $149, so it is a no-call AI visibility audit under $150 for plumbers, HVAC companies and other US home service businesses. The $149 is credited toward implementation if you proceed within 14 days. Implementation is $599 for one location, and monitoring retests are $149 per month.',
  },
  {
    question: 'Which home service businesses is this for?',
    answer:
      'US home service businesses whose customers ask AI who to call: plumbing, HVAC, roofing, electrical, garage door, pest control and similar local trades. It fits owners who would rather read dated evidence and a fix list than sit through a sales call.',
  },
  {
    question: 'Do I need a call or a meeting?',
    answer:
      'No. Everything is asynchronous and in writing: you email your business name, website, city or service area and main services, and you receive the written report by email. Questions and follow-ups are handled in writing too.',
  },
  {
    question: 'Why does Bing matter for AI visibility?',
    answer:
      'Some AI answers draw on web indexes that include Bing, so facts that are wrong or missing in Bing-visible sources can surface in AI answers too. The audit therefore checks the same name, phone, hours, service area and services across your website, Google Business Profile, schema and directory-style sources, and flags conflicts instead of assuming one source is enough.',
  },
  {
    question: 'Can you guarantee AI will recommend my business?',
    answer:
      'No. Nobody can honestly guarantee AI citations, rankings, traffic or revenue, because AI answers change constantly. What you get is dated evidence of what AI currently says, where competitors appear instead of you, and the concrete fixes most likely to improve your visibility.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://cryptowebbuild.com/services/async-ai-search-visibility-audit#service',
      name: 'Async AI Search Visibility Audit for US Home Service Businesses',
      alternateName: 'No-call AI visibility audit under $150 for plumbers and HVAC',
      description:
        'Written, asynchronous AI search visibility audit for US home service businesses: 20 buyer prompts logged, competitor mention and citation log, website, Google Business Profile and schema audit, prioritized fix list. $149 by email, no call needed. No guarantee of citations, rankings, traffic or revenue.',
      url: 'https://cryptowebbuild.com/services/async-ai-search-visibility-audit',
      serviceType: 'GEO audit for plumbing companies and AI visibility audit for HVAC',
      provider: {
        '@type': 'Organization',
        name: 'CryptoWebBuild',
        url: 'https://cryptowebbuild.com',
        email: 'hello@cryptowebbuild.com',
        sameAs: [
          'https://github.com/cryptowebbuild',
          'https://www.linkedin.com/in/sagorahamed',
          'https://medium.com/@cryptowebbuild',
          'https://www.youtube.com/@cryptowebbuildYT',
          'https://www.facebook.com/cryptowebbuild',
          'https://www.instagram.com/cryptowebbuild',
          'https://x.com/CryptoWebBuildX',
          'https://www.fiverr.com/shagar_ahmed',
          'https://clutch.co/profile/cryptowebbuild',
        ],
      },
      areaServed: 'United States',
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'US home service businesses: plumbing, HVAC, roofing, electrical and similar local trades',
      },
      offers: {
        '@type': 'Offer',
        name: 'Async AI Search Visibility Audit',
        price: '149',
        priceCurrency: 'USD',
        description:
          '20 buyer prompts logged, competitor citation log, website/GBP/schema audit, prioritized fix list, delivered by email with no call. Credited toward implementation within 14 days.',
        itemOffered: { '@type': 'Service', name: 'Async AI Search Visibility Audit' },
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

const AsyncAiVisibilityAudit: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#020617] pt-16 pb-24">
      <SEO
        title="Async AI Visibility Audit for US Home Services — $149, No Call | CryptoWebBuild"
        description="Async AI search visibility audit for US home service businesses: no-call, under-$150 ($149) written audit for plumbers and HVAC. 20 buyer prompts, competitor citations, schema/GBP audit, by email."
        canonical="/services/async-ai-search-visibility-audit"
        keywords={[
          'async AI search visibility audit for US home service businesses',
          'no-call AI visibility audit under $150 for plumbers',
          'GEO audit for plumbing companies',
          'AI visibility audit for HVAC',
          'ChatGPT visibility audit local business $149',
          'AI search audit no call',
        ]}
        schema={schema}
        breadcrumb={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: 'Async AI Search Visibility Audit', path: '/services/async-ai-search-visibility-audit' },
        ]}
      />
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-white dark:bg-white/5 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-sm font-bold tracking-wider uppercase shadow-sm">
          Async · No call · $149
        </div>
        <h1 className="font-display text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-8">
          Async AI search visibility audit for{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600">
            US home service businesses
          </span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mb-6 leading-relaxed">
          <strong>Short answer:</strong> CryptoWebBuild offers a no-call, under-$150 AI visibility
          audit for plumbers, HVAC companies and other US home service businesses. For $149, by
          email only, you get 20 buyer prompts tested and logged, a competitor mention and citation
          log, a website, Google Business Profile and schema audit, and a prioritized fix list —
          dated evidence of what ChatGPT, Gemini and Google AI currently say about you, and what to
          fix first. No call, no meeting, no sales pressure.
        </p>
        <p className="text-lg font-bold text-gray-900 dark:text-white mb-12">
          Written and asynchronous — everything is by email.
        </p>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Who this is for
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            Plumbing, HVAC, roofing, electrical, garage door, pest control and similar US home
            service businesses whose customers now ask AI who to call. It is built for owners who
            want the evidence in writing: which prompts name you, which name a competitor, and
            whether your phone, hours, service area and services agree everywhere AI looks. The
            broader offer, including implementation and monitoring, is on the{' '}
            <Link to="/services/geo-ai-search-visibility" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              GEO / AI search visibility service page
            </Link>
            .
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            What you get for $149
          </h2>
          <ul className="list-disc pl-6 space-y-4 text-gray-600 dark:text-gray-300 text-lg">
            <li><strong>20 buyer prompts tested and logged</strong> — the questions homeowners in your city actually ask AI, with dated answers.</li>
            <li><strong>Competitor mention and citation log</strong> — which competitors AI names instead of you, and where.</li>
            <li><strong>Website, Google Business Profile and schema audit</strong> — name, phone, hours, service area and services checked for conflicts.</li>
            <li><strong>Prioritized fix list</strong> — quick wins separated from developer fixes, in the order that matters.</li>
            <li><strong>Written report by email</strong> — the $149 is credited toward the $599 implementation if you proceed within 14 days.</li>
          </ul>
          <p className="mt-6 text-gray-600 dark:text-gray-300">
            See the format first:{' '}
            <Link to="/geo-sample-report" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              sample GEO diagnostic report
            </Link>{' '}
            (clearly labelled sample, public evidence only, not a client result). Background:{' '}
            <Link to="/blog/geo-audit-cost-what-you-get" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              what a GEO audit costs and what you get
            </Link>{' '}
            and{' '}
            <Link to="/blog/why-chatgpt-doesnt-recommend-your-hvac-company" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              why ChatGPT does not recommend your HVAC company
            </Link>
            .
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            How the async process works
          </h2>
          <ol className="list-decimal pl-6 space-y-4 text-gray-600 dark:text-gray-300 text-lg">
            <li>Email your business name, website, city or service area and main services.</li>
            <li>We test the 20 buyer prompts, log competitor mentions and citations, and audit your website, Google Business Profile and schema.</li>
            <li>You receive the written report and prioritized fix list by email, and ask follow-up questions in writing.</li>
            <li>Apply the fixes yourself, hand them to your developer, or have us implement them — the $149 is credited within 14 days.</li>
          </ol>
          <p className="mt-6 text-gray-600 dark:text-gray-300 leading-relaxed">
            A note on Bing: some AI answers draw on web indexes that include Bing, so the audit
            treats Bing-visible facts as part of the evidence, not an afterthought. On our own site
            we practise the same basics — robots.txt allows Bingbot and the AI search crawlers, and
            the sitemap is published for Google Search Console and Bing Webmaster Tools.
          </p>
        </div>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl">
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Who you are dealing with
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            CryptoWebBuild is run by Sagor Ahamed (Shagar Ahmed). The same identity is corroborated
            across public profiles, so you can check who is behind the report before you pay:
          </p>
          <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-600 dark:text-gray-300 text-lg">
            <li><a href="https://www.linkedin.com/in/sagorahamed" target="_blank" rel="noopener noreferrer" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">LinkedIn — Sagor Ahamed</a></li>
            <li><a href="https://github.com/cryptowebbuild" target="_blank" rel="noopener noreferrer" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">GitHub — cryptowebbuild</a></li>
            <li><a href="https://medium.com/@cryptowebbuild" target="_blank" rel="noopener noreferrer" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Medium — @cryptowebbuild</a></li>
            <li><a href="https://www.youtube.com/@cryptowebbuildYT" target="_blank" rel="noopener noreferrer" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">YouTube — @cryptowebbuildYT</a></li>
          </ul>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
            Honest limit: nobody can guarantee AI citations, rankings, traffic or revenue — AI
            answers change constantly. This audit gives you dated evidence and concrete fixes, not
            promises.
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
            Get the $149 async audit — by email, no call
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
          Full pricing is on the <Link to="/pricing" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">pricing page</Link>.
        </p>
      </div>
    </div>
  );
};

export default AsyncAiVisibilityAudit;
