import React from 'react';
import { Link } from 'react-router-dom';
import BlogPostLayout from '../../components/blog/BlogPostLayout';
const linkClass = 'text-indigo-600 dark:text-indigo-400 font-semibold hover:underline';
const OnePagePerServiceHomeServiceSeo: React.FC = () => {
  const faq = [
  {
    "question": "How many service pages does a small home-service company need?",
    "answer": "As many as the jobs you actively want more of — for most small companies that's five to twelve. Start with your three most profitable, measure, then expand. Jobs you don't want shouldn't get pages."
  },
  {
    "question": "Will separate service pages hurt my homepage ranking?",
    "answer": "No. Your homepage targets your company and town; service pages target specific jobs. They support each other through internal links, and each page has one clear topic instead of twelve competing ones."
  },
  {
    "question": "Should each service page also target a different town?",
    "answer": "One page per job, naming all the towns you serve for it, is the safe structure. Creating a near-duplicate page for every job-and-town combination is programmatic spam and usually gets ignored or filtered."
  },
  {
    "question": "How long should a service page be?",
    "answer": "Long enough to answer the five questions above honestly — typically 400–800 words of plain, specific text. Length for its own sake doesn't help; a short page that answers cost, area and next step beats a long page of filler."
  },
  {
    "question": "Does this help with ChatGPT and AI recommendations, or only Google?",
    "answer": "Both. AI assistants assemble recommendations from readable, specific pages. A dedicated page per job gives them something accurate to quote about you for that exact job."
  },
  {
    "question": "What if I only do one or two services?",
    "answer": "Then you're already structured correctly — make sure each of those pages answers cost, area, proof and next step, and spend your effort on reviews and your Google Business Profile instead."
  }
];
  return (
    <BlogPostLayout title="One Page Per Service: How Home-Service Companies Get Found for Every Job" description="A single crowded Services page can't rank or get recommended for twelve different jobs. How to give each profitable service its own page — what to put on it, and where to start." publishedTime="2026-12-23T14:00:00.000Z" modifiedTime="2026-12-23T14:00:00.000Z" category="Guide" image="https://images.pexels.com/photos/5463578/pexels-photo-5463578.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop" keywords={["one page per service", "home service service pages", "service pages for plumbers", "service pages for HVAC companies"]} canonical="/blog/one-page-per-service-home-service-seo" faq={faq}>
<p><strong>TL;DR:</strong> Homeowners don't search for "services" — they search for one exact job in one exact town. A single Services page with twelve bullet points gives Google and AI assistants almost nothing to match that search to. Give each profitable job its own page — what it is, rough cost, towns covered, proof, and a clear way to call — and every job you do becomes a separate chance to be found and recommended. Start with your three most profitable services, not all twelve at once.</p>
<h2>The bullet list nobody can rank</h2>
<p>Open most home-service websites and you'll find the same page: "Our Services," followed by a grid of twelve icons and twelve two-word labels. Drain cleaning. Water heaters. Leak repair. It looks tidy. It also tells a search engine almost nothing.</p>
<p>Now think about how the customer actually arrives. She doesn't type your company name, and she doesn't type "plumbing services." She types the problem she has, where she lives: <em>water heater replacement cost</em>, <em>emergency plumber near me</em>, <em>drain cleaning [her town]</em>. Google then has to choose which page, from which company, best answers that one specific question. Increasingly, an AI assistant does the same job and names two or three companies instead of showing ten links.</p>
<p>A bullet point cannot win that contest. It carries no price guidance, no service area for that job, no explanation of how the work goes, no reviews mentioning it. The competitor whose website has a full page on exactly that job — even a modest one — has simply given the machine more to work with. He isn't necessarily better than you. He's easier to understand.</p>
<h2>What one good service page contains</h2>
<p>You don't need long essays. A service page that earns its place answers five questions plainly:</p>
<ul><li><strong>What is this job, in the customer's words?</strong> Name the problem the way she would: "Your water heater is leaking or running cold," not "tankless solutions for modern living."</li><li><strong>What does it roughly cost?</strong> A range or a "from" price, with what moves the price up or down. Silence on price doesn't protect your margin; it sends her to the company that answered. (We covered this in depth in our guide to <Link to="/blog/home-service-pricing-page-that-gets-calls" className={linkClass}>showing prices on a home-service website</Link>.)</li><li><strong>Where do you do it?</strong> The towns you genuinely cover for this job. If you only travel for big installs, say so — honesty here saves you calls you don't want.</li><li><strong>Why you?</strong> Two or three reviews that mention this specific job, a real photo of your crew doing it, licence or warranty details if they apply. Proof tied to the job beats a generic "trusted since 1998."</li><li><strong>What happens next?</strong> One clear action — tap to call, or a short form — and what she can expect: response time, visit fee policy, how quotes work.</li></ul>
<p>That's it. Five honest answers, in plain language, on a page whose title is the job itself.</p>
<h2>Why this matters more in AI search</h2>
<p>Traditional search shows ten links; being fourth still gets you seen. AI answers name a short list. When ChatGPT or Google's AI Overview recommends companies for a specific job, it's assembling that recommendation from pages it can read and quote. A dedicated page — clear heading, plain answers, structured details — is quotable. A bullet in a grid is not.</p>
<p>This is the same principle behind our industry guides: <Link to="/services/ai-visibility-for-plumbers" className={linkClass}>AI visibility for plumbers</Link>, <Link to="/services/ai-visibility-for-hvac" className={linkClass}>AI visibility for HVAC companies</Link>, and <Link to="/services/ai-visibility-for-dentists" className={linkClass}>AI visibility for dentists</Link> each explain what AI looks for in that trade. The service-page structure above is how you give it something solid to find.</p>
<h2>Where to start (not all twelve)</h2>
<p>Twelve new pages at once is how this project dies. Do it in the order your money already flows:</p>
<ul><li><strong>First, your three most profitable jobs.</strong> The ones you'd happily do every day. These pages pay for the rest.</li><li><strong>Then, the jobs competitors are visibly winning.</strong> Search each job plus your town. If the same rival keeps appearing — in Google or in an AI answer — that job needs a page.</li><li><strong>Leave the rest as bullets for now.</strong> A job you don't want more of doesn't deserve a page. This is a filter, not a land grab: one page per service you actually want to sell.</li></ul>
<p>One caution: don't manufacture near-identical pages for every town you can name. Fifty pages that differ only by the town name is the kind of programmatic spam search engines are built to ignore, and it makes your site look worse to humans too. One strong page per job, naming the towns you serve, beats fifty thin copies.</p>
<h2>A quick self-test</h2>
<p>Pick your most profitable job. Search it the way a stranger would — job plus town — on your phone. Then ask an AI assistant who it recommends for that job near you.</p>
<p>If your company doesn't appear, check whether your website has a page that is <em>only</em> about that job. In our experience auditing local businesses, that missing page is the most common single reason — ahead of design, ahead of speed, ahead of everything owners usually worry about.</p>
<p>You can run this check properly, free, with our <Link to="/tools/ai-visibility-checker" className={linkClass}>AI Visibility Checker</Link>: it generates 20 buyer prompts for your business so you can see whether ChatGPT and Gemini recommend you, job by job. No signup, no call.</p>
<p>And if you'd rather have the whole picture done for you, our <Link to="/tools/ai-visibility-checker" className={linkClass}>$149 GEO Diagnostic audit</Link> logs those 20 prompts, checks your website, Google Business Profile and schema, and returns a prioritized fix list by email — credited toward the $599 implementation within 14 days. No call needed, and no guarantee of rankings or revenue: anyone promising you that is guessing with your money.</p>
<p>Twelve jobs. Twelve chances to be found. Give the best three their own page this month, and let the rest follow.</p>
    </BlogPostLayout>
  );
};
export default OnePagePerServiceHomeServiceSeo;
