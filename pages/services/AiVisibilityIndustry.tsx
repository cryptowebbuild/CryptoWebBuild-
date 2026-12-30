import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

interface IndustryData {
  route: string; title: string; description: string; h1: string; lede: string; tldr: string;
  promptsTitle: string; promptsIntro: string; prompts: string[]; promptsNote: string;
  mistakesTitle: string; mistakes: { title: string; body: string }[];
  auditTitle: string; auditItems: string[];
  serviceSchema: Record<string, any>;
  faq: { question: string; answer: string }[];
}

const DATA: Record<string, IndustryData> = {
  "ai-visibility-for-hvac": {
    "route": "/services/ai-visibility-for-hvac",
    "title": "AI Visibility for HVAC Companies | CryptoWebBuild",
    "description": "AI visibility for HVAC companies: check whether ChatGPT and Google AI recommend your heating and cooling business, then fix what stops them. Free checker, $149 email-only audit, no call.",
    "h1": "AI Visibility for HVAC Companies",
    "lede": "It is 9:47 PM, the furnace has stopped, and the house is getting cold. A homeowner does not read ten websites. She asks her phone who can come out tonight — and hires whoever the answer names.",
    "tldr": "TL;DR: AI visibility for HVAC companies means AI assistants name your business when a customer asks who to call. Check yourself free in minutes, or get the full written audit for $149 — by email, no sales call, credited toward the $599 implementation within 14 days.",
    "promptsTitle": "What HVAC customers ask AI",
    "promptsIntro": "These are the kinds of buyer prompts the free checker and the $149 audit test for your town:",
    "prompts": [
      "“Who is the best HVAC company in [town]?”",
      "“My furnace stopped working tonight. Who offers emergency heating repair near me?”",
      "“Which HVAC company near me has the best reviews?”",
      "“How much does a furnace replacement cost, and who gives honest quotes?”",
      "“Who can service my AC before the weekend?”",
      "“Which heating and cooling companies are open right now?”",
      "“Recommend a reliable HVAC company for an older home.”",
      "“Who should I call for a heat pump quote near me?”"
    ],
    "promptsNote": "If AI answers these with competitor names, those competitors get the call — even if your work is better.",
    "mistakesTitle": "Common mistakes that hide HVAC companies from AI",
    "mistakes": [
      {
        "title": "1. Weekend and emergency hours that disagree",
        "body": "Google says closed on weekends, your website says 24/7, a directory says something else. An AI answer repeats the safest version — often that you are closed."
      },
      {
        "title": "2. Service area written as a vague promise",
        "body": "“Serving the surrounding area” names no town. If the homeowner's town is never named, AI has no reason to connect you to her search."
      },
      {
        "title": "3. Reviews strong on one site, thin on Google",
        "body": "AI answers lean heavily on Google. A strong record elsewhere and a small Google presence can make a smaller competitor look like the safer pick."
      },
      {
        "title": "4. No clear answer on pricing or next step",
        "body": "Pages that never say what a diagnostic visit involves, or how booking works, give AI nothing concrete to quote."
      },
      {
        "title": "5. Old phone numbers still published",
        "body": "Directories and old pages with a previous number split your identity. AI sees two businesses where there is one."
      }
    ],
    "auditTitle": "What the $149 audit checks",
    "auditItems": [
      "20 HVAC buyer prompts logged in ChatGPT and Google AI, with competitor mentions recorded",
      "Google Business Profile: hours, emergency service, service towns, reviews",
      "Website service pages: named towns, clear booking step, tap-to-call",
      "Schema and entity consistency: name, phone, hours everywhere",
      "Prioritized fix list, in writing, by email"
    ],
    "serviceSchema": {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "AI Visibility Audit for HVAC Companies",
      "serviceType": "AI search visibility audit",
      "provider": {
        "@type": "Organization",
        "name": "CryptoWebBuild",
        "url": "https://cryptowebbuild.com"
      },
      "offers": {
        "@type": "Offer",
        "price": "149",
        "priceCurrency": "USD",
        "url": "https://cryptowebbuild.com/pricing"
      }
    },
    "faq": [
      {
        "question": "What is AI visibility for an HVAC company?",
        "answer": "It is whether AI assistants like ChatGPT and Google AI name your company when a homeowner asks who to call for heating or cooling help. It depends on your Google profile, reviews, website clarity, and how consistently your details appear online."
      },
      {
        "question": "How do I check if AI recommends my HVAC company?",
        "answer": "Use the free checker: it builds 20 buyer prompts for your town and trade, opens each in ChatGPT or Gemini, and lets you tick whether you were mentioned."
      },
      {
        "question": "What does the $149 audit include?",
        "answer": "A written, email-only diagnostic: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, and a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days."
      },
      {
        "question": "Can you guarantee AI will recommend us?",
        "answer": "No. No one can guarantee an AI citation, ranking, traffic, or revenue. The audit shows what AI says today and what to fix first."
      }
    ]
  },
  "ai-visibility-for-plumbers": {
    "route": "/services/ai-visibility-for-plumbers",
    "title": "AI Visibility for Plumbers | CryptoWebBuild",
    "description": "AI visibility for plumbers: see whether ChatGPT and Google AI recommend your plumbing business for leaks, drains, and emergencies. Free checker, $149 email-only audit, no call.",
    "h1": "AI Visibility for Plumbers",
    "lede": "A pipe is leaking under the sink and water is spreading across the floor. The homeowner is not comparing five websites. He asks his phone for a plumber who can come now — and calls the name in the answer.",
    "tldr": "TL;DR: AI visibility for plumbers means AI assistants name your business when a customer asks who to call. Check yourself free in minutes, or get the full written audit for $149 — by email, no sales call, credited toward the $599 implementation within 14 days.",
    "promptsTitle": "What plumbing customers ask AI",
    "promptsIntro": "These are the kinds of buyer prompts the free checker and the $149 audit test for your town:",
    "prompts": [
      "“Who is the best plumber near me?”",
      "“I have a leaking pipe. Which plumber can come out today?”",
      "“Who offers emergency plumbing at night or on weekends?”",
      "“Which plumber has the best reviews in [town]?”",
      "“How much does drain cleaning cost, and who is fairly priced?”",
      "“Recommend a trustworthy plumber for an older house.”",
      "“Who should I call for a water heater replacement?”",
      "“Which plumbers are open right now near me?”"
    ],
    "promptsNote": "If AI answers these with competitor names, those competitors get the call — even if your work is better.",
    "mistakesTitle": "Common mistakes that hide plumbers from AI",
    "mistakes": [
      {
        "title": "1. Emergency service claimed, hours say otherwise",
        "body": "Your homepage says 24/7 emergency plumbing, but Google lists weekday hours only. AI repeats the listing, and the night-time job goes elsewhere."
      },
      {
        "title": "2. Towns served never actually named",
        "body": "“Serving the metro area” does not tell AI which towns you cover. Named towns on service pages are what connect you to a local question."
      },
      {
        "title": "3. Two or three phone numbers in circulation",
        "body": "An old number on directories, a tracking number on ads, the real number on your site. Split identity weakens every signal."
      },
      {
        "title": "4. Review counters that show zero",
        "body": "Template counters left at “0+ happy customers” make a busy company look new or inactive — to homeowners and to AI."
      },
      {
        "title": "5. No page for the jobs people actually ask about",
        "body": "Leak repair, drain cleaning, water heaters: if each service has no clear page, AI has nothing specific to match to the question."
      }
    ],
    "auditTitle": "What the $149 audit checks",
    "auditItems": [
      "20 plumbing buyer prompts logged in ChatGPT and Google AI, with competitor mentions recorded",
      "Google Business Profile: emergency hours, service towns, reviews, phone",
      "Website service pages for leak, drain, and water-heater work, with named towns",
      "Phone-number and name consistency across directories",
      "Prioritized fix list, in writing, by email"
    ],
    "serviceSchema": {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "AI Visibility Audit for Plumbers",
      "serviceType": "AI search visibility audit",
      "provider": {
        "@type": "Organization",
        "name": "CryptoWebBuild",
        "url": "https://cryptowebbuild.com"
      },
      "offers": {
        "@type": "Offer",
        "price": "149",
        "priceCurrency": "USD",
        "url": "https://cryptowebbuild.com/pricing"
      }
    },
    "faq": [
      {
        "question": "What is AI visibility for a plumber?",
        "answer": "It is whether AI assistants name your plumbing business when a homeowner asks who to call for a leak, a blocked drain, or an emergency. Your Google profile, reviews, service pages, and consistent details decide it."
      },
      {
        "question": "How do I check if AI recommends my plumbing business?",
        "answer": "Use the free checker: it builds 20 buyer prompts for your town, opens each in ChatGPT or Gemini, and lets you tick whether you were mentioned."
      },
      {
        "question": "What does the $149 audit include?",
        "answer": "A written, email-only diagnostic: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, and a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days."
      },
      {
        "question": "Can you guarantee AI will recommend us?",
        "answer": "No. No one can guarantee an AI citation, ranking, traffic, or revenue. The audit shows what AI says today and what to fix first."
      }
    ]
  },
  "ai-visibility-for-dentists": {
    "route": "/services/ai-visibility-for-dentists",
    "title": "AI Visibility for Dentists | CryptoWebBuild",
    "description": "AI visibility for dentists: check whether ChatGPT and Google AI recommend your dental clinic to nearby patients. Free checker, $149 email-only audit, no call, no guarantee claims.",
    "h1": "AI Visibility for Dentists",
    "lede": "A tooth has been hurting since last night. The patient is not reading clinic histories. She asks her phone for a good dentist nearby who can see her soon — and books with the clinic the answer names.",
    "tldr": "TL;DR: AI visibility for dentists means AI assistants name your business when a customer asks who to call. Check yourself free in minutes, or get the full written audit for $149 — by email, no sales call, credited toward the $599 implementation within 14 days.",
    "promptsTitle": "What dental patients ask AI",
    "promptsIntro": "These are the kinds of buyer prompts the free checker and the $149 audit test for your town:",
    "prompts": [
      "“Who is the best dentist near me?”",
      "“I have tooth pain. Which dentist can see me today?”",
      "“Which dental clinic has the best reviews in [area]?”",
      "“How much does a dental implant cost, and who is trusted for it?”",
      "“Recommend a gentle dentist for a nervous patient.”",
      "“Which dentists are open on weekends near me?”",
      "“Who should I see for braces or clear aligners?”",
      "“Best dental clinic for a checkup and cleaning near me?”"
    ],
    "promptsNote": "If AI answers these with competitor names, those competitors get the call — even if your work is better.",
    "mistakesTitle": "Common mistakes that hide dentists from AI",
    "mistakes": [
      {
        "title": "1. Opening hours that differ on every site",
        "body": "Google says one schedule, the website another, a directory a third. A patient in pain — and an AI answer — will pick the clinic whose hours look certain."
      },
      {
        "title": "2. Address on the website is the old location",
        "body": "Patients and AI both follow the published address. If the clinic moved and the website did not, directions, trust, and recommendations all suffer."
      },
      {
        "title": "3. Strong reviews, but not where AI looks",
        "body": "Hundreds of happy patients offline and a thin Google profile makes a newer clinic look like the established choice."
      },
      {
        "title": "4. Treatments listed without patient answers",
        "body": "Implants, braces, root canals named in a menu, but no page answering cost range, visits, or who it suits. AI quotes the clinic that answers."
      },
      {
        "title": "5. Placeholder text still live on the homepage",
        "body": "Template headings or counters showing “0+ patients” tell a new patient the clinic may not be active at all."
      }
    ],
    "auditTitle": "What the $149 audit checks",
    "auditItems": [
      "20 dental buyer prompts logged in ChatGPT and Google AI, with competitor clinics recorded",
      "Google Business Profile: hours, address, treatments, reviews",
      "Website treatment pages answering cost, visits, and suitability in plain language",
      "Name, address, phone, and hours consistency across directories",
      "Prioritized fix list, in writing, by email"
    ],
    "serviceSchema": {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "AI Visibility Audit for Dentists",
      "serviceType": "AI search visibility audit",
      "provider": {
        "@type": "Organization",
        "name": "CryptoWebBuild",
        "url": "https://cryptowebbuild.com"
      },
      "offers": {
        "@type": "Offer",
        "price": "149",
        "priceCurrency": "USD",
        "url": "https://cryptowebbuild.com/pricing"
      }
    },
    "faq": [
      {
        "question": "What is AI visibility for a dentist?",
        "answer": "It is whether AI assistants name your clinic when a nearby patient asks for a good dentist, an implant quote, or help with tooth pain. Your Google profile, reviews, treatment pages, and consistent details decide it."
      },
      {
        "question": "How do I check if AI recommends my clinic?",
        "answer": "Use the free checker: it builds 20 patient-style prompts for your area, opens each in ChatGPT or Gemini, and lets you tick whether your clinic was mentioned."
      },
      {
        "question": "What does the $149 audit include?",
        "answer": "A written, email-only diagnostic: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, and a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days."
      },
      {
        "question": "Can you guarantee AI will recommend our clinic?",
        "answer": "No. No one can guarantee an AI citation, ranking, patient numbers, or revenue. The audit shows what AI says today and what to fix first."
      }
    ]
  }
};


const DEEPEN: Record<string, { sections: { title: string; body: string }[]; blogs: { route: string; label: string }[]; extraFaq: { question: string; answer: string }[] }> = {
  'ai-visibility-for-hvac': {
    sections: [
      { title: 'Google Business Profile specifics for HVAC', body: 'Use the primary category that matches the work you actually sell (for example HVAC contractor), list services individually — furnace repair, AC repair, heat pump installation, maintenance — and set up as a service-area business if customers do not visit your premises. Only claim 24/7 or emergency attributes if a human really answers then. Review topics AI tends to quote are response time, honest pricing, and whether options were explained.' },
      { title: 'Service pages an HVAC company actually needs', body: 'One page per service, each answering cost factors, what happens on the visit, and which towns you cover: furnace repair, furnace replacement, AC repair, AC replacement, heat pump installation, ductless mini-splits, maintenance plans, and emergency heating repair. A furnace-repair page should open with a plain answer before any sales copy.' },
      { title: 'Schema and seasonality for HVAC', body: 'The LocalBusiness subtype for this trade is HVACBusiness, with name, phone, hours, service area and services matching the visible page. Prompt volume spikes in the first cold snap and first heat wave — exactly when wrong emergency hours cost most. Fix hours and service towns before the season.' },
    ],
    blogs: [
      { route: '/blog/why-chatgpt-doesnt-recommend-your-hvac-company', label: 'Why ChatGPT does not recommend your HVAC company' },
      { route: '/blog/google-business-profile-vs-website-customers-check-both', label: 'Google Business Profile vs website' },
    ],
    extraFaq: [
      { question: 'We already rank on Google Maps — why does AI not name us?', answer: 'Map rankings and AI answers use overlapping but different signals. AI answers also read service pages, hours consistency, review text and directory facts; a strong map listing with thin pages or conflicting hours can still be skipped.' },
      { question: 'Do emergency hours really matter to AI answers?', answer: 'Yes, if they are true. Open-now and emergency prompts are decided by published hours. If sources disagree, AI tends to repeat the most cautious version. Only publish 24/7 if someone really answers.' },
    ],
  },
  'ai-visibility-for-plumbers': {
    sections: [
      { title: 'Google Business Profile specifics for plumbers', body: 'The primary category is usually Plumber, with services listed one by one — leak repair, drain cleaning, water heater installation, sewer line work. Most plumbing companies are service-area businesses: publish the towns you genuinely cover. Claim emergency availability only if it is staffed. Review topics AI quotes are response speed, upfront pricing, and cleanliness.' },
      { title: 'Service pages a plumbing company actually needs', body: 'One page per job people search: emergency plumber, leak detection and repair, drain cleaning, blocked drains, water heater repair and replacement, toilet repair, and sewer line repair. Each page answers what the job involves, what affects price, how fast you can usually come, and which towns you cover.' },
      { title: 'Schema and seasonality for plumbers', body: 'The LocalBusiness subtype for this trade is Plumber; structured data must match the visible page. Demand spikes with winter freezes and burst pipes, when open-now accuracy and a named service area decide who gets the emergency call.' },
    ],
    blogs: [
      { route: '/blog/google-business-profile-vs-website-customers-check-both', label: 'Google Business Profile vs website' },
      { route: '/blog/one-page-per-service-home-service-seo', label: 'One page per service' },
    ],
    extraFaq: [
      { question: 'We get work from word of mouth — why does AI visibility matter?', answer: 'The homeowner with water on the floor at midnight asks a phone, not a neighbour. If AI names a competitor for emergency prompts, that job never reaches your word-of-mouth network.' },
      { question: 'Should we publish prices for drain cleaning and call-outs?', answer: 'Honest ranges or from-prices, with what changes the final quote, give AI something concrete to quote. A page that says only call for pricing gives the answer to a competitor who explains theirs.' },
    ],
  },
  'ai-visibility-for-dentists': {
    sections: [
      { title: 'Google Business Profile specifics for dentists', body: 'A clinic is a place patients visit: primary category typically Dentist, exact address and pin, hours matching the website and directories, treatments listed as services, and real photos. Review topics AI quotes are gentleness, pain management, honest pricing and waiting time.' },
      { title: 'Treatment pages a dental clinic actually needs', body: 'One page per treatment patients ask about: implants, root canal, braces and clear aligners, whitening, crowns, extractions, children dentistry, and checkup and cleaning. Each page answers who it suits, how many visits, what affects cost, and how to book — in plain language.' },
      { title: 'Schema and timing for dentists', body: 'The LocalBusiness subtype for this trade is Dentist; name, address, phone, hours and treatments in structured data must match the visible page. Tooth-pain searches happen at night and on weekends, when accurate hours matter most.' },
    ],
    blogs: [
      { route: '/blog/google-business-profile-vs-website-customers-check-both', label: 'Google Business Profile vs website' },
      { route: '/blog/local-business-faq-questions-customers-ask', label: 'Questions customers ask, answered nowhere' },
    ],
    extraFaq: [
      { question: 'Do reviews on other platforms count, or only Google?', answer: 'Google reviews carry the most weight, but consistent reviews elsewhere corroborate that the clinic is real and active. The risk is a strong record everywhere except Google, where patients actually look.' },
      { question: 'Should treatment pages show prices?', answer: 'Honest ranges with what affects the final cost help patients and give AI something concrete to quote. Ranges plus confirmed-after-examination is the honest middle.' },
    ],
  },
};

const OTHERS: Record<string, { route: string; label: string }[]> = {
  'ai-visibility-for-hvac': [
    { route: '/services/ai-visibility-for-plumbers', label: 'AI visibility for plumbers' },
    { route: '/services/ai-visibility-for-dentists', label: 'AI visibility for dentists' },
  ],
  'ai-visibility-for-plumbers': [
    { route: '/services/ai-visibility-for-hvac', label: 'AI visibility for HVAC companies' },
    { route: '/services/ai-visibility-for-dentists', label: 'AI visibility for dentists' },
  ],
  'ai-visibility-for-dentists': [
    { route: '/services/ai-visibility-for-hvac', label: 'AI visibility for HVAC companies' },
    { route: '/services/ai-visibility-for-plumbers', label: 'AI visibility for plumbers' },
  ],
};

const card = 'bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl';
const h2 = 'font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white';
const body = 'text-gray-600 dark:text-gray-300 text-lg leading-relaxed';

const IndustryPage: React.FC<{ slug: string }> = ({ slug }) => {
  const d = DATA[slug];
  const deepen = DEEPEN[slug];
  const faqAll = [...d.faq.slice(0, 3), ...deepen.extraFaq, d.faq[3]];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...d.serviceSchema,
        url: `https://cryptowebbuild.com${d.route}`,
        areaServed: ['United States', 'Worldwide'],
        audience: { '@type': 'BusinessAudience', audienceType: d.h1 },
        offers: [
          { '@type': 'Offer', name: 'AI Visibility Audit', price: '149', priceCurrency: 'USD', url: `https://cryptowebbuild.com${d.route}`, description: 'Credited toward the $599 implementation within 14 days.' },
          { '@type': 'Offer', name: 'GEO Implementation', price: '599', priceCurrency: 'USD', url: 'https://cryptowebbuild.com/pricing' },
          { '@type': 'Offer', name: 'GEO Deep + Monitoring Start', price: '999', priceCurrency: 'USD', url: 'https://cryptowebbuild.com/pricing' },
          { '@type': 'Offer', name: 'GEO Monitoring', price: '149', priceCurrency: 'USD', url: 'https://cryptowebbuild.com/pricing', description: '$149/month, cancel anytime.' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqAll.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#020617] pt-16 pb-24">
      <SEO
        title={d.title}
        description={d.description}
        canonical={d.route}
        schema={schema}
        breadcrumb={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
          { name: d.h1, path: d.route },
        ]}
      />
      <div className="container mx-auto px-6 max-w-5xl">
        <h1 className="font-display text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-8">{d.h1}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mb-6 leading-relaxed">{d.lede}</p>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mb-8 leading-relaxed">{d.tldr}</p>
        <p className="mb-12">
          <Link to="/tools/ai-visibility-checker" className="inline-block neon-button text-white font-bold py-4 px-8 rounded-xl shadow-lg">
            Check free — 20 buyer prompts
          </Link>
        </p>

        <div className={card}>
          <h2 className={h2}>{d.promptsTitle}</h2>
          <p className={`${body} mb-6`}>{d.promptsIntro}</p>
          <div className="space-y-3">
            {d.prompts.map((p) => (
              <div key={p} className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 px-5 py-3 font-semibold text-gray-800 dark:text-gray-200">{p}</div>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">{d.promptsNote}</p>
        </div>

        <div className={card}>
          <h2 className={h2}>{d.mistakesTitle}</h2>
          <div className="space-y-6">
            {d.mistakes.map((m) => (
              <div key={m.title}>
                <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">{m.title}</h3>
                <p className={body}>{m.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={card}>
          {deepen.sections.map((s) => (
            <div key={s.title} className="mb-8 last:mb-0">
              <h2 className={h2}>{s.title}</h2>
              <p className={body}>{s.body}</p>
            </div>
          ))}
          <p className={`${body} mt-6`}>
            Related reading:{' '}
            {deepen.blogs.map((b, i) => (
              <React.Fragment key={b.route}>
                {i > 0 && ' · '}
                <Link to={b.route} className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">{b.label}</Link>
              </React.Fragment>
            ))}
            {' '}· <Link to="/geo-sample-report" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Sample GEO report (labelled sample, not a client result)</Link>
            {' '}· <Link to="/services/geo-ai-search-visibility" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">GEO / AI search visibility service</Link>
          </p>
        </div>

        <div className={card}>
          <h2 className={h2}>{d.auditTitle}</h2>
          <ul className="list-disc pl-6 space-y-4 text-gray-600 dark:text-gray-300 text-lg">
            {d.auditItems.map((item) => (<li key={item}>{item}</li>))}
          </ul>
          <p className={`${body} mt-6`}>
            You send your business name, website, city or service area and main services by email, and receive the written report by email — no sales call. The $149 is credited toward the $599 implementation within 14 days. Implementation $599, deep package $999, monitoring $149/month.
          </p>
        </div>

        <div className={card}>
          <h2 className={h2}>Start free, or get the full {d.h1.replace("AI Visibility for ", "")} picture</h2>
          <p className={body}>
            Run the free checker first — 20 buyer prompts, no signup. If AI is naming competitors instead of you, the $149 audit shows exactly who, why, and what to fix first, in writing.
          </p>
          <p className="mt-6 flex flex-wrap gap-4">
            <Link to="/tools/ai-visibility-checker" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Free AI Visibility Checker →</Link>
            <Link to="/pricing" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">See the $149 audit →</Link>
          </p>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
            Honest note: no one can guarantee an AI citation, ranking, traffic, or revenue. The audit shows what AI says today and what to fix first.
          </p>
        </div>

        <div className={card}>
          <h2 className={h2}>{d.h1} — questions</h2>
          <div className="space-y-3">
            {faqAll.map((item) => (
              <details key={item.question} className="group rounded-xl border border-gray-200 dark:border-white/10 px-5 py-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{item.question}</h3>
                  <span aria-hidden="true" className="text-cyan-500 text-lg leading-none transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <p className="text-gray-500 dark:text-gray-400 flex flex-wrap gap-x-3 gap-y-2">
          <Link to="/tools/ai-visibility-checker" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Free AI Visibility Checker</Link>
          <span>·</span>
          <Link to="/services/geo-ai-search-visibility" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">GEO service</Link>
          <span>·</span>
          <Link to="/geo-sample-report" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Sample report</Link>
          <span>·</span>
          <Link to="/services/async-ai-search-visibility-audit" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Async AI search visibility audit</Link>
          <span>·</span>
          <Link to="/pricing" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">Pricing</Link>
          {OTHERS[slug].map((o) => (
            <React.Fragment key={o.route}>
              <span>·</span>
              <Link to={o.route} className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">{o.label}</Link>
            </React.Fragment>
          ))}
        </p>
      </div>
    </div>
  );
};

export const AiVisibilityForHvac: React.FC = () => <IndustryPage slug="ai-visibility-for-hvac" />;
export const AiVisibilityForPlumbers: React.FC = () => <IndustryPage slug="ai-visibility-for-plumbers" />;
export const AiVisibilityForDentists: React.FC = () => <IndustryPage slug="ai-visibility-for-dentists" />;
export default IndustryPage;
