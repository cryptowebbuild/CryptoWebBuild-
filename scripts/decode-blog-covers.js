import fs from 'fs';
import path from 'path';

// Blog cover WebP files added/updated in the 2026-12-12 image fix are stored
// as base64 text in assets-src/blog-covers/ because the GitHub connector used
// to push this change cannot upload binary files. This step decodes them into
// public/blog/covers/ before the Vite build, so the deployed site serves real
// optimized .webp files. Safe to run repeatedly; existing files are overwritten
// with identical content.
const srcDir = path.resolve('assets-src/blog-covers');
const outDir = path.resolve('public/blog/covers');

if (fs.existsSync(srcDir)) {
  fs.mkdirSync(outDir, { recursive: true });
  const files = fs.readdirSync(srcDir).filter((f) => f.endsWith('.webp.b64'));
  for (const file of files) {
    const b64 = fs.readFileSync(path.join(srcDir, file), 'utf-8');
    const outName = file.replace(/\.b64$/, '');
    fs.writeFileSync(path.join(outDir, outName), Buffer.from(b64, 'base64'));
  }
  console.log(`✅ Decoded ${files.length} blog cover WebP files.`);
}
