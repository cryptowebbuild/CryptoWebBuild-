import sharp from 'sharp';
import { writeFileSync, mkdirSync } from 'fs';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1260" viewBox="0 0 2400 1260">
<rect width="2400" height="1260" fill="#071122"/>
<circle cx="2400" cy="0" r="620" fill="#0f766e" opacity="0.35"/>
<circle cx="0" cy="1260" r="520" fill="#1d4ed8" opacity="0.22"/>
<g font-family="DejaVu Sans, Arial, sans-serif">
<rect x="120" y="110" width="130" height="130" rx="40" fill="#14b8a6"/>
<text x="185" y="195" font-size="58" font-weight="bold" fill="#071122" text-anchor="middle">&lt;/&gt;</text>
<text x="290" y="175" font-size="52" font-weight="bold" fill="#ffffff">CRYPTOWEBBUILD</text>
<text x="292" y="230" font-size="38" fill="#94d2cd">Fast Websites. AI Visibility.</text>
<text x="120" y="455" font-size="102" font-weight="bold" fill="#ffffff">Get Recommended</text>
<text x="120" y="583" font-size="102" font-weight="bold" fill="#ffffff">by ChatGPT &amp;</text>
<text x="120" y="711" font-size="102" font-weight="bold" fill="#2dd4bf">Google AI</text>
<text x="120" y="825" font-size="42" fill="#cbe1ff">Async AI search visibility audits</text>
<text x="120" y="885" font-size="42" fill="#cbe1ff">for home service businesses.</text>
<text x="120" y="1120" font-size="44" font-weight="bold" fill="#facc15">cryptowebbuild.com</text>
<rect x="1520" y="300" width="760" height="660" rx="48" fill="#ffffff" stroke="#2dd4bf" stroke-width="4"/>
<text x="1580" y="385" font-size="36" font-weight="bold" fill="#0d9488">AI ANSWER</text>
<text x="1580" y="465" font-size="50" font-weight="bold" fill="#0f172a">“Who should I hire?”</text>
<line x1="1580" y1="530" x2="2220" y2="530" stroke="#e2e8f0" stroke-width="3"/>
<rect x="1560" y="565" width="680" height="90" rx="24" fill="#ccfbf1"/>
<text x="1580" y="625" font-size="42" font-weight="bold" fill="#0d9488">✓ Your business</text>
<text x="1580" y="735" font-size="42" font-weight="bold" fill="#64748b">○ Competitor A</text>
<text x="1580" y="845" font-size="42" font-weight="bold" fill="#64748b">○ Competitor B</text>
<text x="1580" y="925" font-size="34" fill="#475569">Be the answer, not the alternative.</text>
</g></svg>`;
mkdirSync('public', { recursive: true });
const png = await sharp(Buffer.from(svg)).resize(1200, 630).png({ compressionLevel: 9 }).toBuffer();
writeFileSync('public/og-default.png', png);
console.log('og-default.png', png.length);

// Favicon fallbacks generated at build time (binary files are not committed):
// 180x180 PNG for iOS apple-touch-icon, and a PNG-in-ICO favicon.ico.
import { readFileSync } from 'fs';
const faviconSvg = readFileSync('public/favicon.svg');
const appleIcon = await sharp(faviconSvg).resize(180, 180).png().toBuffer();
writeFileSync('public/apple-touch-icon.png', appleIcon);
const icoPng = await sharp(faviconSvg).resize(32, 32).png().toBuffer();
const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0); // reserved
icoHeader.writeUInt16LE(1, 2); // type: icon
icoHeader.writeUInt16LE(1, 4); // image count
const icoEntry = Buffer.alloc(16);
icoEntry.writeUInt8(32, 0); // width
icoEntry.writeUInt8(32, 1); // height
icoEntry.writeUInt8(0, 2); // palette
icoEntry.writeUInt8(0, 3); // reserved
icoEntry.writeUInt16LE(1, 4); // color planes
icoEntry.writeUInt16LE(32, 6); // bits per pixel
icoEntry.writeUInt32LE(icoPng.length, 8);
icoEntry.writeUInt32LE(6 + 16, 12); // offset
writeFileSync('public/favicon.ico', Buffer.concat([icoHeader, icoEntry, icoPng]));
console.log('apple-touch-icon.png', appleIcon.length, 'favicon.ico', 22 + icoPng.length);
