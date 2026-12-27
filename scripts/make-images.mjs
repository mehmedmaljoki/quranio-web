// Draws the browser icons and the share pictures (1200 x 630) from the app icon and the copy files.
// Run after a change of the claim: PLAYWRIGHT=<folder with playwright-core> node scripts/make-images.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const at = (...p) => path.join(root, ...p);
const icon = fs.readFileSync(at('public/icon.svg'));
for (const [name, size] of [['icon-48', 48], ['apple-touch-icon', 180], ['icon-512', 512]]) {
  await sharp(icon, { density: 72 * Math.max(1, size / 512) }).resize(size).png({ compressionLevel: 9 }).toFile(at('public', `${name}.png`));
}

const { chromium } = createRequire(path.join(process.env.PLAYWRIGHT ?? root, 'package.json'))('playwright-core');
const data = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;
const font = (pkg, file) => data(at('node_modules', pkg, 'files', file), 'font/woff2');
const browser = await chromium.launch({ channel: 'chrome' });
for (const file of fs.readdirSync(at('src/copy'))) {
  const code = file.replace('.json', '');
  const t = JSON.parse(fs.readFileSync(at('src/copy', file), 'utf8'));
  if (!t.hero) continue;
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html lang="${code}" dir="${code === 'ar' ? 'rtl' : 'ltr'}"><style>
    @font-face{font-family:F;font-weight:100 900;src:url(${font('@fontsource-variable/fraunces', 'fraunces-latin-wght-normal.woff2')})}
    @font-face{font-family:F;font-weight:100 900;unicode-range:U+100-2BA,U+1E00-1EFF;src:url(${font('@fontsource-variable/fraunces', 'fraunces-latin-ext-wght-normal.woff2')})}
    @font-face{font-family:I;font-weight:100 900;src:url(${font('@fontsource-variable/inter', 'inter-latin-wght-normal.woff2')})}
    @font-face{font-family:I;font-weight:100 900;unicode-range:U+100-2BA,U+1E00-1EFF;src:url(${font('@fontsource-variable/inter', 'inter-latin-ext-wght-normal.woff2')})}
    @font-face{font-family:N;font-weight:400 700;src:url(${font('@fontsource-variable/noto-naskh-arabic', 'noto-naskh-arabic-arabic-wght-normal.woff2')})}
    :lang(ar) h1{font:600 76px/1.4 N,F!important;letter-spacing:0!important}:lang(ar) p{font-family:N,I!important}
    body{margin:0;width:1200px;height:630px;background:#0f1d33;color:#f7f1e5;position:relative;overflow:hidden}
    main{position:absolute;inset-block:0 110px;inset-inline-start:80px;width:660px;display:flex;flex-direction:column;justify-content:center;gap:26px}
    h1{font:600 88px/1.04 F;margin:0;letter-spacing:-.012em;text-wrap:balance}p{font:500 29px/1.4 I;color:#a9b3c4;margin:0}
    img{position:absolute;inset-block-start:58px;inset-inline-end:50px;width:430px}
    svg{position:absolute;inset:auto 0 0;width:1200px;height:110px}</style>
    <main><h1>${t.hero.title}</h1><p>Quranio<br>${t.hero.note}</p></main><img src="${data(at('public/icon.svg'), 'image/svg+xml')}">
    <svg viewBox="0 0 528 96" preserveAspectRatio="none"><path d="M0 18C82 0 188 10 264 92C340 10 446 0 528 18V96H0Z" fill="#faf6ee"/><path d="M0 18C82 0 188 10 264 92C340 10 446 0 528 18" fill="none" stroke="#e2b55c" stroke-width="5" vector-effect="non-scaling-stroke"/></svg></html>`);
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot();
  await sharp(png).png({ palette: true, quality: 90 }).toFile(at('public/og', `${code}.png`));
  await page.close();
}
await browser.close();
