import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const GeoSampleReport: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#020617] pt-16 pb-24">
      <SEO
        title="Sample GEO Diagnostic Report | CryptoWebBuild"
        description="Labelled sample GEO diagnostic built from public evidence only: entity ambiguity, hours conflicts, buyer-prompt test design and prioritized fixes. Not a client result."
        canonical="/geo-sample-report"
      />
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-amber-100 dark:bg-amber-900/30 border border-amber-500/40 text-amber-700 dark:text-amber-300 text-sm font-bold tracking-wider uppercase shadow-sm">
          Sample Report — Not a Client Result
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
          Sample GEO Diagnostic — Ellis Air Conditioning &amp; Heating, Dallas TX
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
          <strong>SAMPLE / illustrative report. Public evidence only. No business was contacted. No
          citation, ranking, traffic, or revenue guarantee.</strong>
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-12">
          Prepared by CryptoWebBuild (async, written, no-call). Date: 2026-12-08. Business:{' '}
          <a href="https://www.ellisac.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
            ellisac.com
          </a>
          . This page shows the structure and honesty standard of the paid{' '}
          <Link to="/services/geo-ai-search-visibility" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
            $149 GEO diagnostic
          </Link>
          .
        </p>

        <div className="bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-8 shadow-xl space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
          <h2 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Executive summary</h2>
          <p>
            Ellis has strong raw material for AI/local visibility: family-owned since 1975 (website
            claim), Dallas–Fort Worth service pages, FAQ sections, credential claims (Carrier Factory
            Authorized Dealer, NATE-certified technicians, BBB A+, TDLR licence TACLB002064 on a
            location page — website claims, not independently verified). The main GEO risk found is{' '}
            <strong>entity ambiguity</strong>: multiple business-name variants, two addresses, several
            phone numbers, and conflicting hours. AI/local systems cite entities they can describe
            consistently; conflicting facts reduce confidence.
          </p>
          <p>
            Sample score (illustrative, public-evidence only): <strong>Entity clarity 5/10 · Service-page
            answer readiness 7/10 · FAQ coverage 7/10 · Review-signal clarity 5/10 · Schema
            verifiability: not verified.</strong>
          </p>

          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Method and limits</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Public website/directory text inspected 2026-12-08.</li>
            <li>Actual ChatGPT/Gemini/Perplexity/Copilot/Google AI answers were <strong>not</strong> collected for this sample; the prompt list below is the test design a paid diagnostic would run and date-stamp.</li>
            <li>Google Business Profile backend, analytics, rankings, schema source/validity, licence/BBB/NATE primary-registry status: <strong>not verified</strong>.</li>
            <li>Review figures conflict across sources and must not be merged: homepage metadata 4.9/5 (130 ratings); a directory listing 4.9 (144 reviews); Cedar Hill place info 4.6 (19 reviews).</li>
          </ul>

          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Findings</h2>
          <ol className="list-decimal pl-6 space-y-3">
            <li><strong>Name variants:</strong> “Ellis Air Conditioning &amp; Heating”, “Ellis Air Conditioning and Heating”, “Ellis AC &amp; Furnace Repair”. Pick one canonical name; explain variants if intentional.</li>
            <li><strong>Two addresses:</strong> 536 N HWY 67, Cedar Hill, TX 75104 and 1717 McKinney Ave Ste 700, Dallas, TX 75202. Label each location separately with its own phone/hours.</li>
            <li><strong>Multiple phones:</strong> 972-291-9316 (site), 972-433-5264 (metadata), +1 972-846-9386 and +1 972-587-9776 in listings. Tracking numbers may explain this; label them.</li>
            <li><strong>Hours conflict:</strong> metadata Mon–Sun 08:00–17:00; footer Mon–Fri 8AM–5PM; marketing copy 24/7 emergency. Separate office hours, scheduled-service hours, emergency availability.</li>
            <li><strong>Service/location structure is a strength:</strong> dedicated Irving, Oak Lawn (Dallas), Carrollton and Mesquite service pages.</li>
            <li><strong>FAQ present but check duplication:</strong> FAQ blocks visible on location pages; some extracted text showed the same block twice — verify in rendered page/source.</li>
            <li><strong>Schema not verified:</strong> extracted metadata suggests structured business data may exist; type/validity/completeness require source check (LocalBusiness/HVACBusiness, Service, FAQPage, Breadcrumb).</li>
          </ol>

          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Buyer prompts to test</h2>
          <p>
            A paid diagnostic logs engine, date, location, answer, citations, mention order and accuracy
            for prompts like these:
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Who offers emergency AC repair in Dallas, Texas tonight?</li>
            <li>What is the best family-owned HVAC company in Dallas, TX?</li>
            <li>Which Dallas HVAC company has NATE-certified technicians?</li>
            <li>Who can repair a Carrier air conditioner in Dallas?</li>
            <li>Which HVAC company serves Oak Lawn in Dallas for AC repair?</li>
            <li>Who offers AC installation and replacement in Irving, TX?</li>
            <li>What Dallas HVAC companies provide free replacement estimates?</li>
            <li>Who repairs furnaces in Highland Park, Texas?</li>
            <li>Which Dallas company handles commercial rooftop-unit repair?</li>
            <li>Who should I call if my AC is blowing warm air in Dallas?</li>
            <li>Which HVAC companies in Dallas–Fort Worth have been operating since the 1970s?</li>
            <li>Compare Ellis Air Conditioning &amp; Heating with other Dallas HVAC companies for emergency repair.</li>
          </ol>

          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Prioritized fixes</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>P1</strong> Resolve entity ambiguity: canonical name, per-location address/phone/hours.</li>
            <li><strong>P1</strong> Clarify hours: office vs scheduled vs 24/7 emergency.</li>
            <li><strong>P2</strong> Verify schema in source; match visible text + Google Business Profile exactly.</li>
            <li><strong>P2</strong> Answer-ready tops of key service pages: who/where/emergency/brands/credentials/estimate policy/visit process/pricing method (no invented prices).</li>
            <li><strong>P3</strong> Deduplicate FAQ; make questions service/location-specific.</li>
            <li><strong>P3</strong> Reconcile review display by location/source/date.</li>
            <li><strong>P3</strong> Run dated prompt log vs competitors; retest at 30 days.</li>
          </ul>

          <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white">Offer fit</h2>
          <p>
            Diagnostic $149 (credited toward the $599 implementation within 14 days) → Implementation $599 one
            location/up to 10 pages → Monitoring $149/month. Async written delivery; no call required;
            no guarantee of citations/rankings/traffic/revenue.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/services/geo-ai-search-visibility"
            className="inline-block neon-button text-white font-bold py-4 px-8 rounded-xl shadow-lg"
          >
            Get your $149 GEO Diagnostic — by email, no call
          </Link>
          <a
            href="mailto:hello@cryptowebbuild.com?subject=GEO%20Diagnostic%20%E2%80%94%20%24149"
            className="inline-block bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white font-bold py-4 px-8 rounded-xl hover:border-cyan-500/40 transition"
          >
            hello@cryptowebbuild.com
          </a>
        </div>
      </div>
    </div>
  );
};

export default GeoSampleReport;
