import React from 'react';
import { Link } from 'react-router-dom';
import BlogPostLayout from '../../components/blog/BlogPostLayout';
import KeyTakeaways from '../../components/blog/KeyTakeaways';
import ProTip from '../../components/blog/ProTip';
import BlogFAQ from '../../components/blog/BlogFAQ';

const linkClass = 'text-indigo-600 dark:text-indigo-400 font-semibold hover:underline';

const LocalBusinessSchemaMarkupGuide: React.FC = () => {
  const takeaways = [
    'LocalBusiness schema markup tells search engines and AI systems your name, phone, hours, service area and services in machine-readable form — removing ambiguity about who you are.',
    'The golden rule: schema must match what the page visibly says. Markup that contradicts your footer is worse than no markup at all.',
    'Use the most specific subtype available (HVACBusiness, Plumber, Electrician), JSON-LD format, and only properties you can keep accurate.',
    'Never add fake ratings, fake reviews or services you do not offer. Deceptive structured data is treated as spam and destroys entity trust.',
    'Validate with Google\'s Rich Results Test, then re-check whenever hours, phone or services change.',
  ];

  const faq = [
    {
      question: 'What is LocalBusiness schema markup?',
      answer:
        'It is structured data, usually JSON-LD, that describes your business — name, address or service area, phone, opening hours, services — in a format search engines and AI systems can read without guessing. It follows the schema.org vocabulary and Google\'s LocalBusiness documentation.',
    },
    {
      question: 'Does LocalBusiness schema improve rankings or AI citations?',
      answer:
        'It improves clarity, not guarantees. Accurate schema removes ambiguity about your details, which helps systems describe and cite you correctly. It does not by itself earn rankings, rich results or AI citations, and anyone promising that is overselling.',
    },
    {
      question: 'Which properties are required for LocalBusiness schema?',
      answer:
        'Google requires name and address for local business rich results, with telephone, openingHoursSpecification, geo, url and priceRange strongly recommended. Service-area businesses without a public address should still mark up areaServed and keep every property consistent with the visible page.',
    },
    {
      question: 'Can I add star ratings to my schema?',
      answer:
        'Only genuine ratings from real customers, marked up according to Google\'s review snippet policies — and self-serving reviews for your own business are not eligible for rich results. Invented aggregateRating values are deceptive markup and risk manual action.',
    },
    {
      question: 'How do I validate my schema markup?',
      answer:
        'Run the page through Google\'s Rich Results Test for eligibility and errors, and the Schema.org validator for vocabulary correctness. Then read the output as a stranger: if any value differs from what a visitor sees on the page, fix the mismatch.',
    },
  ];

  return (
    <BlogPostLayout
      title="LocalBusiness Schema Markup: Complete Guide for Services"
      description="LocalBusiness schema markup explained for service businesses: required properties, a valid JSON-LD example, common errors, and how to validate it correctly."
      publishedTime="2026-12-12T14:10:00.000Z"
      modifiedTime="2026-12-12T14:10:00.000Z"
      category="Guide"
      image="/blog/covers/localbusiness-schema-markup-guide.webp"
      keywords={[
        'LocalBusiness schema markup',
        'local business schema JSON-LD',
        'HVACBusiness schema',
        'schema markup for service businesses',
        'openingHoursSpecification example',
        'local SEO structured data',
      ]}
      canonical="/blog/localbusiness-schema-markup-guide"
      faq={faq}
    >
      <KeyTakeaways points={takeaways} />

      <p className="lead text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300 leading-relaxed">
        LocalBusiness schema markup is structured data that tells search engines and AI systems exactly who you
        are: your name, phone number, opening hours, service area and services, in machine-readable JSON-LD. Done
        accurately, it removes the ambiguity that makes those systems describe you wrongly — or skip you entirely.
      </p>

      <p>
        Your website already says these things in words. Schema says them in a format machines do not have to
        interpret. When a homeowner asks an assistant &ldquo;which HVAC companies near me are open Sunday,&rdquo;
        the system corroborates your footer, your Google Business Profile, directories — and your structured data.
        If those sources agree, you are easy to recommend. If your schema claims hours your footer contradicts,
        you have manufactured doubt. That is why schema sits at the center of every{' '}
        <Link to="/blog/geo-audit-cost-what-you-get" className={linkClass}>
          GEO audit
        </Link>{' '}
        we run, and why{' '}
        <Link to="/blog/google-ai-overviews-local-businesses" className={linkClass}>
          Google AI Overviews favor businesses they can verify
        </Link>
        .
      </p>

      <h2>What is LocalBusiness schema, exactly?</h2>

      <p>
        It is a type in the{' '}
        <a
          href="https://schema.org/LocalBusiness"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          schema.org vocabulary
        </a>
        , with more specific subtypes for trades — HVACBusiness, Plumber, Electrician, RoofingContractor and
        others. Google documents its supported properties in the{' '}
        <a
          href="https://developers.google.com/search/docs/appearance/structured-data/local-business"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          LocalBusiness structured data guide
        </a>
        . The recommended format is JSON-LD: a script block in the page head or body that machines read and humans
        never see. Always pick the most specific subtype that truthfully describes you; specificity is information.
      </p>

      <h2>Which properties should you include?</h2>

      <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
        <table className="w-full min-w-[520px] sm:min-w-0 text-sm border-collapse">
          <caption className="sm:hidden px-4 pt-3 pb-1 text-left text-[11px] font-medium text-gray-500 dark:text-gray-400">
            Swipe sideways to see every column.
          </caption>
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04]">
              <th className="text-left py-3 px-4 font-bold text-gray-900 dark:text-white align-bottom">Property</th>
              <th className="text-left py-3 px-4 font-bold text-gray-900 dark:text-white align-bottom">Priority</th>
              <th className="text-left py-3 px-4 font-bold text-gray-900 dark:text-white align-bottom">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/10">
            <tr>
              <td className="py-3 px-4 align-top">name</td>
              <td className="py-3 px-4 align-top">Required</td>
              <td className="py-3 px-4 align-top">Exactly as on your profile and signage. No keyword stuffing.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">address</td>
              <td className="py-3 px-4 align-top">Required for rich results</td>
              <td className="py-3 px-4 align-top">
                PostalAddress with street, city, region, postal code, country. Service-area businesses: see below.
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">telephone</td>
              <td className="py-3 px-4 align-top">Strongly recommended</td>
              <td className="py-3 px-4 align-top">
                The same primary number shown on the page — not a tracking number that appears nowhere visible.
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">openingHoursSpecification</td>
              <td className="py-3 px-4 align-top">Strongly recommended</td>
              <td className="py-3 px-4 align-top">
                Day-by-day hours matching your profile. If you are not truly 24/7, do not mark up 24/7.
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">geo</td>
              <td className="py-3 px-4 align-top">Recommended</td>
              <td className="py-3 px-4 align-top">Latitude/longitude of your location, at least five decimal places.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">areaServed</td>
              <td className="py-3 px-4 align-top">Recommended</td>
              <td className="py-3 px-4 align-top">Cities/suburbs you actually serve — not every city you wish you served.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">url, image, priceRange, sameAs</td>
              <td className="py-3 px-4 align-top">Recommended</td>
              <td className="py-3 px-4 align-top">
                Homepage, a real photo/logo, honest price band, and links to your genuine profiles.
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">aggregateRating</td>
              <td className="py-3 px-4 align-top">Only if genuine</td>
              <td className="py-3 px-4 align-top">
                Real customer ratings only, per Google policy. Never invented. See errors below.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>What does valid LocalBusiness JSON-LD look like?</h2>

      <p>
        A complete, honest example for a fictional HVAC company. Every value here would also be visible on the
        page — that match is the whole point:
      </p>

      <div className="my-8 rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-900">
        <div className="px-4 py-3 border-b border-white/10">
          <span className="text-teal-300 font-mono text-xs font-bold tracking-widest">
            LOCALBUSINESS JSON-LD — EXAMPLE
          </span>
        </div>
        <pre className="p-4 text-xs font-mono text-gray-200 overflow-x-auto custom-scrollbar">
{`<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "name": "Example Heating and Air",
  "url": "https://example-hvac.com/",
  "telephone": "+1-214-555-0100",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "1200 Commerce St",
    "addressLocality": "Dallas",
    "addressRegion": "TX",
    "postalCode": "75202",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 32.77670,
    "longitude": -96.79700
  },
  "areaServed": ["Dallas", "Richardson", "Plano"],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday",
                    "Thursday", "Friday", "Saturday"],
      "opens": "07:00",
      "closes": "19:00"
    }
  ],
  "sameAs": [
    "https://www.facebook.com/examplehvac"
  ]
}
</script>`}
        </pre>
      </div>

      <p>
        Note what is absent: no Sunday hours, because this fictional company is closed Sunday — and its banner,
        footer and profile would say the same. In our{' '}
        <Link to="/blog/why-chatgpt-doesnt-recommend-your-hvac-company" className={linkClass}>
          HVAC visibility breakdown
        </Link>
        , contradictory hours were the single most common reason companies got skipped. Schema either reinforces
        the truth everywhere or it becomes one more conflicting source.
      </p>

      <h2>What if you are a service-area business with no public address?</h2>

      <p>
        Many trades work from a home base or depot and serve customers at their locations. Google&apos;s guidance
        still wants an address for local rich results, but publishing a home address you do not want public is a
        real-world problem, not a markup puzzle. The honest approach:
      </p>

      <ul>
        <li>
          <strong>Do not invent an address.</strong> A fake storefront address in schema — or on your profile — is
          deceptive and can get the profile suspended. This is the one shortcut that reliably backfires.
        </li>
        <li>
          <strong>Mark up what is true:</strong> name, telephone, url, openingHoursSpecification, priceRange,
          sameAs, and a precise areaServed list of the cities and suburbs you genuinely cover.
        </li>
        <li>
          <strong>Keep the profile consistent:</strong> set your Google Business Profile as a service-area business
          with the same areas, and make your website say the same thing in visible text.
        </li>
        <li>
          <strong>Accept the trade-off:</strong> without a public address you may miss some rich-result eligibility,
          but your entity clarity — the thing AI systems use to describe and recommend you — remains intact.
        </li>
      </ul>

      <p>
        The same honesty rule covers subtypes. Use HVACBusiness if you do HVAC, Plumber if you plumb,
        RoofingContractor if you roof. A general contractor doing several trades should pick the closest truthful
        type and describe the rest through Service schema on the relevant pages, rather than claiming a subtype
        for work they do not perform. Specificity earns trust only when it is accurate; the moment markup overstates
        reality, every other true statement in it gets discounted too.
      </p>

      <h2>How do Service and FAQ schema fit in?</h2>

      <p>
        LocalBusiness markup describes who you are. Two companions describe what you do and answer what buyers ask:
      </p>

      <ul>
        <li>
          <strong>Service schema</strong> on each service page — serviceType, provider (your business), areaServed,
          and offers only where pricing is genuinely published. One service per page, matching the visible content.
        </li>
        <li>
          <strong>FAQPage schema</strong> where real questions and answers are visible on the page. The marked-up
          answer must be the answer a visitor reads, word for word in substance. FAQ markup for questions that do
          not appear on the page is deceptive and gets ignored or penalized.
        </li>
      </ul>

      <p>
        Together they give AI systems a clean entity graph: this business, in this area, offering these services,
        answering these questions. That clarity is what our{' '}
        <Link to="/blog/ai-search-citations-geo-playbook" className={linkClass}>
          citations playbook
        </Link>{' '}
        calls being quotable.
      </p>

      <ProTip
        title="One source of truth, generated everywhere"
        tip="The durable fix is architectural: store name, phone, hours and service area once in your site config, then generate the footer, contact page and JSON-LD from it. Hand-edited copies drift; generated copies cannot contradict each other."
      />

      <h2>What are the most common schema errors?</h2>

      <ul>
        <li>
          <strong>Fake or self-serving ratings.</strong> Invented aggregateRating values, or marking up your own
          testimonials as reviews, violate Google&apos;s{' '}
          <a
            href="https://developers.google.com/search/docs/appearance/structured-data/review-snippet"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            review snippet policies
          </a>{' '}
          and risk manual action.
        </li>
        <li>
          <strong>Mismatched hours and phone.</strong> Schema saying 24/7 or carrying a tracking number that
          appears nowhere on the page. Machines notice; so do auditors.
        </li>
        <li>
          <strong>Keyword-stuffed names and areas.</strong> &ldquo;Best Cheap HVAC Dallas Plano Richardson
          Emergency&rdquo; is not your business name, and areaServed is not a wish list.
        </li>
        <li>
          <strong>Copy-pasted markup from another business.</strong> Template leftovers — someone else&apos;s
          address, geo coordinates in another state, placeholder text — are embarrassingly common in audits.
        </li>
        <li>
          <strong>Stale markup.</strong> Hours changed, phone changed, schema did not. Every operational change
          should trigger a schema check.
        </li>
      </ul>

      <h2>How do you validate and maintain it?</h2>

      <ol>
        <li>
          Run each key page through Google&apos;s{' '}
          <a
            href="https://search.google.com/test/rich-results"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Rich Results Test
          </a>{' '}
          and fix every error; treat warnings as a to-do list.
        </li>
        <li>Read the parsed output as a stranger and compare it against the visible page, your profile and your footer.</li>
        <li>Check the same details on major directories — corroboration only works when sources agree.</li>
        <li>Re-validate after any change to hours, phone, address, services or service area.</li>
      </ol>

      <p>
        The website fundamentals around schema are covered in our{' '}
        <Link to="/blog/local-business-website-seo-checklist" className={linkClass}>
          local business website SEO checklist
        </Link>
        . Schema is one layer; consistent facts and answer-first service pages are the others.
      </p>

      <h2>Want your schema and visibility checked together?</h2>

      <p>
        Our{' '}
        <Link to="/services/geo-ai-search-visibility" className={linkClass}>
          GEO / AI search visibility diagnostic
        </Link>{' '}
        audits your schema alongside your website and Google Business Profile, tests 20 buyer prompts to see who
        AI systems actually name, and returns a prioritized fix list — $149, credited toward the $599 implementation,
        everything by email, no call needed. Implementation ($599 one location) includes correct LocalBusiness,
        Service and FAQ schema matched to your visible content. See the format in our{' '}
        <Link to="/geo-sample-report" className={linkClass}>
          labelled sample GEO report
        </Link>{' '}
        and details on the{' '}
        <Link to="/pricing" className={linkClass}>
          pricing page
        </Link>
        . Honest limit: schema brings clarity, not guaranteed citations or rankings — nobody can promise those.
      </p>

      <BlogFAQ items={faq} />

      <div className="my-12 rounded-3xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50 dark:bg-indigo-500/10 p-8 text-center">
        <h2 className="mt-0">Get your $149 GEO diagnostic — by email, no call</h2>
        <p>
          20 buyer prompts logged, competitor citation log, website/GBP/schema audit, prioritized fixes. Credited
          toward implementation within 14 days.
        </p>
        <Link
          to="/services/geo-ai-search-visibility"
          className="inline-block px-8 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-500 transition-colors"
        >
          See the GEO diagnostic
        </Link>
      </div>
    </BlogPostLayout>
  );
};

export default LocalBusinessSchemaMarkupGuide;
