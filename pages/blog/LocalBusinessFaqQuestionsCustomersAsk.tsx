import React from 'react';
import { Link } from 'react-router-dom';
import BlogPostLayout from '../../components/blog/BlogPostLayout';
const linkClass = 'text-indigo-600 dark:text-indigo-400 font-semibold hover:underline';
const LocalBusinessFaqQuestionsCustomersAsk: React.FC = () => {
  const faq = [
  {"question": "How many questions should a local business FAQ have?", "answer": "Start with the five you hear most for each main service. Five honest, specific answers outperform twenty generic ones copied from a template, because they match the real hesitation your customers feel."},
  {"question": "Will answering pricing questions scare customers away?", "answer": "A clear range with what it depends on usually does the opposite: it removes the fear of an unknown bill and filters out jobs that were never a fit. \"Call for pricing\" with no other information reads as evasive to many visitors."},
  {"question": "Where should FAQ answers live — one page or many?", "answer": "Both can work, but answers placed on the relevant service page get read far more, because that's where the visitor is deciding. A single FAQ page is fine as a supplement, not a substitute."},
  {"question": "Do FAQ answers help with ChatGPT and AI search?", "answer": "They can. AI assistants prefer clear, factual statements they can quote — your area, hours, policies, and process. Plain question-and-answer text on your own pages is one of the simplest ways to give them that material. It doesn't guarantee a recommendation, but silence guarantees you're not quoted."},
  {"question": "How do I know if customers and AI can find these pages at all?", "answer": "Run the free check below. It shows whether AI assistants can identify your business, your services, and your towns — the visibility that brings her to the page where your answers do their work."}
];
  return (
    <BlogPostLayout title="The Questions Your Customers Ask Every Day, Answered Nowhere on Your Website" description="Customers ask the same five questions every day, but most local business websites answer none of them. Here's how plain, honest FAQ answers win calls and get quoted by AI search." publishedTime="2026-12-28T13:00:00.000Z" modifiedTime="2026-12-28T13:00:00.000Z" category="Guide" image="https://images.pexels.com/photos/7682476/pexels-photo-7682476.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop" keywords={["local business faq questions customers ask", "local business faq", "customer questions website"]} canonical="/blog/local-business-faq-questions-customers-ask" faq={faq}>
<h2>TL;DR</h2>
<ul><li>Every local business hears the same handful of questions daily — estimate cost, timing, weekend availability, service area — yet most websites answer none of them, so the customer quietly asks a competitor instead.</li><li>The fix is an afternoon's work: write your five most-heard questions, answer each in two or three plain sentences, and put them on the service page where the decision happens.</li><li>Clear answers help twice: the visitor can call with confidence, and AI assistants like ChatGPT have a quotable answer with your name on it. First, check whether they can find you at all with our free <Link to="/tools/ai-visibility-checker" className={linkClass}>AI visibility checker</Link>.</li></ul>
<h2>The 9 PM question</h2>
<p>Most buying decisions for local services don't happen during business hours. They happen at night, on a phone, with a shortlist of two or three companies and one or two unanswered questions each.</p>
<p>"Do you charge for the estimate?" "How long will this take?" "Can you come on Saturday?" "Is my town too far?"</p>
<p>You answer these on the phone every day, without thinking. But if your website doesn't answer them, the visitor at 9 PM has three options: call and risk an awkward conversation, guess, or tap the next company whose page already answered. Plenty of people choose the third — not because that company is better, but because it removed the uncertainty.</p>
<p>No error message tells you this happened. The leak is silent.</p>
<h2>Why unanswered questions cost more than they look</h2>
<p>An unanswered question doesn't just delay a call; it changes who gets it. The company that answers "estimates are free within our service area, and yes, we book Saturday mornings" has already started the relationship. By the time you open in the morning, she may have an appointment elsewhere.</p>
<p>There is a second audience now, too. When she asks ChatGPT or Google's AI "which plumber near me offers free estimates and Saturday service?", the AI can only recommend what it can verify. A page that plainly states your answers is quotable. Silence gets filled with a competitor's facts. This is the same pattern we see across <Link to="/services/ai-visibility-for-hvac" className={linkClass}>HVAC companies</Link>, <Link to="/services/ai-visibility-for-plumbers" className={linkClass}>plumbers</Link>, and <Link to="/services/ai-visibility-for-dentists" className={linkClass}>dentists</Link>: the businesses AI recommends are usually the ones whose websites answer questions in plain language.</p>
<h2>The five-question afternoon</h2>
<p>You don't need a content strategy. You need one honest list.</p>
<p><strong>1. Write down what you actually hear.</strong> Not what a marketing template suggests — the real questions from real calls this month. For most trades and clinics, five questions cover the majority of hesitation: cost of the visit, how pricing works, how soon you can come, how long the job takes, and where you work.</p>
<p><strong>2. Answer like you talk.</strong> Two or three sentences each, in the words you'd use on the phone. "Estimates are free for jobs inside our service area. If it's a small repair, we'll quote it on the spot before any work starts." That beats a paragraph of brochure language every time, because it sounds like a person who will actually show up.</p>
<p><strong>3. Be specific where you can, honest where you can't.</strong> If a price depends on the job, say what it depends on and give the range you honestly see. A real range builds more trust than "call for pricing" — and it filters out the calls that were never going to book.</p>
<p><strong>4. Put answers where the decision happens.</strong> A few questions at the bottom of each service page, matched to that service, beat one giant FAQ page nobody opens. The water-heater questions belong on the water-heater page.</p>
<p><strong>5. Keep them current.</strong> If your Saturday hours or estimate policy change, change the answer the same week. An outdated answer is worse than none — it teaches her not to trust the rest of the page. We covered that failure mode in <Link to="/blog/outdated-website-looks-closed-customers" className={linkClass}>outdated website signals that make you look closed</Link>.</p>
<h2>What good answers look like</h2>
<p>Compare these two:</p>
<p>"We offer competitive pricing and flexible scheduling to meet your needs."</p>
<p>"Estimates are free within 20 miles. Most water-heater replacements take 2–3 hours, and we hold Saturday-morning slots for jobs booked by Thursday."</p>
<p>The second one answers three questions, sets expectations, and gives her a reason to call before Thursday. It also gives search engines and AI assistants concrete facts — distance, duration, availability — instead of adjectives they can't use.</p>
<h2>A realistic first week</h2>
<p>Pick your busiest service. List its five questions, write the answers, and add them to that page. Then do the next service the following week. Within a month, the pages that matter most answer the questions that matter most — built entirely from knowledge you already use every day.</p>
<h2>Check your own visibility — free</h2>
<p>See what ChatGPT and Google's AI say about your business today: <Link to="/tools/ai-visibility-checker" className={linkClass}>free AI visibility checker</Link>. Want the full picture — where customers leak between search, your website, and your phone, with fixes in priority order? That's our <Link to="/tools/ai-visibility-checker" className={linkClass}>$149 written audit</Link> — no call required, delivered in writing.</p>
    </BlogPostLayout>
  );
};
export default LocalBusinessFaqQuestionsCustomersAsk;
