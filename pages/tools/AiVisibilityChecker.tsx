import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO';

const TEMPLATES = [
  'Who is the best {s} in {c}?',
  'I need a {s} near me in {c} today. Who should I call?',
  'My {problem} in {c}. Which {s} can come out fast?',
  'Which {s} in {c} has the best reviews?',
  'How much does a {s} cost in {c}, and who is fairly priced?',
  'Recommend a reliable {s} in {c} for a homeowner.',
  'Who offers emergency {s} service in {c} at night or on weekends?',
  'Which {s} companies in {c} are open right now?',
  'Best {s} in {c} for a first-time homeowner?',
  'I just moved to {c}. Who is a trusted local {s}?',
  'Which {s} in {c} answers the phone quickly and shows up on time?',
  'Compare the top {s} options in {c}. Who would you pick and why?',
  'Who is the most recommended {s} near {c}?',
  'My neighbor in {c} needs a {s}. Who do people recommend?',
  'Which {s} in {c} is good for older homes?',
  'Affordable but trustworthy {s} in {c} — any recommendations?',
  'Who should I call in {c} for {job}?',
  'Which {s} in {c} explains pricing clearly before starting work?',
  'Top rated {s} serving {c} and nearby towns?',
  'If you lived in {c}, which {s} would you hire and why?',
];

const TRADE: Record<string, { problem: string; job: string }> = {
  HVAC: { problem: 'furnace just stopped working', job: 'a furnace repair or replacement quote' },
  plumber: { problem: 'pipe is leaking under the sink', job: 'fixing a leaking pipe' },
  dentist: { problem: 'tooth has been hurting since last night', job: 'a checkup and cleaning' },
  electrician: { problem: 'breaker keeps tripping', job: 'adding a new circuit' },
  roofer: { problem: 'roof started leaking in the rain', job: 'a roof inspection and repair quote' },
  'local service': { problem: 'home needs urgent help', job: 'getting the job done this week' },
};

export function buildPrompts(city: string, service: string): string[] {
  const t = TRADE[service] || TRADE['local service'];
  return TEMPLATES.map((x) =>
    x
      .replaceAll('{s}', service)
      .replaceAll('{c}', city)
      .replaceAll('{problem}', t.problem)
      .replaceAll('{job}', t.job),
  );
}

const faq = [
  {
    question: 'Is this AI visibility checker really free?',
    answer:
      'Yes. It runs in your browser, needs no signup, and generates 20 buyer prompts you can test yourself in ChatGPT and Gemini.',
  },
  {
    question: 'Does this tool guarantee AI will recommend my business?',
    answer:
      'No. No one can guarantee an AI citation or recommendation. This checker only shows whether your business is mentioned for these prompts today.',
  },
  {
    question: 'What is the $149 audit?',
    answer:
      'A written, email-only diagnostic: 20 buyer prompts logged, competitor mentions recorded, website and Google Business Profile checked, with a prioritized fix list. The $149 is credited toward the $599 implementation within 14 days.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'AI Visibility Prompt Checker',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      url: 'https://cryptowebbuild.com/tools/ai-visibility-checker',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      provider: { '@type': 'Organization', name: 'CryptoWebBuild', url: 'https://cryptowebbuild.com' },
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

const card =
  'bg-white dark:bg-[#1e293b] p-8 md:p-12 rounded-[32px] border border-gray-200 dark:border-white/10 mb-12 shadow-xl';
const inputCls =
  'w-full rounded-xl border border-gray-300 dark:border-white/15 bg-white dark:bg-white/5 px-4 py-3 text-base text-gray-900 dark:text-white';
const smallBtn =
  'inline-block rounded-lg bg-cyan-50 dark:bg-white/10 px-3 py-2 text-sm font-bold text-cyan-700 dark:text-cyan-300 hover:underline mr-2 mt-2';

const AiVisibilityChecker: React.FC = () => {
  const [biz, setBiz] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState('HVAC');
  const [prompts, setPrompts] = useState<string[]>([]);
  const [marks, setMarks] = useState<(boolean | null)[]>([]);
  const [copied, setCopied] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const checked = marks.filter((x) => x !== null).length;
  const yes = marks.filter((x) => x === true).length;
  const scoreNote = useMemo(() => {
    if (checked === 0) return 'Tick a few prompts above and your score will appear here.';
    if (checked < 20) return `Keep going — ${20 - checked} prompts left for a fuller picture.`;
    if (yes >= 15)
      return 'Strong visibility on these prompts. A full audit checks competitors and consistency too.';
    if (yes >= 6)
      return 'You appear sometimes, but competitors are likely taking the rest. The audit shows who and why.';
    return 'AI rarely names you on these prompts. That is exactly what the $149 audit diagnoses, in writing, by email.';
  }, [checked, yes]);

  const generate = () => {
    if (!biz.trim() || !city.trim()) {
      setError('Enter your business name and city first — the 20 prompts are built from them, so an empty form gives you generic questions.');
      setPrompts([]);
      return;
    }
    setError(null);
    const list = buildPrompts(city.trim(), service);
    setPrompts(list);
    setMarks(list.map(() => null));
    setCopied(null);
    requestAnimationFrame(() =>
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
    );
  };

  const copyPrompt = async (text: string, i: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(i);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#020617] pt-16 pb-24">
      <SEO
        title="Free AI Visibility Checker for Local Businesses | CryptoWebBuild"
        description="Free AI Visibility Prompt Checker: generate 20 buyer prompts for your local business, test them in ChatGPT and Gemini, and see if AI recommends you. No signup, no call."
        canonical="/tools/ai-visibility-checker"
        keywords={['free AI visibility checker', 'AI visibility checker local business', 'ChatGPT recommendation checker']}
        schema={schema}
        breadcrumb={[
          { name: 'Home', path: '/' },
          { name: 'Free AI Visibility Checker', path: '/tools/ai-visibility-checker' },
        ]}
      />
      <div className="container mx-auto px-6 max-w-5xl">
        <h1 className="font-display text-4xl md:text-6xl font-black text-gray-900 dark:text-white mb-8">
          Free AI Visibility Checker for Local Businesses
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mb-6 leading-relaxed">
          When a homeowner asks ChatGPT or Gemini for help, does it name your business — or your
          competitor?
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mb-12 leading-relaxed">
          <strong>TL;DR:</strong> Enter your business, city, and service. This free tool builds 20
          real buyer prompts, opens each in ChatGPT or Gemini, and lets you tick whether your
          business was mentioned. No signup, no call, nothing is sent anywhere.
        </p>

        <section className={card} aria-label="Checker">
          <div className="grid md:grid-cols-3 gap-5">
            <div>
              <label htmlFor="biz" className="block font-bold mb-2 text-gray-900 dark:text-white">
                Business name
              </label>
              <input
                id="biz"
                className={inputCls}
                placeholder="e.g. Eco Air Heating and Cooling"
                autoComplete="organization"
                value={biz}
                required
                aria-invalid={Boolean(error && !biz.trim())}
                onChange={(e) => setBiz(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="city" className="block font-bold mb-2 text-gray-900 dark:text-white">
                City / town
              </label>
              <input
                id="city"
                className={inputCls}
                placeholder="e.g. Knoxville, TN"
                value={city}
                required
                aria-invalid={Boolean(error && !city.trim())}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="service" className="block font-bold mb-2 text-gray-900 dark:text-white">
                Service / trade
              </label>
              <select
                id="service"
                className={inputCls}
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="HVAC">HVAC / heating &amp; cooling</option>
                <option value="plumber">Plumber</option>
                <option value="dentist">Dentist</option>
                <option value="electrician">Electrician</option>
                <option value="roofer">Roofer</option>
                <option value="local service">Other local service</option>
              </select>
            </div>
          </div>
          <button
            type="button"
            onClick={generate}
            className="mt-6 w-full neon-button text-white font-bold py-4 px-8 rounded-xl shadow-lg text-lg"
          >
            Generate my 20 buyer prompts
          </button>
          {error && (
            <p role="alert" className="mt-4 p-4 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm font-semibold">
              {error}
            </p>
          )}
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Runs entirely in your browser. We do not collect or store what you type.
          </p>
        </section>

        {prompts.length > 0 && (
          <>
            <section className={card} ref={resultsRef}>
              <h2 className="font-display text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                Your 20 buyer prompts
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
                Open a prompt, read the AI answer, then tick honestly: was your business mentioned?
              </p>
              <div>
                {prompts.map((p, i) => {
                  const q = encodeURIComponent(p);
                  return (
                    <div
                      key={p}
                      className="border-t border-gray-200 dark:border-white/10 py-5"
                    >
                      <p className="font-semibold text-gray-800 dark:text-gray-200">
                        {i + 1}. {p}
                      </p>
                      <div>
                        <button type="button" className={smallBtn} onClick={() => copyPrompt(p, i)}>
                          {copied === i ? 'Copied ✓' : 'Copy prompt'}
                        </button>
                        <a
                          className={smallBtn}
                          target="_blank"
                          rel="noopener noreferrer"
                          href={`https://chatgpt.com/?q=${q}`}
                        >
                          Open in ChatGPT
                        </a>
                        <a
                          className={smallBtn}
                          target="_blank"
                          rel="noopener noreferrer"
                          href={`https://gemini.google.com/app?q=${q}`}
                        >
                          Open in Gemini
                        </a>
                      </div>
                      <div
                        className="flex flex-wrap gap-5 mt-3"
                        role="radiogroup"
                        aria-label={`Mentioned for prompt ${i + 1}`}
                      >
                        <label className="flex items-center gap-2 font-semibold text-gray-700 dark:text-gray-300">
                          <input
                            type="radio"
                            name={`m${i}`}
                            checked={marks[i] === true}
                            onChange={() =>
                              setMarks((prev) => prev.map((v, j) => (j === i ? true : v)))
                            }
                          />
                          {biz.trim() ? biz.trim() : 'My business'} was mentioned
                        </label>
                        <label className="flex items-center gap-2 font-semibold text-gray-700 dark:text-gray-300">
                          <input
                            type="radio"
                            name={`m${i}`}
                            checked={marks[i] === false}
                            onChange={() =>
                              setMarks((prev) => prev.map((v, j) => (j === i ? false : v)))
                            }
                          />
                          Not mentioned
                        </label>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className={card} aria-live="polite">
              <div className="text-2xl font-black text-gray-900 dark:text-white">
                Score: mentioned in {yes} of {checked} checked prompts
                {checked ? ` (${Math.round((yes / checked) * 100)}%)` : ''}
              </div>
              <p className="mt-3 text-gray-600 dark:text-gray-300 text-lg">{scoreNote}</p>
            </section>
          </>
        )}

        <section className={card}>
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Want the full picture, done for you?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            The $149 AI visibility audit logs all 20 prompts, records which competitors get
            mentioned instead, checks your website and Google Business Profile, and gives you a
            prioritized fix list — in writing, by email, no sales call. The $149 is credited toward the $599 the $599 implementation within 14 days.
          </p>
          <p className="mt-6">
            <Link
              to="/pricing"
              className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline"
            >
              See the $149 audit →
            </Link>
          </p>
          <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
            Honest note: no one can guarantee an AI citation, ranking, traffic, or revenue. The
            audit shows what AI says today and what to fix first.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-gray-500 dark:text-gray-400">
            <Link to="/services/ai-visibility-for-hvac" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              AI visibility for HVAC companies
            </Link>
            <span>·</span>
            <Link to="/services/ai-visibility-for-plumbers" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              AI visibility for plumbers
            </Link>
            <span>·</span>
            <Link to="/services/ai-visibility-for-dentists" className="font-bold text-cyan-600 dark:text-cyan-400 hover:underline">
              AI visibility for dentists
            </Link>
          </p>
        </section>

        <section className={card}>
          <h2 className="font-display text-3xl font-bold mb-6 text-gray-900 dark:text-white">
            Questions
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
                Is this checker really free?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                Yes — no signup, no payment, and it runs in your browser.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
                Does it guarantee AI will recommend me?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                No. It only shows whether you are mentioned for these prompts today. Anyone
                promising a guaranteed AI recommendation is guessing.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
                Why 20 prompts?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                One prompt is luck. Twenty buyer-style questions — emergency, price, reviews,
                “near me”, best-in-town — show a pattern.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
                What happens after the audit?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                You get the written report by email. If you want the fixes done, the $149 is
                credited toward the $599 implementation within 14 days.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AiVisibilityChecker;
