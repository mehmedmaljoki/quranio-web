// Every language has the same texts, and the verse on the page is the Quran's, letter for letter.
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const keys = (o, p = '') => (o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}.${k}`)) : [p]);
let bad = 0;
const fail = (m) => { console.error(m); bad = 1; };

const en = keys(JSON.parse(read('src/copy/en.json')));
for (const file of fs.readdirSync(path.join(root, 'src/copy'))) {
  const own = keys(JSON.parse(read(`src/copy/${file}`)));
  for (const k of en) if (!own.includes(k)) fail(`${file} lacks ${k}`);
  for (const k of own) if (!en.includes(k)) fail(`${file} has the unknown ${k}`);
  if (/!/.test(read(`src/copy/${file}`))) fail(`${file} has an exclamation mark`);
}

// Al-Qamar 54:17 as code points, taken from the app's Hafs text; its two signs for sukun and open
// tanwin are written as the web font expects them (U+06E1 -> U+0652, U+0656 -> U+064D).
const verse = '648 64E 644 64E 642 64E 62F 652 20 64A 64E 633 651 64E 631 652 646 64E 627 20 671 644 652 642 64F 631 652 621 64E 627 646 64E 20 644 650 644 630 651 650 643 652 631 650 20 641 64E 647 64E 644 652 20 645 650 646 20 645 651 64F 62F 651 64E 643 650 631 64D';
const shown = read('src/components/Problem.astro').match(/const verse = '([^']+)'/)[1];
if ([...shown].map((c) => c.codePointAt(0).toString(16).toUpperCase()).join(' ') !== verse) fail('the verse differs from the source');
if (!bad) console.log('copy and verse are fine');
process.exit(bad);
