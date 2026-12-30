import React from 'react';
import { Link } from 'react-router-dom';
import BlogPostLayout from '../../components/blog/BlogPostLayout';
import KeyTakeaways from '../../components/blog/KeyTakeaways';
import ProTip from '../../components/blog/ProTip';
import BlogFAQ from '../../components/blog/BlogFAQ';

const linkClass = 'text-indigo-600 dark:text-indigo-400 font-semibold hover:underline';

const WhyChatGPTDoesntRecommendYourHvacCompany: React.FC = () => {
  const takeaways = [
    'ChatGPT and Google AI recommend HVAC companies they can verify: consistent hours, phone and address, a complete Google Business Profile, and service pages that answer the exact question a homeowner asked.',
    'The most common reason a good HVAC company is missing is not quality — it is conflicting facts. "24/7 emergency" in one place and "closed Sunday" in another makes an AI assistant choose a competitor it is more sure about.',
    'You can check your own AI search visibility in 20 minutes with five buyer prompts, your Google Business Profile, and a read of your own service pages.',
    'Schema markup helps only when it matches what the page visibly says. Structured data that contradicts your footer is worse than no schema at all.',
    'Nobody can guarantee an AI citation. What you can do is remove every reason the system has to skip you, then measure again.',
  ];

  const faq = [
    {
      question: 'Why does ChatGPT recommend my competitor instead of my HVAC company?',
      answer:
        'Usually because the competitor is easier to verify. Their hours, phone number, service area and services are consistent across their website, Google Business Profile and directories, and their service pages answer specific questions in plain language. If your facts conflict or your pages are generic, the assistant picks the safer answer.',
    },
    {
      question: 'How do I check if AI assistants recommend my business?',
      answer:
        'Ask the questions a homeowner would ask: "Best HVAC company in [your city] for emergency AC repair?", "Who offers 24/7 AC repair near [your suburb]?", "How much does AC replacement cost in [your city]?" Test in ChatGPT, Gemini and Google AI Overviews, note who gets named and what facts are quoted, and repeat monthly — answers change.',
    },
    {
      question: 'Does my Google Business Profile affect ChatGPT answers?',
      answer:
        'Indirectly, yes. AI systems cross-check your business against directories, maps data and review platforms. An incomplete or inconsistent Google Business Profile — wrong hours, missing services, a different phone number — creates exactly the uncertainty that makes an assistant skip you.',
    },
    {
      question: 'Will schema markup get my HVAC company into AI answers?',
      answer:
        'Schema alone guarantees nothing. LocalBusiness, Service and FAQ schema that matches your visible page content removes ambiguity about who you are, where you operate and what you charge. Schema that contradicts your page does the opposite.',
    },
    {
      question: 'How long do GEO fixes take to show up in AI answers?',
      answer:
        'There is no fixed timeline and anyone promising one is guessing. Branded questions can update quickly once pages are re-indexed; competitive "best HVAC company near me" answers depend on repeated corroboration across sources, so measure monthly and look at the trend, not a single answer.',
    },
  ];

  return (
    <BlogPostLayout
      title="Why ChatGPT Doesn't Recommend Your HVAC Company"
      description="ChatGPT doesn't recommend your HVAC company? Check buyer prompts, hours, GBP, schema and service pages — the AI search visibility fixes that matter."
      publishedTime="2026-12-12T13:30:00.000Z"
      modifiedTime="2026-12-12T13:30:00.000Z"
      category="Guide"
      image="/blog/covers/why-chatgpt-doesnt-recommend-hvac-company.webp"
      keywords={[
        "chatgpt doesn't recommend your hvac company",
        'AI search visibility for HVAC',
        'GEO for HVAC companies',
        'get recommended by ChatGPT',
        'local business AI visibility',
        'HVAC marketing AI search',
      ]}
      canonical="/blog/why-chatgpt-doesnt-recommend-your-hvac-company"
      faq={faq}
    >
      <KeyTakeaways points={takeaways} />

      <p className="lead text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300 leading-relaxed">
        If ChatGPT doesn&apos;t recommend your HVAC company, the most likely reason is conflicting facts: your hours,
        phone number, service area or services say different things in different places, so the assistant names a
        competitor it can verify with confidence. AI search visibility for HVAC companies is mostly a consistency
        problem, and consistency is fixable.
      </p>

      <p>
        Homeowners increasingly ask an assistant instead of scrolling search results: &ldquo;Who can fix my AC
        tonight?&rdquo; &ldquo;Best HVAC company near me for a replacement quote?&rdquo; The assistant answers with two
        or three names. If yours is not one of them, you never see the lead — there is no page two to be on. This
        guide shows you how to check where you stand and what to fix first, in the order that matters.
      </p>

      <h2>First, check what AI actually says about you</h2>

      <p>
        Before changing anything, measure. Open ChatGPT, Gemini and a Google search that shows AI Overviews, and ask
        the questions your buyers ask — with your city and suburbs named, the way a homeowner would type them:
      </p>

      <ul>
        <li>&ldquo;Best HVAC company in [your city] for emergency AC repair?&rdquo;</li>
        <li>&ldquo;Who offers 24/7 AC repair near [your suburb]?&rdquo;</li>
        <li>&ldquo;How much does AC replacement cost in [your city]?&rdquo;</li>
        <li>&ldquo;Which HVAC company near me services [your main brand] systems?&rdquo;</li>
        <li>&ldquo;Is [your company name] open on Sunday?&rdquo;</li>
      </ul>

      <p>
        Write down who gets named, in what order, and which facts get quoted — hours, phone numbers, service areas,
        prices. Then ask the same questions about your company by name. Two patterns show up again and again: the
        assistant names competitors with clearer information, or it describes your own company with facts that are
        wrong or out of date. Both are fixable, and both start with the same audit below. Our{' '}
        <Link to="/blog/ai-search-citations-geo-playbook" className={linkClass}>
          GEO citations playbook
        </Link>{' '}
        explains how these answers are assembled if you want the mechanics.
      </p>

      <ProTip
        title="Test like a buyer, not like an owner"
        tip="Owners search their own company name and feel reassured. Buyers ask category questions with a city and an urgency. Your visibility on 'best HVAC company in [city] tonight' is the number that pays, so test that, from a logged-out browser, and log the date — answers drift week to week."
      />

      <h2>The five reasons HVAC companies get skipped</h2>

      <figure className="my-10">
        <img
          src="/blog/covers/hvac-competitor-recommended-ai-search.webp"
          alt="One HVAC service van lit and visible while a competitor van sits in shadow — how AI search recommends one company and skips another"
          width={1600}
          height={1066}
          loading="lazy"
          decoding="async"
          className="w-full rounded-3xl border border-gray-200 dark:border-white/10 shadow-lg"
        />
        <figcaption className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
          AI assistants name the HVAC company they can verify. The other one is not rejected — it is simply never
          mentioned.
        </figcaption>
      </figure>

      <h3>1. Your hours contradict themselves</h3>
      <p>
        This is the single most common problem we find. A homepage banner says &ldquo;24/7 emergency
        availability,&rdquo; the footer says &ldquo;Monday through Saturday,&rdquo; and the Google Business Profile
        says something else again. A human might call and ask. An AI assistant answering &ldquo;who can come out
        tonight?&rdquo; will not gamble on a company whose Sunday coverage is ambiguous — it names the competitor
        whose hours are boring and consistent. Decide what is true, then make the banner, footer, contact page,
        profile and directories say exactly that.
      </p>

      <h3>2. Your phone number is different everywhere</h3>
      <p>
        Tracking numbers are legitimate marketing, but when your website shows one number, your structured data
        carries a second, and a directory listing shows a third, the system has to decide which company you even are.
        With a generic name — many HVAC firms are literally called some variation of &ldquo;[City] Heating and Air
        Conditioning&rdquo; — that ambiguity is fatal. Keep one primary number identical across your site, profile
        and listings, and make sure the number in your schema is the number a human can see on the page.
      </p>

      <h3>3. Your Google Business Profile is incomplete or stale</h3>
      <p>
        AI systems cross-check you against maps and directory data. A profile with missing services, no service
        areas, old hours, unanswered reviews or photos from five years ago reads as a business that may not be
        operating as described. Complete every field: primary and secondary categories, each service you actually
        offer, service areas you actually cover, attributes that are actually true (24/7 only if it is true), and
        recent photos of your team and trucks. Then keep it updated — a profile edited last week is a stronger
        signal than one untouched since it was claimed.
      </p>

      <h3>4. Your service pages do not answer questions</h3>
      <p>
        Most HVAC service pages say &ldquo;We provide quality AC repair services in the area. Call today!&rdquo; An
        assistant cannot quote that. A page that opens with &ldquo;Emergency AC repair in [city]: same-day service
        for no-cool calls booked before 2pm, diagnostic fee credited toward the repair, serving [suburbs]&rdquo; can
        be quoted verbatim. Structure each money page the same way: the service and city in the heading, a direct
        two-sentence answer first, then price guidance, what is included, service area, and a short FAQ written the
        way homeowners actually ask. Our{' '}
        <Link to="/blog/local-service-website-that-books-jobs" className={linkClass}>
          local service website blueprint
        </Link>{' '}
        shows the page structure in detail.
      </p>

      <h3>5. Your site contains leftovers that break trust</h3>
      <p>
        Template placeholders that survived launch — a FAQ that literally reads &ldquo;Our average dispatch time is
        [CLIENT: dispatch time]&rdquo; — a Dallas page telling readers to call the &ldquo;Richardson experts,&rdquo; a
        staging subdomain still indexed next to the live site, two different street addresses on one page. Each one
        is small. Together they tell every automated system that reads your site: this business does not maintain its
        own information. If you would not trust it, neither will the assistant.
      </p>

      <h2>A 20-minute self-check you can run today</h2>

      <figure className="my-10">
        <img
          src="/blog/covers/hvac-ai-visibility-audit-checklist.webp"
          alt="Local business AI visibility audit checklist showing hours mismatch, phone verification, review ratings and a visibility score"
          width={1600}
          height={903}
          loading="lazy"
          decoding="async"
          className="w-full rounded-3xl border border-gray-200 dark:border-white/10 shadow-lg"
        />
        <figcaption className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
          The audit is mostly consistency: hours, phone, address, services and reviews saying the same thing
          everywhere.
        </figcaption>
      </figure>

      <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.02]">
        <table className="w-full min-w-[520px] sm:min-w-0 text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04]">
              <th className="text-left py-3 px-4 font-bold text-gray-900 dark:text-white">Check</th>
              <th className="text-left py-3 px-4 font-bold text-gray-900 dark:text-white">Where to look</th>
              <th className="text-left py-3 px-4 font-bold text-gray-900 dark:text-white">Pass looks like</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/10">
            <tr>
              <td className="py-3 px-4 align-top">Buyer prompts</td>
              <td className="py-3 px-4 align-top">ChatGPT, Gemini, Google AI Overviews</td>
              <td className="py-3 px-4 align-top">You are named, with correct facts quoted</td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">Hours consistency</td>
              <td className="py-3 px-4 align-top">Banner, footer, contact page, GBP, directories</td>
              <td className="py-3 px-4 align-top">Identical hours everywhere, 24/7 only if true</td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">Phone and address</td>
              <td className="py-3 px-4 align-top">Site, schema, GBP, Yelp and other listings</td>
              <td className="py-3 px-4 align-top">One primary number and address, matching schema</td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">Service pages</td>
              <td className="py-3 px-4 align-top">AC repair, replacement, maintenance pages</td>
              <td className="py-3 px-4 align-top">Answer-first opening, city, price guidance, FAQ</td>
            </tr>
            <tr>
              <td className="py-3 px-4 align-top">Leftovers</td>
              <td className="py-3 px-4 align-top">FAQs, city pages, footer, indexed subdomains</td>
              <td className="py-3 px-4 align-top">No placeholders, no wrong-city copy, no staging site</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Score yourself honestly. Most HVAC companies fail two or three of these, and the fixes are unglamorous:
        correct the facts, complete the profile, rewrite the top service pages answer-first, and add LocalBusiness,
        Service and FAQ schema that matches the visible page. That is the whole game. The wider strategy behind it
        is in our{' '}
        <Link to="/blog/ai-seo-generative-engine-optimization-2026" className={linkClass}>
          AI SEO and GEO strategy guide
        </Link>
        .
      </p>

      <h2>What not to do</h2>

      <ul>
        <li>
          <strong>Do not buy &ldquo;guaranteed ChatGPT ranking.&rdquo;</strong> No provider controls these answers.
          Anyone guaranteeing citations is selling you a story.
        </li>
        <li>
          <strong>Do not stuff schema with services, areas or hours you do not offer.</strong> Structured data that
          contradicts reality gets ignored at best and distrusted at worst.
        </li>
        <li>
          <strong>Do not publish fake reviews or fake locations.</strong> Entity trust is the asset here; faking it
          destroys the thing you are trying to build.
        </li>
        <li>
          <strong>Do not judge by one answer.</strong> AI responses vary by prompt, location and date. Log the same
          prompts monthly and read the trend.
        </li>
      </ul>

      <h2>Want the check done for you, in writing?</h2>

      <p>
        Our{' '}
        <Link to="/services/geo-ai-search-visibility" className={linkClass}>
          GEO / AI search visibility diagnostic
        </Link>{' '}
        runs 20 buyer prompts for your city, logs which competitors get named and cited, audits your website, Google
        Business Profile and schema for exactly the conflicts above, and returns a prioritized fix list — $149,
        credited toward the $599 implementation, everything by email, no call needed. You can see the format first in our{' '}
        <Link to="/geo-sample-report" className={linkClass}>
          labelled sample GEO report
        </Link>{' '}
        and the full package pricing on the{' '}
        <Link to="/pricing" className={linkClass}>
          pricing page
        </Link>
        . Honest limit, stated plainly: we document and fix; we do not guarantee citations, rankings or revenue,
        because nobody honestly can.
      </p>

      <p>
        For the service version of this check, see{' '}
        <Link to="/services/ai-visibility-for-hvac" className={linkClass}>
          AI visibility for HVAC companies
        </Link>{' '}
        — or run the{' '}
        <Link to="/tools/ai-visibility-checker" className={linkClass}>
          free AI Visibility Checker
        </Link>{' '}
        yourself first.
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

export default WhyChatGPTDoesntRecommendYourHvacCompany;
