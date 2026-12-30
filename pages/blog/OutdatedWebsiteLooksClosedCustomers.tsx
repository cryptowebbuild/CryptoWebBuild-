import React from 'react';
import { Link } from 'react-router-dom';
import BlogPostLayout from '../../components/blog/BlogPostLayout';
const linkClass = 'text-indigo-600 dark:text-indigo-400 font-semibold hover:underline';
const OutdatedWebsiteLooksClosedCustomers: React.FC = () => {
  const faq = [
  {
    "question": "Does the copyright year in a footer really affect calls?",
    "answer": "On its own, rarely. As one of several stale signals, yes — customers form a fast overall impression of whether a business is active, and an old year is one of the easiest signals to spot."
  },
  {
    "question": "How often should a local business website be updated?",
    "answer": "A light pass every quarter is enough for most: hours, one recent job, fresh reviews, expired offers removed. The goal is visible signs of life, not constant redesigns."
  },
  {
    "question": "Should I delete an old blog?",
    "answer": "Not necessarily. Useful posts can keep helping search visibility. The problem is visible abandonment — remove dates from evergreen posts, or add one current post so the page does not look deserted."
  },
  {
    "question": "How do I know if AI search can even find my business?",
    "answer": "Run the free check below. It shows whether AI assistants can identify your business and what they say about it."
  }
];
  return (
    <BlogPostLayout title="Your Website Looks Closed: 7 Outdated Signals That Cost Local Businesses Calls" description="An old footer year, stale photos and last year's holiday notice can make a busy local business look shut down. Here are the 7 outdated signals to fix first." publishedTime="2026-12-25T13:00:00.000Z" modifiedTime="2026-12-25T13:00:00.000Z" category="Guide" image="https://images.pexels.com/photos/28726700/pexels-photo-28726700.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop" keywords={["outdated website losing customers", "website looks closed", "outdated local business website"]} canonical="/blog/outdated-website-looks-closed-customers" faq={faq}>
<h2>TL;DR</h2>
<ul><li>Homeowners scan your website for signs of life before calling. An old copyright year, dated photos or a stale holiday notice reads as "maybe they closed."</li><li>The busiest companies often have the stalest websites — nobody had time to update them. Customers can't tell the difference.</li><li>Most fixes take minutes: current year, one recent job, this week's hours. Test how visible you are to AI search free with our <Link to="/tools/ai-visibility-checker" className={linkClass}>AI visibility checker</Link>.</li></ul>
<h2>Busy looks exactly like closed</h2>
<p>Here is the unfair part: a thriving local company and a closed one can have identical websites. Both sit untouched for two years. One because the phone never stops ringing, the other because nobody is left to answer it.</p>
<p>Your customer has no way to know which one you are. So she reads the small signals — and if they look old, she protects herself by calling someone who looks current.</p>
<h2>The 7 outdated signals</h2>
<p><strong>1. The footer year.</strong> "© 2023" is the single fastest proof-of-death signal on the internet. It takes one minute to fix, or better, make it update automatically.</p>
<p><strong>2. Holiday hours that never came down.</strong> "Closed Dec 25–Jan 1" still showing in March tells her nobody is minding the shop — and makes her wonder if the phone is minded either.</p>
<p><strong>3. "Recent work" from years ago.</strong> A gallery labelled recent with photos from 2022 says the opposite of what you meant. One real job from this month, with the town named, beats twenty old ones.</p>
<p><strong>4. A dead blog.</strong> Three posts, the last one two years old, does not look like a content strategy. It looks abandoned. Either post occasionally or remove the dates.</p>
<p><strong>5. Old team photos.</strong> If the technician who arrives is not anyone on your "meet the team" page, trust wobbles at the door. Keep faces current, or show fewer, newer ones.</p>
<p><strong>6. Expired offers.</strong> "Spring special — book by April 30" in October tells her the site is on autopilot. Date your offers or take them down when they end.</p>
<p><strong>7. Reviews that stop.</strong> Your newest quoted review is from 2023 while Google shows fresh ones weekly. She wonders what changed. Quote a few recent reviews with names and towns.</p>
<p>None of these is a redesign. Together they are the difference between "active company" and "risky call."</p>
<h2>Why AI search reads the same signals</h2>
<p>When a homeowner asks ChatGPT or Google's AI Overview who to call, the AI reads your website looking for a real, current, trustworthy business. Fresh, consistent facts are easy to recommend; stale or contradictory ones get passed over for a competitor whose site looks alive. The same proof-of-life work helps in both places — see how it applies to <Link to="/services/ai-visibility-for-hvac" className={linkClass}>HVAC companies</Link>, <Link to="/services/ai-visibility-for-plumbers" className={linkClass}>plumbers</Link>, and <Link to="/services/ai-visibility-for-dentists" className={linkClass}>dentists</Link>.</p>
<h2>The 15-minute proof-of-life pass</h2>
<ol><li>Update the footer year (or automate it).</li><li>Check hours and holiday notices against this week.</li><li>Add one photo from a recent job, town named.</li><li>Quote your three newest reviews on the homepage.</li><li>Remove or re-date any expired offer.</li><li>If the blog is dead, hide the dates or publish one useful post.</li></ol>
<p>Then set a quarterly reminder. Proof of life expires.</p>
<h2>Check your own visibility — free</h2>
<p>See what ChatGPT and Google's AI say about your business today: <Link to="/tools/ai-visibility-checker" className={linkClass}>free AI visibility checker</Link>. Want the full picture — every outdated or mismatched signal on your site, with fixes in priority order? That's our <Link to="/tools/ai-visibility-checker" className={linkClass}>$149 written audit</Link> — no call required, delivered in writing.</p>
    </BlogPostLayout>
  );
};
export default OutdatedWebsiteLooksClosedCustomers;
